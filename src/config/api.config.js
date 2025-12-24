// Public, client-side configuration.
// Values can be provided at build time via environment variables.
//
// Cloudflare Pages: set these under Project Settings -> Environment variables.
//
// Note: CRA only exposes variables prefixed with REACT_APP_.
export const SERVER_URL =
  process.env.REACT_APP_SERVER_URL ||
  // Default to same-origin so the app can be deployed without a backend for demo purposes.
  '';

export default {
  SERVER_URL,
};