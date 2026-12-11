import fs from 'node:fs';
import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';

function cleanLaravelArtifactsPlugin() {
    return {
        name: 'clean-laravel-artifacts-from-dist',
        closeBundle() {
            const distDir = path.resolve(__dirname, 'dist');
            const toRemove = [
                'build',
                'index.php',
                '.htaccess',
                'hot',
                'fonts-manifest.dev.json',
            ];
            for (const item of toRemove) {
                const target = path.join(distDir, item);
                if (fs.existsSync(target)) {
                    fs.rmSync(target, { recursive: true, force: true });
                }
            }
        },
    };
}

export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        cleanLaravelArtifactsPlugin(),
    ],
    publicDir: 'public',
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'resources/js'),
        },
    },
    build: {
        outDir: 'dist',
        emptyOutDir: true,
    },
});
