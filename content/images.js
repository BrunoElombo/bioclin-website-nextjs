/**
 * Photographie — PLACEHOLDERS Unsplash.
 *
 * Toutes les images du site passent par ce module : aucun composant ne contient
 * d'URL. Les textes alternatifs, eux, restent dans les dictionnaires de locale
 * (ils sont traduits), l'URL ne l'est pas.
 *
 * Pour passer en production, remplacer les valeurs ci-dessous par des chemins
 * locaux (`/photos/hero.jpg` dans `public/`) ou par les URL du CMS. Rien dans
 * `components/` ne change, et l'entrée `images.remotePatterns` de
 * `next.config.mjs` peut alors être supprimée.
 *
 * Les dimensions demandées ici sont celles de la *source* : Next/Image
 * redimensionne ensuite pour chaque point de rupture, donc on sert une source
 * environ deux fois plus large que le rendu maximal, pas davantage.
 */

const UNSPLASH = "https://images.unsplash.com";

/** Construit une URL de livraison Unsplash (recadrage et compression au CDN). */
function photo(id, params) {
  const query = new URLSearchParams({ auto: "format", fit: "crop", q: "70", ...params });
  return `${UNSPLASH}/${id}?${query}`;
}

/** Recadrage centré sur le visage — pour les vignettes rondes des avis. */
function avatar(id) {
  return photo(id, { w: "160", h: "160", fit: "facearea", facepad: "2.5", q: "75" });
}

/**
 * Le laboratoire est à Yaoundé : les personnes photographiées sont noires,
 * femmes et hommes, dans tous les emplacements. Chaque image a été regardée
 * avant d'être retenue — un identifiant Unsplash ne dit rien de ce qu'il montre.
 */
export const images = {
  /**
   * Hero plein cadre : deux biologistes examinant des tubes de prélèvement.
   * Choisi pour sa moitié droite — c'est la seule zone que le voile laisse
   * lisible, donc c'est là que la photo doit dire « analyses médicales ».
   */
  hero: photo("photo-1582719471137-c3967ffb1c42", { w: "2000", h: "1200" }),

  /** Une photo par parcours visiteur, clés alignées sur `audiences.items[].image`. */
  audiences: {
    patient: photo("photo-1576671081741-c538eafccfff", { w: "1200", h: "742" }),
    physician: photo("photo-1666886573681-a8fbe983a3fd", { w: "1200", h: "742" }),
    company: photo("photo-1576765607924-3f7b8410a787", { w: "1200", h: "742" }),
  },

  /** Bande « Notre exigence » : la relecture au microscope, en portrait. */
  why: photo("photo-1650295894392-7fea9aa5a5a1", { w: "900", h: "700" }),

  /**
   * Avatars des avis Google, dans l'ordre de `reviews.items` — trois femmes,
   * trois hommes, en alternance. Portraits d'illustration : ce ne sont pas les
   * auteurs des avis, qui sont eux-mêmes des exemples (cf. `reviews.disclaimer`).
   */
  reviewAvatars: [
    avatar("photo-1531123897727-8f129e1688ce"),
    avatar("photo-1614023342667-6f060e9d1e04"),
    avatar("photo-1611432579402-7037e3e2c1e4"),
    avatar("photo-1521119989659-a83eee488004"),
    avatar("photo-1563132337-f159f484226c"),
    avatar("photo-1642257859842-c95f9fa8121d"),
  ],
};

export default images;
