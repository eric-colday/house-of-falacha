import catalog from "@/data/catalog.json";
import { locale, type Lang, type Localized } from "./i18n";

// Vitrine seulement : le site ne vend rien. Les ventes passeront plus tard par un bloc
// de billetterie externe (Weezevent ou WeBillet), dont le lien se met dans « billetterie ».

export type Product = {
  id: string;
  name: Localized;
  category: Localized;
  description: Localized;
  color: string;
  visual: string;
  photo?: string;
  sizes: string[];
};

export type Workshop = {
  id: string;
  title: Localized;
  subtitle: Localized;
  date: string;
  time: string | null;
  place: string;
  level: Localized;
  photo?: string;
  /** Types d'entrée (battle, spectateur…), prix à venir. */
  entrees?: { id: string; title: Localized; text: Localized }[];
  /** Lien de la billetterie (Weezevent, WeBillet…) quand elle est ouverte. */
  billetterie: string | null;
};

export const products = catalog.products as unknown as Product[];
export const workshops = catalog.workshops as unknown as Workshop[];

/** « Samedi 6 mars 2027 » / « Sabato 6 marzo 2027 » : majuscule sur le premier mot seulement. */
export function formatDate(iso: string, lang: Lang = "fr") {
  const s = new Intl.DateTimeFormat(locale(lang), { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(
    new Date(`${iso}T12:00:00`),
  );
  return s.charAt(0).toUpperCase() + s.slice(1);
}
