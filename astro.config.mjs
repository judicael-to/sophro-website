// astro.config.mjs
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import preact from '@astrojs/preact';
import vercel from '@astrojs/vercel/serverless';

export default defineConfig({
	site: 'https://www.johannechieu.com',
	trailingSlash: 'never',
	integrations: [tailwind(), sitemap(), preact()],
	output: 'server',
	adapter: vercel({
		webAnalytics: {
			enabled: true, // set to false when using @vercel/analytics@1.4.0
		},
		functionPerRoute: false,
		// IMPORTANT : Forcer Node.js 20
		runtime: 'nodejs20.x'
	}),
	build: {
		format: 'file',
	},
});