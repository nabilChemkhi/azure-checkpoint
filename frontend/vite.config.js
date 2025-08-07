import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            '/api': { // Toutes les requêtes qui commencent par /api
                target: 'http://localhost:5000', // Sont redirigées vers ton backend
                changeOrigin: true, // Nécessaire pour les hôtes virtuels
                secure: false, // À false si ton backend n'utilise pas HTTPS (ce qui est le cas en local)
            },
        },
    },
})