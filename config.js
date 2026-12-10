/* =====================================================================
   ⚙️  PARAMÈTRES DU SITE DWD AKADEMIE — MODIFIEZ ICI
   ---------------------------------------------------------------------
   • Changez un prix, enregistrez le fichier : TOUTES les pages se mettent
     à jour (tableaux, totaux, "à partir de…").
   • price: null  →  le site affiche « Sur devis » (prix sur demande).
     Mettez un nombre (ex. price: 900) pour afficher le prix.
   ===================================================================== */
window.CONFIG = {
  centerName: "DWD Akademie",
  phone: "+216 93 061 370",            // affiché sur le site
  whatsapp: "21693061370",             // même numéro : chiffres seulement, avec 216
  email: "dwdakademie@gmail.com",
  address: {
    fr: "13 Rue de Belgique, Centre ville, Tunis, Tunisie",
    en: "13 Rue de Belgique, Downtown, Tunis, Tunisia",
    ar: "13 نهج بلجيكا، وسط المدينة، تونس"
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=13+Rue+de+Belgique+Tunis",
  facebookUrl: "https://www.facebook.com/profile.php?id=100089365711572",
  facebookFollowers: "16K",
  openingHours: { fr: "", en: "", ar: "" }, // ex. "Lun – Sam : 9h – 19h" (vide = masqué)

  currency: { fr: "DT", en: "TND", ar: "د.ت" },
  defaultLanguage: "fr",                // "fr", "en" ou "ar"
  showItalyBanner: true,                // bandeau « Nouveau : Italie » en haut des pages

  /* ---------- ALLEMAND : prix et heures par module ---------- */
  germanBookPrice: 30,                  // livre, par module
  german: [
    { level: "A1.1", price: 300, hours: 35 },
    { level: "A1.2", price: 300, hours: 35 },
    { level: "A2.1", price: 300, hours: 35 },
    { level: "A2.2", price: 300, hours: 35 },
    { level: "B1.1", price: 300, hours: 40 },
    { level: "B1.2", price: 300, hours: 40 },
    { level: "B2.1", price: 400, hours: 40 },
    { level: "B2.2", price: 400, hours: 40 }
  ],

  /* ---------- ANGLAIS / FRANÇAIS / ESPAGNOL / ITALIEN ---------- */
  otherLanguagesHours: 20,              // heures par niveau
  otherLanguages: [
    { level: "A1", price: 300 },
    { level: "A2", price: 300 },
    { level: "B1", price: 350 },
    { level: "B2", price: 500 }
  ],

  /* ---------- AUSBILDUNG & CHANCENKARTE : accompagnement ---------- */
  ausbildungPacks: [
    { id: "dossier",  price: null },                 // Dossier & candidatures
    { id: "complet",  price: null, featured: true }, // Accompagnement complet (cours + dossier + visa)
    { id: "chancen",  price: null }                  // Chancenkarte
  ],

  /* ---------- ITALIE : services étudiants (NOUVEAU) ---------- */
  italyPacks: [                  // Dossier visa étudiant
    { id: "full",    price: 5000, featured: true }   // Pack complet : orientation → arrivée
  ]
};
