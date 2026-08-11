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

export const images = {
  /**
   * Hero plein cadre. Choisi pour son quart supérieur droit : c'est la seule
   * zone que le voile du hero laisse lisible, donc c'est là que la photo doit
   * dire « laboratoire ». Variante testée, plus littérale mais plus plate
   * (couloir d'automates, sans personnage) :
   * photo-1579154204601-01588f351e67.
   */
  hero: photo("photo-1581093450021-4a7360e9a6b5", { w: "2000", h: "1200" }),

  /** Une photo par parcours visiteur, clés alignées sur `audiences.items[].image`. */
  audiences: {
    patient: photo("photo-1666214280557-f1b5022eb634", { w: "1200", h: "742" }),
    physician: photo("photo-1576091160399-112ba8d25d1d", { w: "1200", h: "742" }),
    company: photo("photo-1522071820081-009f0129c71c", { w: "1200", h: "742" }),
  },

  /**
   * Avatars des avis Google, dans l'ordre de `reviews.items`. Portraits
   * d'illustration : ce ne sont pas les auteurs des avis, qui sont eux-mêmes
   * des exemples (cf. `reviews.disclaimer`).
   */
  reviewAvatars: [
    avatar("photo-1531123897727-8f129e1688ce"),
    avatar("photo-1560250097-0b93528c311a"),
    avatar("photo-1611432579699-484f7990b127"),
    avatar("photo-1521119989659-a83eee488004"),
    avatar("photo-1573496359142-b8d87734a5a2"),
    avatar("photo-1568602471122-7832951cc4c5"),
  ],
};

export default images;
