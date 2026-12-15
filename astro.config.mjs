// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import preact from '@astrojs/preact';
import vercel from '@astrojs/vercel/serverless';

export default defineConfig({
	site: 'https://www.johannechieu.com',
	trailingSlash: 'never',
	// Anciennes adresses en anglais : redirection 301 vers les adresses en français
	redirects: {
		'/about': { status: 301, destination: '/a-propos' },
		'/sophro': { status: 301, destination: '/sophrologie' },
		'/services': { status: 301, destination: '/accompagnements' },
		'/modalities': { status: 301, destination: '/modalites' },
		'/legal-notice': { status: 301, destination: '/mentions-legales' },
	},
	integrations: [tailwind(), sitemap(), preact()],
	output: 'server',
	adapter: vercel({
		webAnalytics: {
			enabled: true, // set to false when using @vercel/analytics@1.4.0
		},
		functionPerRoute: false,
	}),
	build: {
		format: 'file',
	},
});