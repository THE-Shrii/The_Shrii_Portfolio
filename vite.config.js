import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import seo from './seo/plugin.js';
import contactApi from './server/dev-plugin.js';

export default defineConfig({
    plugins: [react(), seo(), contactApi()],
    server: {
        host: '0.0.0.0',
        port: 5175,
    },
});
