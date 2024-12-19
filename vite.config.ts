import mkcert from 'vite-plugin-mkcert';

export default {
  server: {
    https: true,
    host: 'localhost',
    port: 5173,
  },
  plugins: [mkcert()],
};
