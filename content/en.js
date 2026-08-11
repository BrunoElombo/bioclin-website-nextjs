/**
 * English content.
 *
 * Structurally identical to `content/fr.js` — same keys, same array lengths,
 * same order. If you add a field here, add it there too; the components read
 * one shape and do not branch on locale.
 */

const en = {
  meta: {
    title: "Bioclin: clinical analysis laboratory in Yaoundé",
    description:
      "Clinical analysis laboratory in Yaoundé: hematology, haemostasis, parasitology, microbiology, immunohaematology, clinical chemistry, hormone assays and immunology. Biologist-validated results in 24 hours.",
  },

  brand: {
    name: "Bioclin",
    tagline: "Clinical analysis laboratory",
    phone: "+237 6 97 67 30 62",
    email: "bioclinlaboratoire@gmail.com",
    address:
      "Petit marché Fougerolles, past the Entrée Ministre, opposite the AXX station, Yaoundé, Cameroon",
    facebook: "https://web.facebook.com/profile.php?id=100076354599578",
  },

  ui: {
    skipToContent: "Skip to main content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNav: "Main navigation",
    languageLabel: "Choose language",
    callUs: "Call the laboratory",
    partners: "Partners",
    followUs: "Follow us",
    facebook: "Bioclin on Facebook",
  },

  nav: [
    { label: "Services", href: "#services" },
    { label: "Who you are", href: "#audiences" },
    { label: "Our standard", href: "#why" },
    { label: "How it works", href: "#process" },
    { label: "Contact", href: "#contact" },
  ],

  navCta: { label: "Patient portal", href: "#portal" },

  hero: {
    eyebrow: "ISO 15189 accredited laboratory",
    title: "Precise diagnostics,",
    titleAccent: "results you can act on.",
    subtitle:
      "Bioclin combines hematology, clinical chemistry and microbiology with senior biologist review, so your physician gets an answer, not just a number.",
    primaryCta: { label: "Book a test", href: "#book" },
    secondaryCta: { label: "Get my results", href: "#portal" },
    reassurance:
      "No appointment needed for routine panels · Home collection available",
    badges: ["ISO 15189", "External quality control", "Certified biologists"],
    statsLabel: "Bioclin by the numbers",
    stats: [
      { value: "24h", label: "Average turnaround" },
      { value: "450+", label: "Tests in catalogue" },
      { value: "99.2%", label: "On-time delivery" },
    ],
  },

  /**
   * Sample report. No longer rendered now that the hero is a full-bleed
   * photograph — kept here so it can be lifted into another section (process,
   * services) without rewriting the content.
   */
  heroReport: {
    patient: "Sample report",
    reference: "BC-24-108734",
    status: "Validated",
    referenceLabel: "Ref.",
    rows: [
      { name: "Hemoglobin", value: "14.2", unit: "g/dL", state: "normal" },
      { name: "Glucose (fasting)", value: "1.04", unit: "g/L", state: "normal" },
      { name: "CRP", value: "8.6", unit: "mg/L", state: "watch" },
      { name: "Creatinine", value: "9.1", unit: "mg/L", state: "normal" },
    ],
    states: { normal: "In range", watch: "Above range" },
    footnote: "Reviewed and signed by Dr. A. Mbarga, Medical Biologist",
  },

  trustBar: {
    // Placeholder names: replace with the real partners, or drop the strip.
    label: "Trusted by clinicians and employers across the region",
    items: [
      "Clinique du Mfoundi",
      "Groupe Santé Plus",
      "Polyclinique Nlongkak",
      "OccuHealth Cameroun",
      "Réseau Médic",
    ],
  },

  audiences: {
    eyebrow: "Who you are",
    title: "One laboratory, three ways to work with us",
    subtitle:
      "Patients, prescribing physicians and companies do not ask the same questions or work to the same deadlines. Each path is equipped separately.",
    items: [
      {
        icon: "user",
        // `image` names a key in `content/images.js`, not a URL.
        image: "patient",
        imageAlt: "A blood sample being drawn from a seated patient at the laboratory",
        title: "Patient",
        body: "Book online, prepare properly, and collect a signed report from a secure portal.",
        points: [
          "Book online or simply walk in",
          "Preparation instructions per test",
          "Signed, time-stamped PDF report",
        ],
        cta: { label: "Book a test", href: "#book" },
      },
      {
        icon: "stethoscope",
        image: "physician",
        imageAlt: "A physician putting on a stethoscope before a consultation",
        title: "Prescribing physician",
        body: "Receive your patients' results the moment they are validated, with prior history and a direct line to the duty biologist.",
        points: [
          "Delivered as soon as validated",
          "Prior results and trend curves",
          "Direct line to the biologist",
        ],
        cta: { label: "Open a physician account", href: "#contact" },
      },
      {
        icon: "building",
        image: "company",
        imageAlt: "A screening campaign: an employee being seen by the clinical team",
        title: "Company",
        body: "Pre-employment checks, periodic health reviews and screening campaigns, with consolidated anonymised reporting.",
        points: [
          "On-site or in-lab campaigns",
          "Consolidated, anonymised reporting",
          "Single contracted invoice",
        ],
        cta: { label: "Request a proposal", href: "#contact" },
      },
    ],
  },

  services: {
    eyebrow: "What we run",
    title: "Eight disciplines, one laboratory floor",
    subtitle:
      "From a routine blood count to an antibiogram, every sample follows the same chain of custody and the same biologist review.",
    items: [
      {
        icon: "droplet",
        title: "Hematology",
        body: "Complete blood counts, sedimentation rate and reticulocytes on automated analyzers, with morphology review of the smear.",
      },
      {
        icon: "heartPulse",
        title: "Haemostasis",
        body: "PT, INR, APTT and fibrinogen for anticoagulant monitoring and pre-operative work-ups.",
      },
      {
        icon: "bug",
        title: "Parasitology",
        body: "Thick smears and malaria rapid tests, stool and urine parasitology, microfilariae screening.",
      },
      {
        icon: "microscope",
        title: "Microbiology",
        body: "Cultures, identification and antibiograms that guide targeted therapy instead of empirical prescribing.",
      },
      {
        icon: "droplets",
        title: "Immunohaematology",
        body: "ABO-Rhesus grouping, phenotyping, irregular antibody screening and the Coombs test.",
      },
      {
        icon: "flask",
        title: "Clinical chemistry",
        body: "Renal, hepatic, lipid and glucose panels, electrolytes and inflammatory markers, reported the same day.",
      },
      {
        icon: "atom",
        title: "Hormone assays",
        body: "Thyroid and gonadal panels, βhCG, prolactin and cortisol, run on an immunoassay analyzer.",
      },
      {
        icon: "shield",
        title: "Immunology",
        body: "Infectious serology, autoimmune markers and allergy panels validated against external quality schemes.",
      },
    ],
  },

  why: {
    eyebrow: "Our standard",
    title: "Accuracy is a process, not a promise",
    subtitle:
      "Three controls sit between your sample and your report, and each one is documented.",
    imageAlt: "A biologist at the microscope reviewing a slide in the laboratory",
    items: [
      {
        icon: "check",
        title: "Every result reviewed by a biologist",
        body: "No report leaves the lab on instrument output alone. A certified medical biologist validates and signs each file.",
      },
      {
        icon: "clock",
        title: "Results in 24 hours, urgent in 3",
        body: "Routine panels are reported the next morning. Flagged urgent requests are processed and phoned through within three hours.",
      },
      {
        icon: "lock",
        title: "Confidential by design",
        body: "Results are released only to the patient or the prescribing physician, through an encrypted portal with audit logging.",
      },
      {
        icon: "award",
        title: "Externally controlled",
        body: "We take part in international proficiency testing schemes, so our accuracy is graded by third parties, not by us.",
      },
    ],
  },

  process: {
    eyebrow: "How it works",
    title: "Four steps from sample to signed report",
    steps: [
      {
        title: "Book or walk in",
        body: "Reserve a slot online or simply come by: routine panels need no appointment.",
      },
      {
        title: "Collection",
        body: "Sampling at the lab or at home by a qualified nurse, with barcode traceability from the first minute.",
      },
      {
        title: "Analysis & control",
        body: "Automated runs, internal quality controls, then biologist review of anything outside reference range.",
      },
      {
        title: "Secure delivery",
        body: "Signed PDF in your portal and, with your consent, sent directly to your physician.",
      },
    ],
  },

  /**
   * Google reviews — PLACEHOLDER CONTENT.
   *
   * The reviews, the names and the portraits (`content/images.js`) are all
   * invented: this block is a mock of the widget, ready to be wired to the
   * Google Business Profile feed (Google Places API, `reviews` field).
   * `reviews.disclaimer` stays on the page until the data is real — delete it
   * at the same time.
   */
  reviews: {
    eyebrow: "Google reviews",
    title: "What our patients say",
    subtitle:
      "Reviews left on our Google listing, published as written, including the ones that flag our waiting times.",
    summary: {
      label: "Average rating",
      score: "4.8",
      // Numeric value: it drives the star fill.
      scoreValue: 4.8,
      outOf: "out of 5",
      count: "214 Google reviews",
      source: "Google Business Profile listing",
      // Swap for the listing's own link: https://g.page/r/<place-id>
      cta: {
        label: "Read every review on Google",
        href: "https://www.google.com/maps/search/?api=1&query=Bioclin+laboratoire+Yaound%C3%A9",
      },
    },
    starsLabel: "Rated {rating} out of 5",
    disclaimer:
      "Sample reviews, shown for demonstration only: they will be replaced by the live feed from the Google listing.",
    items: [
      {
        name: "Aline Mbappé",
        meta: "Local Guide · 14 reviews",
        date: "2 weeks ago",
        rating: 5,
        body: "Sampled at 7am, results in my patient portal by 4pm the same day. The nurse took the time to explain the fasting rules beforehand. Nothing to fault.",
      },
      {
        name: "Dr Serge Nkoulou",
        meta: "8 reviews",
        date: "1 month ago",
        rating: 5,
        body: "I have been referring to Bioclin for two years. Reports arrive with comments, and the biologist phones me whenever a result falls outside range. Exactly what I want from a laboratory.",
      },
      {
        name: "Christelle Ateba",
        meta: "Local Guide · 31 reviews",
        date: "1 month ago",
        rating: 4,
        body: "Professional reception and spotless premises. Some waiting on Saturday mornings, but staff tell you the delay as you walk in, which makes all the difference.",
      },
      {
        name: "Jean-Paul Fotso",
        meta: "5 reviews",
        date: "2 months ago",
        rating: 5,
        body: "Home collection for my mother, who struggles to get around. Perfectly on time, and the report reached her physician the next morning.",
      },
      {
        name: "Marlène Ngo Bakang",
        meta: "Local Guide · 22 reviews",
        date: "3 months ago",
        rating: 5,
        body: "Periodic check-ups for our 40 staff: run on site in a single morning, one invoice, and an anonymised summary report. We are booking again this year.",
      },
      {
        name: "Étienne Kamdem",
        meta: "11 reviews",
        date: "4 months ago",
        rating: 4,
        body: "Prices posted clearly and a quote handed over before sampling. The malaria smear came back in under two hours as promised. One star off for the parking, which is tight late morning.",
      },
    ],
  },

  cta: {
    eyebrow: "Ready when you are",
    title: "Need a test this week?",
    body: "Book online in under two minutes, or call the lab and we will walk you through the preparation for your panel.",
    primary: { label: "Book a test", href: "#book" },
    secondary: { label: "Call the lab", href: "tel:+237697673062" },
  },

  hours: {
    title: "Opening hours",
    slots: [
      { days: "Monday – Friday", time: "06:30 – 18:00" },
      { days: "Saturday", time: "07:00 – 14:00" },
      { days: "Sunday", time: "Urgent requests only" },
    ],
  },

  footer: {
    blurb:
      "Bioclin is a clinical analysis laboratory serving patients, physicians and employers with accredited diagnostic testing.",
    contactTitle: "Contact",
    columns: [
      {
        title: "Laboratory",
        links: [
          { label: "Services", href: "#services" },
          { label: "Our standard", href: "#why" },
          { label: "How it works", href: "#process" },
          { label: "Our eight disciplines", href: "#services" },
        ],
      },
      {
        title: "Patients",
        links: [
          { label: "Book a test", href: "#book" },
          { label: "Patient portal", href: "#portal" },
          { label: "Preparation guide", href: "#process" },
          { label: "Google reviews", href: "#reviews" },
          { label: "Contact us", href: "#contact" },
        ],
      },
    ],
    legal: "Accreditation and quality documentation available on request.",
    rights: "All rights reserved.",
  },
};

export default en;
