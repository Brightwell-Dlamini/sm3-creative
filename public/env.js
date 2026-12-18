/* Runtime env for Hostinger / static hosts.
 * On Node (server.js) this file is overridden dynamically from process.env.
 * For static deploys, edit the values below OR set them in the Hostinger panel
 * and use the Node server entry (server.js).
 */
window.__SM3_ENV__ = window.__SM3_ENV__ || {
  VITE_SUPABASE_URL: "",
  VITE_SUPABASE_ANON_KEY: ""
};
