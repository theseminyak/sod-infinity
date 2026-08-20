// ─── SHARED CONFIG ───
// Satu-satunya tempat untuk menyimpan URL Google Apps Script backend.
// Kalau nanti re-deploy Apps Script dan URL berubah, cukup update di sini.

const CONFIG = {
  APPS_SCRIPT_URL: "https://script.google.com/macros/s/AKfycbzyEKVgs4JFE1_h7UtXHujAn6tKvaXP9AJdJmrFMv0P5hiGjcjlbTjqJa0JcDjn8UulCQ/exec",
  SESSION_KEY: "sod_admin_session",   // key di localStorage
  SESSION_TTL_MS: 6 * 60 * 60 * 1000  // 6 jam (batas maksimum CacheService di Apps Script)
};
