import cors from 'cors';

export const ALLOWED_ORIGINS = [
  'https://jaeheonk.github.io',
  'https://toon-viewer.grok.me',
  'https://toon-viewer.vercel.app',
  'http://localhost:5173',
  'http://localhost:4173',
  'http://localhost:8080',
  'http://127.0.0.1:8080',
];

export function createCorsMiddleware() {
  const allowedSet = new Set(ALLOWED_ORIGINS);

  return cors({
    origin: (requestOrigin, callback) => {
      // Allow non-browser requests (e.g. curl, tests, server-to-server)
      if (!requestOrigin || allowedSet.has(requestOrigin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  });
}
