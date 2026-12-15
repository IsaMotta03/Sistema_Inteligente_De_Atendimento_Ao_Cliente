import { resolve } from 'node:path';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        clienteLogin: resolve(__dirname, 'pages/cliente/login.html'),
        clienteHome: resolve(__dirname, 'pages/cliente/home.html'),
        funcionarioLogin: resolve(__dirname, 'pages/funcionario/login.html'),
        funcionarioHome: resolve(__dirname, 'pages/funcionario/home.html'),
      },
    },
  },
});
