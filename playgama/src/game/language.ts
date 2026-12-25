/* UI language handling for the Playgama build.
 *
 * The portal language is read once from platform.language after
 * Gamealia... I mean Playgama Bridge init() resolves (required step), and
 * exposed here so the game can use it as the source language for localization.
 * All assets are drawn/synthesised in code and ship in English, so this
 * currently records and reports the language; gate per-language text on
 * getLanguage() when translations are added later.
 */

let language = 'en';

/** Apply a locale code reported by the portal. Call only after Bridge init() resolves. */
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
