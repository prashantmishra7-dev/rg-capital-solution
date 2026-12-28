"use client";

import { Globe } from "lucide-react";
import { useEffect, useId, useSyncExternalStore } from "react";
import { chosenLanguage } from "@/lib/translate";

/** Languages offered, by Google Translate code, with each name written in that language. */
const LANGUAGES = [
  ["en", "English"],
  ["hi", "हिन्दी (Hindi)"],
  ["mr", "मराठी (Marathi)"],
  ["gu", "ગુજરાતી (Gujarati)"],
  ["bn", "বাংলা (Bengali)"],
  ["ta", "தமிழ் (Tamil)"],
  ["te", "తెలుగు (Telugu)"],
  ["kn", "ಕನ್ನಡ (Kannada)"],
  ["ml", "മലയാളം (Malayalam)"],
  ["pa", "ਪੰਜਾਬੀ (Punjabi)"],
] as const;

const COOKIE = "googtrans";

function currentLanguage(): string {
  const code = chosenLanguage();
  return LANGUAGES.some(([c]) => c === code) ? code : "en";
}

/** Google Translate sets its cookie on the host and on the parent domain; clear every copy. */
function setLanguageCookie(value: string | null) {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const domain of domains) {
    const scope = `path=/${domain ? `; domain=${domain}` : ""}`;
    document.cookie = value ? `${COOKIE}=${value}; ${scope}; max-age=31536000; SameSite=Lax` : `${COOKIE}=; ${scope}; max-age=0`;
  }
}

/**
 * Google Translate changes text nodes that React also owns, which can make React throw
 * when it later removes or moves them. These guards (from the React issue tracker,
 * facebook/react#11538) make those calls safe. Applied only when a translation is active.
 */
function guardDomForTranslation() {
  const proto = Node.prototype as Node & { __rgGuarded?: boolean };
  if (proto.__rgGuarded) return;
  proto.__rgGuarded = true;
  const removeChild = proto.removeChild;
  proto.removeChild = function <T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };
  const insertBefore = proto.insertBefore;
  proto.insertBefore = function <T extends Node>(this: Node, node: T, ref: Node | null): T {
    if (ref && ref.parentNode !== this) return insertBefore.call(this, node, null) as T;
    return insertBefore.call(this, node, ref) as T;
  };
}

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: { translate?: { TranslateElement: new (options: object, elementId: string) => unknown } };
  }
}

function loadTranslator() {
  if (document.getElementById("google-translate-script")) return;
  guardDomForTranslation();
  window.googleTranslateElementInit = () => {
    const Translate = window.google?.translate?.TranslateElement;
    if (Translate) new Translate({ pageLanguage: "en", includedLanguages: LANGUAGES.map(([c]) => c).join(","), autoDisplay: false }, "google-translate-element");
  };
  const script = document.createElement("script");
  script.id = "google-translate-script";
  script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
  script.async = true;
  document.body.appendChild(script);
}

const noSubscribe = () => () => {};

/**
 * Language picker above the header. English pages load nothing extra; Google Translate
 * is fetched only after a visitor chooses another language, and the choice is kept in
 * Google's `googtrans` cookie. The English text remains the official version.
 */
export function LanguageBar() {
  const language = useSyncExternalStore(noSubscribe, currentLanguage, () => "en");
  const selectId = useId();

  useEffect(() => {
    if (language !== "en") loadTranslator();
  }, [language]);

  const change = (code: string) => {
    setLanguageCookie(code === "en" ? null : `/en/${code}`);
    window.location.reload();
  };

  return (
    <section className="language-bar notranslate" translate="no" aria-label="Language">
      <div className="container language-bar__inner">
        {language !== "en" ? (
          <p className="language-bar__note">Translated by Google. The English version is the official one.</p>
        ) : null}
        <label htmlFor={selectId} className="language-bar__label">
          <Globe size={16} aria-hidden="true" />
          <span>Language</span>
        </label>
        <select id={selectId} className="language-bar__select" value={language} onChange={(e) => change(e.target.value)}>
          {LANGUAGES.map(([code, name]) => (
            <option key={code} value={code} lang={code}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <div id="google-translate-element" hidden />
    </section>
  );
}
