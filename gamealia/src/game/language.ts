/* UI language handling for the Gamealia build.
 *
 * The game's assets are all drawn/synthesised in code and ship in English, so
 * there is no per-language text yet. This module records the locale reported by
 * Gamealia.init() and makes it available so the game can (a) pick the UI
 * language from the portal and (b) follow locale changes. When translations are
 * added later, gate them on getLanguage().
 */

let language = 'en';

/** Apply a locale code reported by the portal. Call only after Gamealia.init() resolves. */
export function setLanguage(locale: string | null): void {
  if (!locale) {
    language = 'en';
    return;
  }
  const code = String(locale).split(/[-_]/)[0].toLowerCase();
  language = /^[a-z]{2}$/.test(code) ? code : 'en';
}

/** Current UI language code (ISO-639-1, e.g. "en"). Defaults to "en". */
export function getLanguage(): string {
  return language;
}
