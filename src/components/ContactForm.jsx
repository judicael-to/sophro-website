import { useState } from "preact/hooks";
import emailjs from "emailjs-com";

// Identifiants EmailJS (clé publique, prévue pour être dans le navigateur)
const SERVICE_ID = "service_8pv1tkc";
const TEMPLATE_ID = "template_shcara8";
const PUBLIC_KEY = "AqK-j9CyQ_7n6MvJG";

const champ =
  "w-full p-3 bg-gray-50 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-300 focus:border-purple-300 focus:bg-white";

export default function ContactForm() {
  // "idle" | "envoi" | "ok" | "erreur"
  const [etat, setEtat] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    setEtat("envoi");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      setEtat("ok");
      form.reset();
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
