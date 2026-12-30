import type { NextConfig } from "next";
import { langs, routes } from "./lib/i18n";

// Les pages vivent dans app/[lang]/<clé française>. Chaque langue a ses propres adresses
// (ex. /it/negozio, /en/shop) : on les réécrit vers le dossier interne, et l'adresse
// non traduite (ex. /en/boutique) redirige vers la bonne.
const translated = langs.flatMap((lang) =>
  Object.entries(routes)
    .filter(([key, slugs]) => slugs[lang] !== key)
    .map(([key, slugs]) => ({ lang, key, slug: slugs[lang] })),
);

const boutique = { fr: "boutique", it: "negozio", en: "shop" } as const;
const ancienPanier: [keyof typeof boutique, string][] = [
  ["fr", "panier"], ["fr", "merci"], ["it", "carrello"], ["it", "grazie"], ["en", "cart"], ["en", "thank-you"],
  ["it", "panier"], ["it", "merci"], ["en", "panier"], ["en", "merci"],
];

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/fr", permanent: false },
      // Plus de panier ni de paiement sur le site : les anciennes adresses mènent à la boutique (vitrine).
      ...ancienPanier.map(([lang, slug]) => ({ source: `/${lang}/${slug}`, destination: `/${lang}/${boutique[lang]}`, permanent: true })),
      ...translated.map(({ lang, key, slug }) => ({
        source: `/${lang}/${key}`,
        destination: `/${lang}/${slug}`,
        permanent: true,
      })),
    ];
  },
  async rewrites() {
    return translated.map(({ lang, key, slug }) => ({
      source: `/${lang}/${slug}`,
      destination: `/${lang}/${key}`,
    }));
  },
};

export default nextConfig;
