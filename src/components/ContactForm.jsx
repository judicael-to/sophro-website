import { useEffect, useRef, useState } from "preact/hooks";
import emailjs from "emailjs-com";

// Identifiants EmailJS (clé publique, prévue pour être dans le navigateur)
const SERVICE_ID = "service_8pv1tkc";
const TEMPLATE_ID = "template_shcara8";
const PUBLIC_KEY = "AqK-j9CyQ_7n6MvJG";

// Clé de site Google reCAPTCHA v2 (case « Je ne suis pas un robot »).
// Clé publique : elle peut être dans le code. La clé secrète, elle, se colle
// uniquement dans EmailJS. Tant que cette valeur est vide, le captcha n'est pas affiché.
const RECAPTCHA_SITE_KEY = "6LeZmEguAAAAAIKanPEuXpzcj5nZkAqWxN6fVUiI";

// Charge le script Google une seule fois, puis appelle la fonction donnée.
function chargerRecaptcha(callback) {
  if (window.grecaptcha && window.grecaptcha.render) return callback();
  window.__recaptchaCallbacks = window.__recaptchaCallbacks || [];
  window.__recaptchaCallbacks.push(callback);
  if (document.getElementById("recaptcha-script")) return;
  window.__recaptchaPret = () => window.__recaptchaCallbacks.forEach((f) => f());
  const script = document.createElement("script");
  script.id = "recaptcha-script";
  script.src = "https://www.google.com/recaptcha/api.js?onload=__recaptchaPret&render=explicit&hl=fr";
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
}

const champ =
  "w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-300 focus:bg-white";

export default function ContactForm() {
  // "idle" | "envoi" | "ok" | "erreur" | "captcha"
  const [etat, setEtat] = useState("idle");
  const captchaRef = useRef(null);
  const captchaId = useRef(null);

  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY) return;
    chargerRecaptcha(() => {
      if (captchaRef.current && captchaId.current === null) {
        captchaId.current = window.grecaptcha.render(captchaRef.current, { sitekey: RECAPTCHA_SITE_KEY });
      }
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;

    // Piège à robots : ce champ est invisible pour les visiteurs.
    // S'il est rempli, c'est un robot : on fait semblant d'envoyer, sans rien envoyer.
    if (form.elements.site_web.value) {
      setEtat("ok");
      form.reset();
      return;
    }

    if (RECAPTCHA_SITE_KEY) {
      const reponse = window.grecaptcha && captchaId.current !== null ? window.grecaptcha.getResponse(captchaId.current) : "";
      if (!reponse) {
        setEtat("captcha");
        return;
      }
    }

    setEtat("envoi");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      setEtat("ok");
      form.reset();
      if (RECAPTCHA_SITE_KEY && captchaId.current !== null) window.grecaptcha.reset(captchaId.current);
    } catch (error) {
      console.error("Échec de l'envoi du message :", error);
      setEtat("erreur");
    }
  };

  return (
    <form onSubmit={handleSubmit} class="space-y-6">
      {/* Les noms des champs (first_name = nom, name = prénom) correspondent au modèle EmailJS : ne pas les renommer. */}
      <div class="grid gap-6 sm:grid-cols-2">
        <div>
          <label for="nom" class="block text-gray-600 mb-2">Nom</label>
          <input id="nom" name="first_name" required autocomplete="family-name" class={champ} placeholder="Nom" />
        </div>
        <div>
          <label for="prenom" class="block text-gray-600 mb-2">Prénom</label>
          <input id="prenom" name="name" required autocomplete="given-name" class={champ} placeholder="Prénom" />
        </div>
      </div>
      <div>
        <label for="email" class="block text-gray-600 mb-2">Adresse email</label>
        <input id="email" name="email" type="email" required autocomplete="email" class={champ} placeholder="votre.adresse@example.com" />
      </div>
      <div>
        <label for="message" class="block text-gray-600 mb-2">
          Votre message
        </label>
        <textarea id="message" name="message" rows="6" required class={champ} placeholder="Vos besoins, vos questions, vos disponibilités…"></textarea>
      </div>
      {/* Piège à robots, caché aux visiteurs et aux lecteurs d'écran */}
      <div aria-hidden="true" style="position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden">
        <label for="site_web">Ne pas remplir ce champ</label>
        <input id="site_web" name="site_web" type="text" tabindex="-1" autocomplete="off" />
      </div>
      {RECAPTCHA_SITE_KEY && <div ref={captchaRef}></div>}
      {etat === "captcha" && (
        <p role="alert" class="p-4 rounded-lg bg-amber-100 text-amber-800">
          Merci de cocher la case « Je ne suis pas un robot » avant d'envoyer votre message.
        </p>
      )}
      <p class="text-sm text-gray-500">
        Vos informations servent uniquement à répondre à votre demande et ne sont jamais
        utilisées à des fins commerciales. <a href="/mentions-legales" class="underline">En savoir plus</a>
      </p>
      <div>
        <button
          type="submit"
          disabled={etat === "envoi"}
          class="w-full px-6 py-3 bg-purple-400 text-white font-semibold rounded-full hover:bg-purple-600 transition-colors duration-300 disabled:opacity-60"
        >
          {etat === "envoi" ? "Envoi en cours…" : "Envoyer le message"}
        </button>
      </div>
      {etat === "ok" && (
        <p role="status" class="p-4 rounded-lg bg-green-100 text-green-800">
          Merci, votre message a bien été envoyé. Je vous réponds au plus vite.
        </p>
      )}
      {etat === "erreur" && (
        <p role="alert" class="p-4 rounded-lg bg-red-100 text-red-800">
          Le message n'a pas pu être envoyé. Merci de réessayer, ou de me contacter directement
          au 07 44 42 67 88 ou à Sophro-Qi.JC@outlook.com.
        </p>
      )}
    </form>
  );
}
