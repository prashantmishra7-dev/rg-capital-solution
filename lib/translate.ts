/** Helpers for the Google Translate language picker (components/layout/LanguageBar.tsx). */

/** The language chosen by the visitor, from Google's `googtrans` cookie; "en" when none. */
export function chosenLanguage(): string {
  if (typeof document === "undefined") return "en";
  return document.cookie.match(/(?:^|;\s*)googtrans=\/en\/([a-zA-Z-]+)/)?.[1] ?? "en";
}

let pending: ReturnType<typeof setTimeout> | undefined;

/**
 * Google Translate does not translate text added after the page loads (chat replies,
 * search results). Re-selecting the language in its hidden menu makes it translate
 * the page again, new text included. Does nothing on English pages.
 */
export function retranslate(delay = 300) {
  if (chosenLanguage() === "en") return;
  clearTimeout(pending);
  pending = setTimeout(() => {
    const combo = document.querySelector<HTMLSelectElement>("select.goog-te-combo");
    if (!combo) return;
    combo.value = chosenLanguage();
    combo.dispatchEvent(new Event("change"));
  }, delay);
}
