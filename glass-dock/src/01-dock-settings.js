/* ==================================================================
   01 · Glass dock settings. Loaded after the shared 00-settings.
   Every region the production loader covers. The production loader's own
   settings are untouched.
   ================================================================== */
SETTINGS.VERSION = "glass-dock-1.8";

// The bot the dock talks to (the production loader's own setting is left
// alone). Ids: Botpress dashboard -> bot -> Webchat -> Share.
SETTINGS.BOT_ID = "7fd567ab-816f-4219-9588-ef0fbe77a342";
SETTINGS.CLIENT_ID = "877f50a2-6eee-4e43-99bd-eb9548fdf9c3";

// The dock's page table: marketing's file on spotler.com, read first, with
// the production page table (SETTINGS.CONFIG_URLS, GitHub) as the backup.
// Same format as config/config.json, plus the dock's fields (prompts,
// title, card description / icon). Its server must allow www.spotler.com to
// read it (Access-Control-Allow-Origin).
SETTINGS.DOCK_CONFIG_URL = "https://marketing.spotler.com/botpress/config.json";

// What the pill types, one after the other, in the page's language, when
// the page table has no "prompts" for the page. On a page with its own row,
// that page's teaser comes first (the arrow sends its teaser_send).
SETTINGS.DOCK_PROMPTS = {
  en: ["How can Spotler help me?", "Which product fits a webshop?", "Can I book a demo this week?", "How does Spotler use AI?", "What does Spotler cost?"],
  nl: ["Hoe helpt Spotler mijn bedrijf?", "Wat past bij een webshop?", "Kan ik een demo boeken?", "Hoe gebruikt Spotler AI?", "Wat kost Spotler?"],
  de: ["Wie hilft Spotler meiner Firma?", "Was passt zu einem Onlineshop?", "Kann ich eine Demo anfordern?", "Wie nutzt Spotler KI?", "Was kostet Spotler?"],
  es: ["¿Cómo me ayuda Spotler?", "¿Qué va bien para una tienda?", "¿Puedo solicitar una demo?", "¿Cómo usa Spotler la IA?", "¿Cuánto cuesta Spotler?"],
  sv: ["Hur kan Spotler hjälpa mig?", "Vad passar en webbutik?", "Kan jag boka en demo?", "Hur använder Spotler AI?", "Vad kostar Spotler?"]
};
// The bar's text when the chat is closed with a demo booking still open.
SETTINGS.DOCK_CAL_RESUME = { en: "Finish booking your demo", nl: "Rond je demo-afspraak af", de: "Demo-Buchung abschließen",
                            es: "Termina de reservar tu demo", sv: "Slutför din demobokning" };
// Region → language of its questions (the other regions are English).
SETTINGS.DOCK_LANG = { "nl": "nl", "de-DE": "de", "es-ES": "es", "sv-SE": "sv" };
SETTINGS.DOCK_TYPE_MS = 80;       // per letter (a calm typing pace)
SETTINGS.DOCK_HOLD_MS = 4500;     // full question on screen
SETTINGS.DOCK_ERASE_MS = 30;      // per letter, deleting
SETTINGS.DOCK_GAP_MS = 700;       // empty pill between questions

// the visitor closed the chat: it stays closed when they move to another page
var CLOSED_KEY = "spotler_mia_dock_closed";

// The chat's font: Open Sans, which spotler.com already loads (the tag
// downloads no font). The dock, the start screen, the preview, the
// calendar and the live chat (Botpress init and the styles put into it).
SETTINGS.DOCK_FONT = '"Open Sans", sans-serif';
SETTINGS.BOT_FONT = SETTINGS.DOCK_FONT;

// Privacy link per region (UK, NL and INT keep the shared loader's). en-DE
// and en-AU get their own copy of the INT labels, so INT is unchanged.
(function () {
  function copy(o) { var c = {}, k; for (k in o) if (o.hasOwnProperty(k)) c[k] = o[k]; return c; }
  var L = SETTINGS.LABELS;
  L["en-DE"] = copy(L["int"]); L["en-AU"] = copy(L["int"]);
  L["de-DE"].privacyUrl = "https://spotler.com/de-de/datenschutzerklaerung";
  L["en-DE"].privacyUrl = "https://spotler.com/en-de/privacy-statement";
  L["es-ES"].privacyUrl = "https://spotler.com/es-es/politica-de-privacidad";
  L["sv-SE"].privacyUrl = "https://spotler.com/sv-se/privacy-statement";
  L["en-AU"].privacyUrl = "https://spotler.com/en-au/privacy-statement";
})();

// The greeting from the built-in rows: used for a region the page table has
// no row for (DE, ES, SE, en-DE, AU in marketing's file) or when no page
// table can be read. Mia helps, and the right colleague follows up by email.
SETTINGS.DOCK_OPENERS = {
  en: "Hi, I’m Mia, Spotler’s AI assistant. I can answer questions about our products, help you book a demo, or make sure the right colleague follows up by email.",
  nl: "Hoi, ik ben Mia, de AI-assistent van Spotler. Ik beantwoord vragen over onze producten, help je met een demo-afspraak of zorg dat de juiste collega per e-mail contact met je opneemt.",
  de: "Hallo, ich bin Mia, die KI-Assistentin von Spotler. Ich beantworte Fragen zu unseren Produkten, helfe Ihnen, eine Demo anzufordern, oder sorge dafür, dass sich die passende Ansprechperson per E-Mail bei Ihnen meldet.",
  es: "Hola, soy Mia, la asistente de IA de Spotler. Respondo preguntas sobre nuestros productos, te ayudo a solicitar una demo o me encargo de que la persona adecuada del equipo te contacte por email.",
  sv: "Hej, jag är Mia, Spotlers AI-assistent. Jag svarar på frågor om våra produkter, hjälper dig att boka en demo eller ser till att rätt kollega hör av sig till dig via e-post."
};
(function () {
  var rows = SETTINGS.DEFAULT_ROWS, i;
  for (i = 0; i < rows.length; i++) {
    if (rows[i].url_match === "*") rows[i].opener = SETTINGS.DOCK_OPENERS[SETTINGS.DOCK_LANG[rows[i].region] || "en"];
    // DE and ES request demos by email (glossary): "anfordern" / "solicitar", not "buchen" / "reservar"
    var b = rows[i].buttons || [], j, swap = { "Demo buchen": "Demo anfordern", "Reservar una demo": "Solicitar una demo" };
    for (j = 0; j < b.length; j++) {
      if (swap[b[j].label]) b[j] = { label: swap[b[j].label], send: swap[b[j].send] || b[j].send };
    }
  }
})();
