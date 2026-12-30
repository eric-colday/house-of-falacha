// Données fixes de la maison (non traduites). Les textes sont dans lib/i18n.ts.
// Sources : TikTok @house.of.falacha et messages WhatsApp de David (30 oct. 2026).

/** Message déjà écrit quand on ouvre WhatsApp depuis le site (demande de David, 29 déc. 2026). */
const messageWhatsapp = {
  fr: "Bonjour, je viens du site House of Falacha et j'aimerais avoir quelques informations.",
  it: "Ciao, vengo dal sito di House of Falacha e vorrei avere qualche informazione.",
  en: "Hello, I'm coming from the House of Falacha website and I'd like some information.",
};

export const site = {
  name: "House of Falacha",
  short: "H.O.F Academy",
  city: "Reggio Emilia",
  country: { fr: "Italie", it: "Italia", en: "Italy" },
  phone: "+39 352 020 2406",
  whatsapp: "https://wa.me/393520202406",
  email: "sibafeuedavid@gmail.com",
  tiktok: "https://www.tiktok.com/@house.of.falacha",
  tiktokHandle: "@house.of.falacha",
  instagram: "https://www.instagram.com/house_of_falacha/",
  instagramHandle: "@house_of_falacha",
};

/** Sponsors communiqués par David. */
export const partners = ["La_ProceduR", "Visora", "Destroy Party", "TheOldDreams", "Bahamshez"];

/** Photos envoyées par David. Toutes les photos et vidéos sont de Visora. */
export const photosMaison = {
  hero: "/galerie/photo-de-groupe.jpg",
  maison: "/galerie/cercle-de-danse.jpg",
  apropos: "/galerie/photo-de-groupe.jpg",
  solidarite: "/galerie/orphelinat-enfants.jpg",
  strip: [
    "/galerie/coach-falacha.jpg",
    "/galerie/danseuse-tresses.jpg",
    "/galerie/workshop-salle.jpg",
    "/galerie/duo-sourires.jpg",
    "/galerie/choregraphie-groupe.jpg",
  ],
};

/** Lien WhatsApp avec le message pré-rempli dans la langue de la page. */
export const whatsappLink = (lang: "fr" | "it" | "en") => `${site.whatsapp}?text=${encodeURIComponent(messageWhatsapp[lang])}`;
