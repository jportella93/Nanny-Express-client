// Public, client-side Facebook SDK config.
// Values can be provided at build time via environment variables.
//
// Cloudflare Pages: set REACT_APP_FACEBOOK_APP_ID in Environment variables.
// If unset, the app can still build/deploy, but Facebook login will not work.
const appId = process.env.REACT_APP_FACEBOOK_APP_ID || '';

export default {
  appId,
  cookie: true,
  xfbml: true,
  version: 'v3.0',
};