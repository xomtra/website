// Install switch: on by default ("pre-beta, ready to install", install CTA). PUBLIC_LAUNCHED=0 at build time
// brings back the "public beta coming soon" texts. When Gate β is declared, change the default texts to the public beta.
export const LAUNCHED = import.meta.env.PUBLIC_LAUNCHED !== "0";
export const SITE = "https://xomtra.com";
export const REPO = "https://github.com/xomtra/xomtra";
// Development methodology (CC BY 4.0), linked from the footer and the Security page.
export const METHODOLOGY = "https://github.com/xomtra/most";
// Zenodo concept DOI of the methodology: always resolves to the latest archived release.
export const METHODOLOGY_DOI = "10.5281/zenodo.24760661";
export const METHODOLOGY_DOI_URL = `https://doi.org/${METHODOLOGY_DOI}`;
// My Home Assistant link: adds the add-on repository in the visitor's Home Assistant.
export const MYHA = `https://my.home-assistant.io/redirect/supervisor_add_addon_repository/?repository_url=${encodeURIComponent(REPO)}`;
// Donations (GitHub Sponsors of the xomtra organization); the link shows only with PUBLIC_SPONSOR=1.
export const SPONSOR = "https://github.com/sponsors/xomtra";
export const SPONSOR_VISIBLE = import.meta.env.PUBLIC_SPONSOR === "1";
export const CONTACT = "support@xomtra.com";
// Beta sign-up: by e-mail only, no form or backend (personal data). Page /beta/.
export const BETA_MAIL = "info@xomtra.com";
export const LANGS = ["en", "de", "cs", "pl", "nl"] as const;
export type Lang = (typeof LANGS)[number];
export const TITLES: Record<Lang, string> = {
  en: "xomtra · long-term memory for Home Assistant",
  de: "xomtra · Langzeitgedächtnis für Home Assistant",
  cs: "xomtra · dlouhodobá paměť pro Home Assistant",
  pl: "xomtra · pamięć długoterminowa dla Home Assistant",
  nl: "xomtra · langetermijngeheugen voor Home Assistant",
};
export const pathFor = (l: Lang) => (l === "en" ? "/" : `/${l}/`);
export const urlFor = (l: Lang) => SITE + pathFor(l);
// Installation guides: /install/<slug>/ in English, /<lang>/install/<slug>/ otherwise.
export const guidePath = (l: Lang, slug: string) => `${pathFor(l)}install/${slug}/`;
// Method page: /method/ in English, /<lang>/method/ otherwise.
export const methodPath = (l: Lang) => `${pathFor(l)}method/`;
// Security page: /security/ in English, /<lang>/security/ otherwise.
export const securityPath = (l: Lang) => `${pathFor(l)}security/`;
// Beta page: /beta/ in English, /<lang>/beta/ otherwise.
export const betaPath = (l: Lang) => `${pathFor(l)}beta/`;
// Blog: /blog/ and /blog/<id>/ in English, /<lang>/blog/... otherwise.
export const blogPath = (l: Lang) => `${pathFor(l)}blog/`;
export const postPath = (l: Lang, id: string) => `${blogPath(l)}${id}/`;
export const LANG_NAMES: Record<Lang, string> = { en: "English", de: "Deutsch", cs: "Čeština", pl: "Polski", nl: "Nederlands" };
// Examples (real answers of Claude with xomtra): /examples/ in English, /<lang>/examples/ otherwise.
export const examplesPath = (l: Lang) => `${pathFor(l)}examples/`;
