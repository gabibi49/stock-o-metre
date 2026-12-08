/**
 * Réglages du site modifiables sans toucher au code des pages.
 */

/**
 * Jeton de vérification Google Search Console (méthode « balise HTML »).
 * Collez ici uniquement la valeur de l'attribut content, par exemple
 * 'AbCdEf123…'. Laisser vide tant que la propriété n'est pas créée.
 * Aucune balise n'est émise si la valeur est vide (voir README.md).
 */
export const GOOGLE_SITE_VERIFICATION = 'ZJGqGy2yGAqIy3NUIUua3t6P3uquFrbEspN9-x2QVVU';

/**
 * Content-Security-Policy appliquée par balise meta sur toutes les pages
 * (GitHub Pages ne permet pas d'envoyer d'en-têtes HTTP personnalisés).
 * Aucun 'unsafe-inline' : Astro est configuré pour ne rien insérer en ligne.
 * Les blocs <script type="application/ld+json"> et application/json sont des
 * données, jamais exécutées : la CSP ne les concerne pas.
 * Seule exception à 'self' : le compteur de visites GoatCounter (script servi
 * localement, envoi du compte vers gabibi49.goatcounter.com).
 */
export const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob: https://gabibi49.goatcounter.com",
  "worker-src 'self' blob:",
  "connect-src 'self' https://gabibi49.goatcounter.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join('; ');

export const REFERRER_POLICY = 'strict-origin-when-cross-origin';

/** Date de publication des contenus (données structurées). */
export const PUBLISHED = '2026-11-20';
