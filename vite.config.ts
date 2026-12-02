import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets, css/, and js/ into dist/ so multi-page HTML
      // relative links and generated images resolve in production builds.
      {
        name: 'copy-unbundled-static-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const copyTargets = [
            {src: 'src/assets', dest: 'src/assets'},
            {src: 'css', dest: 'css'},
            {src: 'js', dest: 'js'},
          ];
          for (const target of copyTargets) {
            const srcPath = path.resolve(__dirname, target.src);
            const destPath = path.resolve(distDir, target.dest);
            if (fs.existsSync(distDir) && fs.existsSync(srcPath)) {
              fs.cpSync(srcPath, destPath, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          students: path.resolve(__dirname, 'students.html'),
          teachers: path.resolve(__dirname, 'teachers.html'),
          attendance: path.resolve(__dirname, 'attendance.html'),
          timetable: path.resolve(__dirname, 'timetable.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
