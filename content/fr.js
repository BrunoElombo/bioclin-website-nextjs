/**
 * Contenu français — locale par défaut.
 *
 * Aucune chaîne n'est écrite en dur dans les composants : tout passe par ce
 * module. Pour brancher un CMS (Sanity, Contentful, Strapi, WordPress), il
 * suffit d'exporter la même forme depuis un loader asynchrone — rien dans
 * `components/` ne bouge. `content/en.js` doit rester structurellement
 * identique à ce fichier.
 */

const fr = {
  meta: {
    title: "Bioclin : laboratoire d'analyses médicales à Yaoundé",
    description:
      "Laboratoire d'analyses médicales à Yaoundé : hématologie, hémostase, parasitologie, microbiologie, immunohématologie, biochimie, hormonologie et immunologie. Résultats validés par un biologiste en 24 h.",
  },

  brand: {
    name: "Bioclin",
    tagline: "Laboratoire d'analyses médicales",
    phone: "+237 6 97 67 30 62",
    email: "bioclinlaboratoire@gmail.com",
    address:
      "Petit marché Fougerolles, après l'entrée Ministre, face station AXX, Yaoundé, Cameroun",
    facebook: "https://web.facebook.com/profile.php?id=100076354599578",
  },

  ui: {
    skipToContent: "Aller au contenu principal",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNav: "Navigation principale",
    languageLabel: "Choisir la langue",
    callUs: "Appeler le laboratoire",
    partners: "Partenaires",
    followUs: "Suivez-nous",
    facebook: "Bioclin sur Facebook",
  },

  nav: [
    { label: "Prestations", href: "#services" },
    { label: "Vous êtes", href: "#audiences" },
    { label: "Notre exigence", href: "#why" },
    { label: "Déroulé", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],

  navCta: { label: "Espace patient", href: "#portal" },

  hero: {
    eyebrow: "Laboratoire accrédité ISO 15189",
    title: "Un diagnostic précis,",
    titleAccent: "une décision éclairée.",
    subtitle:
      "Bioclin associe hématologie, biochimie et microbiologie à la relecture d'un biologiste médical. Votre médecin reçoit une réponse, pas seulement un chiffre.",
    primaryCta: { label: "Prendre rendez-vous", href: "#book" },
    secondaryCta: { label: "Consulter mes résultats", href: "#portal" },
    reassurance:
      "Sans rendez-vous pour les bilans courants · Prélèvement à domicile possible",
    badges: ["ISO 15189", "Contrôle qualité externe", "Biologistes certifiés"],
    statsLabel: "Bioclin en chiffres",
    stats: [
      { value: "24 h", label: "Délai moyen de rendu" },
      { value: "450+", label: "Analyses au catalogue" },
      { value: "99,2 %", label: "Rendus dans les délais" },
    ],
  },

  /**
   * Compte rendu d'exemple. Plus affiché depuis que le hero est passé en photo
   * plein cadre — conservé ici pour pouvoir le remonter dans une autre section
   * (parcours, prestations) sans réécrire le contenu.
   */
  heroReport: {
    patient: "Compte rendu type",
    reference: "BC-24-108734",
    status: "Validé",
    referenceLabel: "Réf.",
    rows: [
      { name: "Hémoglobine", value: "14,2", unit: "g/dL", state: "normal" },
      { name: "Glycémie à jeun", value: "1,04", unit: "g/L", state: "normal" },
      { name: "CRP", value: "8,6", unit: "mg/L", state: "watch" },
      { name: "Créatinine", value: "9,1", unit: "mg/L", state: "normal" },
    ],
    states: { normal: "Dans la norme", watch: "Au-dessus" },
    footnote: "Relu et signé par Dr A. Mbarga, biologiste médical",
  },

  trustBar: {
    // Noms d'exemple : à remplacer par les partenaires réels (ou à retirer).
    label: "La confiance des cliniciens et des employeurs de la région",
    items: [
      "Clinique du Mfoundi",
      "Groupe Santé Plus",
      "Polyclinique Nlongkak",
      "OccuHealth Cameroun",
      "Réseau Médic",
    ],
  },

  audiences: {
    eyebrow: "Vous êtes",
    title: "Un laboratoire, trois façons de travailler avec nous",
    subtitle:
      "Patients, médecins prescripteurs et entreprises n'ont ni les mêmes questions ni les mêmes délais. Chaque parcours est outillé séparément.",
    items: [
      {
        icon: "user",
        // `image` désigne une clé de `content/images.js`, pas une URL.
        image: "patient",
        imageAlt: "Prélèvement sanguin réalisé au laboratoire sur un patient assis",
        title: "Patient",
        body: "Prenez rendez-vous en ligne, préparez-vous correctement et récupérez un compte rendu signé dans un espace sécurisé.",
        points: [
          "Rendez-vous en ligne ou sans rendez-vous",
          "Consignes de préparation par analyse",
          "Compte rendu PDF horodaté et signé",
        ],
        cta: { label: "Prendre rendez-vous", href: "#book" },
      },
      {
        icon: "stethoscope",
        image: "physician",
        imageAlt: "Médecin ajustant son stéthoscope avant une consultation",
        title: "Médecin prescripteur",
        body: "Recevez les résultats de vos patients dès validation, avec l'antériorité et la possibilité d'appeler le biologiste de garde.",
        points: [
          "Transmission directe dès validation",
          "Antériorité et courbes d'évolution",
          "Ligne directe avec le biologiste",
        ],
        cta: { label: "Ouvrir un compte prescripteur", href: "#contact" },
      },
      {
        icon: "building",
        image: "company",
        imageAlt: "Campagne de dépistage : un salarié pris en charge par l'équipe soignante",
        title: "Entreprise",
        body: "Visites d'embauche, bilans périodiques et campagnes de dépistage, avec un reporting consolidé et anonymisé.",
        points: [
          "Campagnes sur site ou au laboratoire",
          "Reporting consolidé et anonymisé",
          "Facturation unique et conventionnée",
        ],
        cta: { label: "Demander une proposition", href: "#contact" },
      },
    ],
  },

  services: {
    eyebrow: "Nos prestations",
    title: "Huit disciplines, un seul plateau technique",
    subtitle:
      "De la numération de routine à l'antibiogramme, chaque échantillon suit la même chaîne de traçabilité et la même relecture par un biologiste.",
    items: [
      {
        icon: "droplet",
        title: "Hématologie",
        body: "Numération formule sanguine, vitesse de sédimentation et réticulocytes sur automate, avec relecture morphologique du frottis.",
      },
      {
        icon: "heartPulse",
        title: "Hémostase",
        body: "TP, INR, TCA et fibrinogène pour le suivi des traitements anticoagulants et le bilan préopératoire.",
      },
      {
        icon: "bug",
        title: "Parasitologie",
        body: "Goutte épaisse et TDR du paludisme, examen parasitologique des selles et des urines, recherche de microfilaires.",
      },
      {
        icon: "microscope",
        title: "Microbiologie",
        body: "Cultures, identifications et antibiogrammes qui orientent une thérapie ciblée plutôt qu'une prescription empirique.",
      },
      {
        icon: "droplets",
        title: "Immunohématologie",
        body: "Groupage ABO-Rhésus, phénotypage, recherche d'anticorps irréguliers et test de Coombs.",
      },
      {
        icon: "flask",
        title: "Biochimie",
        body: "Bilans rénal, hépatique, lipidique et glycémique, ionogramme et marqueurs de l'inflammation, rendus le jour même.",
      },
      {
        icon: "atom",
        title: "Hormonologie",
        body: "Bilans thyroïdien et gonadique, βhCG, prolactine et cortisol, dosés sur automate d'immunoanalyse.",
      },
      {
        icon: "shield",
        title: "Immunologie",
        body: "Sérologies infectieuses, marqueurs auto-immuns et bilans allergologiques validés par contrôles externes.",
      },
    ],
  },

  why: {
    eyebrow: "Notre exigence",
    title: "La justesse est un processus, pas une promesse",
    subtitle:
      "Trois contrôles séparent votre échantillon de votre compte rendu, et chacun est documenté.",
    imageAlt: "Biologiste au microscope relisant une lame au laboratoire",
    items: [
      {
        icon: "check",
        title: "Chaque résultat relu par un biologiste",
        body: "Aucun compte rendu ne sort du laboratoire sur la seule sortie d'automate. Un biologiste médical certifié valide et signe chaque dossier.",
      },
      {
        icon: "clock",
        title: "Résultats en 24 h, urgences en 3 h",
        body: "Les bilans courants sont rendus le lendemain matin. Les demandes marquées urgentes sont traitées et téléphonées sous trois heures.",
      },
      {
        icon: "lock",
        title: "Confidentiel par construction",
        body: "Les résultats ne sont remis qu'au patient ou au médecin prescripteur, via un espace chiffré et journalisé.",
      },
      {
        icon: "award",
        title: "Contrôlé de l'extérieur",
        body: "Nous participons à des programmes internationaux d'évaluation externe de la qualité : notre justesse est notée par des tiers, pas par nous.",
      },
    ],
  },

  process: {
    eyebrow: "Comment ça se passe",
    title: "Quatre étapes, de l'échantillon au compte rendu signé",
    steps: [
      {
        title: "Rendez-vous ou passage direct",
        body: "Réservez un créneau en ligne ou présentez-vous : les bilans courants ne nécessitent pas de rendez-vous.",
      },
      {
        title: "Prélèvement",
        body: "Au laboratoire ou à domicile par un infirmier qualifié, avec traçabilité par code-barres dès la première minute.",
      },
      {
        title: "Analyse & contrôle",
        body: "Passage sur automates, contrôles qualité internes, puis relecture par le biologiste de tout résultat hors norme.",
      },
      {
        title: "Remise sécurisée",
        body: "PDF signé dans votre espace et, avec votre accord, transmission directe à votre médecin.",
      },
    ],
  },

  /**
   * Avis Google — CONTENU D'EXEMPLE.
   *
   * Ni les avis, ni les noms, ni les portraits (`content/images.js`) ne sont
   * réels : ce bloc est une maquette du widget, prête à être branchée sur le
   * flux de la fiche Google Business Profile (Google Places API, champ
   * `reviews`). `reviews.disclaimer` est affiché sur la page tant que les
   * données ne sont pas réelles — à supprimer en même temps qu'elles.
   */
  reviews: {
    eyebrow: "Avis Google",
    title: "Ce que les patients disent de nous",
    subtitle:
      "Les avis déposés sur notre fiche Google, publiés tels quels, y compris ceux qui pointent nos délais d'attente.",
    summary: {
      label: "Note moyenne",
      score: "4,8",
      // Valeur numérique : elle pilote le remplissage des étoiles.
      scoreValue: 4.8,
      outOf: "sur 5",
      count: "214 avis Google",
      source: "Fiche Google Business Profile",
      // À remplacer par le lien de la fiche : https://g.page/r/<place-id>
      cta: {
        label: "Lire tous les avis sur Google",
        href: "https://www.google.com/maps/search/?api=1&query=Bioclin+laboratoire+Yaound%C3%A9",
      },
    },
    starsLabel: "Noté {rating} sur 5",
    disclaimer:
      "Avis d'exemple, fournis à titre de démonstration : ils seront remplacés par le flux réel de la fiche Google.",
    items: [
      {
        name: "Aline Mbappé",
        meta: "Local Guide · 14 avis",
        date: "Il y a 2 semaines",
        rating: 5,
        body: "Prélèvement à 7 h, résultats disponibles dans mon espace patient à 16 h le même jour. L'infirmière a pris le temps d'expliquer le jeûne à respecter. Rien à redire.",
      },
      {
        name: "Dr Serge Nkoulou",
        meta: "8 avis",
        date: "Il y a 1 mois",
        rating: 5,
        body: "Je prescris à Bioclin depuis deux ans. Les comptes rendus arrivent commentés et, dès qu'un résultat sort de la norme, le biologiste m'appelle. C'est exactement ce que j'attends d'un laboratoire.",
      },
      {
        name: "Christelle Ateba",
        meta: "Local Guide · 31 avis",
        date: "Il y a 1 mois",
        rating: 4,
        body: "Accueil professionnel et locaux impeccables. Un peu d'attente le samedi matin, mais le personnel annonce le délai dès l'arrivée, ce qui change tout.",
      },
      {
        name: "Jean-Paul Fotso",
        meta: "5 avis",
        date: "Il y a 2 mois",
        rating: 5,
        body: "Prélèvement à domicile pour ma mère, qui se déplace difficilement. Ponctualité parfaite et compte rendu transmis à son médecin dès le lendemain matin.",
      },
      {
        name: "Marlène Ngo Bakang",
        meta: "Local Guide · 22 avis",
        date: "Il y a 3 mois",
        rating: 5,
        body: "Campagne de bilans périodiques pour nos 40 salariés : organisée sur site en une matinée, avec une facturation unique et un rapport anonymisé. Nous renouvelons cette année.",
      },
      {
        name: "Étienne Kamdem",
        meta: "11 avis",
        date: "Il y a 4 mois",
        rating: 4,
        body: "Tarifs affichés clairement et devis remis avant le prélèvement. La goutte épaisse est revenue en moins de deux heures comme annoncé. Je retire une étoile pour le stationnement, difficile en fin de matinée.",
      },
    ],
  },

  cta: {
    eyebrow: "Prêt à commencer",
    title: "Besoin d'une analyse cette semaine ?",
    body: "Réservez en ligne en moins de deux minutes, ou appelez le laboratoire : nous vous expliquons la préparation à suivre pour votre bilan.",
    primary: { label: "Prendre rendez-vous", href: "#book" },
    secondary: { label: "Appeler le laboratoire", href: "tel:+237697673062" },
  },

  hours: {
    title: "Horaires d'ouverture",
    slots: [
      { days: "Lundi – Vendredi", time: "06h30 – 18h00" },
      { days: "Samedi", time: "07h00 – 14h00" },
      { days: "Dimanche", time: "Urgences uniquement" },
    ],
  },

  footer: {
    blurb:
      "Bioclin est un laboratoire d'analyses de biologie médicale au service des patients, des médecins et des entreprises.",
    contactTitle: "Contact",
    columns: [
      {
        title: "Laboratoire",
        links: [
          { label: "Prestations", href: "#services" },
          { label: "Notre exigence", href: "#why" },
          { label: "Déroulé d'un examen", href: "#process" },
          { label: "Nos huit disciplines", href: "#services" },
        ],
      },
      {
        title: "Patients",
        links: [
          { label: "Prendre rendez-vous", href: "#book" },
          { label: "Espace patient", href: "#portal" },
          { label: "Guide de préparation", href: "#process" },
          { label: "Avis Google", href: "#reviews" },
          { label: "Nous contacter", href: "#contact" },
        ],
      },
    ],
    legal: "Documentation d'accréditation et qualité disponible sur demande.",
    rights: "Tous droits réservés.",
  },
};

export default fr;
