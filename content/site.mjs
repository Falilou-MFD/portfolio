/**
 * Single source of truth for the portfolio.
 * Owner-confirmed facts only. Unconfirmed blocks stay null and are not rendered.
 * FR is the source language; EN is adapted (American spelling).
 */

export const site = {
  name: "Mouhamadou Falilou DIAGNE",
  brand: "Falilou_MFD",
  email: "falilou1999@gmail.com",
  location: {
    fr: "Dakar, Sénégal",
    en: "Dakar, Senegal",
  },
  profiles: {
    github: "https://github.com/Falilou-MFD",
    huggingface: "https://huggingface.co/Falilou-MFD",
    linkedin: "https://linkedin.com/in/faliloumfd",
  },
  cvPdf: {
    fr: "assets/cv/CV_Mouhamadou_Falilou_DIAGNE_FR.pdf",
    en: "assets/cv/CV_Mouhamadou_Falilou_DIAGNE_EN.pdf",
  },

  positioning: {
    fr: "Je conçois des solutions de données et des applications utiles, à la croisée de la data, de l'IA, de l'ingénierie et de la santé.",
    en: "I build useful data solutions and applications at the intersection of data, AI, engineering and health.",
  },

  heroFacts: {
    fr: [
      {
        label: "Formation",
        value: "Master IA & Big Data, ESP-UCAD (en cours) · Licence Big Data, DIT",
      },
      {
        label: "Expérience",
        value: "Stage Data & Reporting (2026) · BI à la SAR (2025)",
      },
    ],
    en: [
      {
        label: "Education",
        value: "MSc in AI & Big Data, ESP-UCAD (in progress) · BSc in Big Data, DIT",
      },
      {
        label: "Experience",
        value: "Data & Reporting internship (2026) · BI at SAR (2025)",
      },
    ],
  },

  education: {
    fr: [
      {
        period: "2026 – en cours",
        title: "Master en Intelligence Artificielle et Big Data (IABD)",
        place: "École Supérieure Polytechnique (ESP-UCAD), Dakar",
      },
      {
        period: "2024 – 2026",
        title: "Licence en Informatique — spécialisation Big Data",
        place: "Dakar Institute of Technology (DIT), Dakar",
      },
      {
        period: "2018 – 2023",
        title: "Parcours initial en sciences médicales",
        place: "Faculté de Médecine, de Pharmacie et d'Odontologie (FMPO), UCAD, Dakar",
      },
    ],
    en: [
      {
        period: "2026 – present",
        title: "MSc in Artificial Intelligence and Big Data (IABD)",
        place: "École Supérieure Polytechnique (ESP-UCAD), Dakar",
      },
      {
        period: "2024 – 2026",
        title: "BSc in Computer Science — Big Data specialization",
        place: "Dakar Institute of Technology (DIT), Dakar",
      },
      {
        period: "2018 – 2023",
        title: "Initial medical sciences track",
        place: "Faculty of Medicine, Pharmacy and Dentistry (FMPO), UCAD, Dakar",
      },
    ],
  },

  skills: {
    fr: [
      {
        title: "Data engineering & outils",
        items: ["Apache Airflow", "dbt", "Docker", "Kubernetes", "modélisation ETL"],
      },
      {
        title: "Bases de données",
        items: ["PostgreSQL", "PostGIS", "SQL avancé", "DuckDB"],
      },
      {
        title: "Programmation & data science",
        items: ["Python (pandas, scikit-learn)", "R (R Shiny)", "modélisation statistique", "régression", "ACP"],
      },
      {
        title: "Visualisation & BI",
        items: ["Power BI", "Reflex", "SAP Analytics Cloud", "Plotly"],
      },
      {
        title: "Méthodes & environnement",
        items: ["Git/GitHub", "Linux", "Agile/Scrum", "documentation technique"],
      },
    ],
    en: [
      {
        title: "Data engineering & tools",
        items: ["Apache Airflow", "dbt", "Docker", "Kubernetes", "ETL modeling"],
      },
      {
        title: "Databases",
        items: ["PostgreSQL", "PostGIS", "Advanced SQL", "DuckDB"],
      },
      {
        title: "Programming & data science",
        items: ["Python (pandas, scikit-learn)", "R (R Shiny)", "statistical modeling", "regression", "PCA"],
      },
      {
        title: "Visualization & BI",
        items: ["Power BI", "Reflex", "SAP Analytics Cloud", "Plotly"],
      },
      {
        title: "Methods & environment",
        items: ["Git/GitHub", "Linux", "Agile/Scrum", "technical documentation"],
      },
    ],
  },

  languages: {
    fr: ["Français — langue maternelle", "Anglais — niveau professionnel"],
    en: ["French — native", "English — professional working proficiency"],
  },

  filters: [
    { key: "all", fr: "Tous", en: "All" },
    { key: "data", fr: "Data", en: "Data" },
    { key: "ai", fr: "IA", en: "AI" },
    { key: "health", fr: "Santé", en: "Health" },
    { key: "web", fr: "Web", en: "Web" },
    { key: "mobile", fr: "Mobile", en: "Mobile" },
    { key: "academic", fr: "Académique", en: "Academic" },
  ],

  ui: {
    fr: {
      skip: "Aller au contenu",
      home: "Accueil",
      projects: "Projets",
      experience: "Expérience",
      research: "Recherche",
      about: "À propos",
      contact: "Contact",
      cv: "CV",
      switchLang: "EN",
      switchLangLabel: "Passer à l'anglais",
      theme: "Changer de thème",
      brandLabel: "Accueil — Mouhamadou Falilou DIAGNE",
      navLabel: "Navigation principale",
      footerLabel: "Pied de page",
      profiles: "Profils publics",
      seeAllProjects: "Voir tous les projets",
      seeExperience: "Voir les expériences",
      viewProject: "Voir le projet",
      viewEntry: "Voir l'expérience",
      viewDetails: "Voir la fiche",
      selectedWork: "Projets & réalisations",
      relatedWork: "Travaux liés",
      experienceTeaser: "Expériences professionnelles",
      focusAreas: "Axes de travail",
      contactCta: "Échanger",
      downloadCv: "Voir le CV",
      emailMe: "M'écrire",
      contactForm: "Formulaire de contact",
      formName: "Nom",
      formEmail: "Votre e-mail",
      formSubject: "Objet",
      formMessage: "Message",
      formSend: "Préparer l'e-mail",
      formNote: "Le formulaire ouvre votre logiciel de messagerie avec le message prérempli.",
      directEmail: "E-mail direct",
      heroKicker: "Data · IA · Ingénierie · Santé",
      projectsIntro:
        "Une sélection de projets académiques, personnels et collectifs. Chaque fiche précise le contexte, la contribution et le niveau de maturité.",
      experienceIntro:
        "Deux expériences professionnelles, présentées du plus récent au plus ancien. L'une reste anonymisée pour des raisons de confidentialité.",
      researchIntro:
        "Centres d'intérêt et orientations futures en santé computationnelle, santé publique, épidémiologie, IA en santé et science des données de santé.",
      aboutIntro:
        "Mon portfolio rassemble des projets académiques, personnels et collectifs, ainsi que deux expériences professionnelles. Les fiches distinguent toujours le résultat du projet de ma contribution personnelle.",
      contactIntro:
        "Vous pouvez m'écrire directement par e-mail ou utiliser le formulaire ci-dessous. Mon profil LinkedIn reste disponible pour un premier échange.",
      cvIntro:
        "Parcours, expériences, compétences, projets et réalisations.",
      cvNote: null,
      downloadCv: "Télécharger le CV PDF",
      myContribution: "Ma contribution",
      projectStack: "Stack du projet",
      verifiedStack: "Technologies vérifiées",
      technologies: "Technologies",
      approach: "Démarche",
      context: "Contexte",
      results: "Résultats",
      limitations: "Limites",
      labExperiments: "Expérimentations",
      labMethod: "Méthode",
      labResult: "Résultat",
      links: "Liens",
      status: "Statut",
      year: "Année",
      period: "Période",
      domain: "Domaine",
      formation: "Formation",
      experienceFact: "Expérience",
      profile: "Profil",
      online: "En ligne",
      education: "Formation",
      skills: "Compétences",
      languages: "Langues",
      location: "Localisation",
      printCv: "Imprimer / PDF",
      printHint: "L'impression du navigateur permet d'enregistrer cette page en PDF.",
      selectedProjects: "Projets & réalisations",
      backToTop: "Haut de page",
      footerNav: "Navigation",
      footerOnline: "En ligne",
      footerInfo: "Informations",
      contactDetails: "Coordonnées",
      readMore: "Lire la suite",
      allProjects: "Tous les projets",
      allExperience: "Toutes les expériences",
      rights: "Tous droits réservés.",
      toolsWithheld: "Outils internes non divulgués",
      statusLabels: {
        award: "Projet primé",
        prototype: "Prototype",
        academic: "Projet académique",
        completed: "Terminé",
        "in-progress": "En cours",
        professional: "Expérience professionnelle",
        confidential: "Confidentiel",
        research: "Axe de recherche",
      },
      confidentialityNotice:
        "Le nom de l'organisation, le projet, les données, les identifiants et l'architecture ne sont pas divulgués. Seuls des outils génériques sont cités.",
      backToExperience: "Retour aux expériences",
      backToProjects: "Retour aux projets",
      external: "Lien externe",
      allFocus: "Data · Intelligence artificielle · Ingénierie · Santé",
      filterLabel: "Filtrer les projets",
      projectPreview: "Aperçu du projet",
      galleryLabel: "Captures du projet",
      galleryView: "Afficher la capture",
      galleryZoom: "Agrandir la capture",
      galleryZoomHint: "Cliquez sur une capture pour l'agrandir.",
      galleryClose: "Fermer l'aperçu",
      galleryPrev: "Capture précédente",
      galleryNext: "Capture suivante",
      demoTitle: "Démo interactive",
      demoLoad: "Charger la démo interactive",
      demoOpen: "Ouvrir dans un nouvel onglet",
      demoFrameTitle: "Démo interactive du projet",
    },
    en: {
      skip: "Skip to content",
      home: "Home",
      projects: "Projects",
      experience: "Experience",
      research: "Research",
      about: "About",
      contact: "Contact",
      cv: "Resume",
      switchLang: "FR",
      switchLangLabel: "Switch to French",
      theme: "Change theme",
      brandLabel: "Home — Mouhamadou Falilou DIAGNE",
      navLabel: "Main navigation",
      footerLabel: "Footer",
      profiles: "Public profiles",
      seeAllProjects: "View all projects",
      seeExperience: "View experience",
      viewProject: "View project",
      viewEntry: "View experience",
      viewDetails: "View details",
      selectedWork: "Projects & Work",
      relatedWork: "Related work",
      experienceTeaser: "Professional experience",
      focusAreas: "Focus areas",
      contactCta: "Get in touch",
      downloadCv: "View resume",
      emailMe: "Email me",
      contactForm: "Contact form",
      formName: "Name",
      formEmail: "Your email",
      formSubject: "Subject",
      formMessage: "Message",
      formSend: "Prepare email",
      formNote: "The form opens your email client with the message pre-filled.",
      directEmail: "Direct email",
      heroKicker: "Data · AI · Engineering · Health",
      projectsIntro:
        "A selection of academic, personal and collective projects. Each entry states its context, contribution and level of maturity.",
      experienceIntro:
        "Two professional experiences, most recent first. One remains anonymized for confidentiality reasons.",
      researchIntro:
        "Areas of interest and future directions in computational health, public health, epidemiology, AI in healthcare and health data science.",
      aboutIntro:
        "My portfolio brings together academic, personal and collective projects, plus two professional experiences. Every entry separates the project outcome from my personal contribution.",
      contactIntro:
        "You can email me directly or use the form below. My LinkedIn profile is also available for a first conversation.",
      cvIntro:
        "Background, experience, skills, projects and work.",
      cvNote: null,
      downloadCv: "Download CV PDF",
      myContribution: "My contribution",
      projectStack: "Project stack",
      verifiedStack: "Verified stack",
      technologies: "Technologies",
      approach: "Approach",
      context: "Context",
      results: "Results",
      limitations: "Limitations",
      labExperiments: "Experiments",
      labMethod: "Method",
      labResult: "Result",
      links: "Links",
      status: "Status",
      year: "Year",
      period: "Period",
      domain: "Domain",
      formation: "Education",
      experienceFact: "Experience",
      profile: "Profile",
      online: "Online",
      education: "Education",
      skills: "Skills",
      languages: "Languages",
      location: "Location",
      printCv: "Print / PDF",
      printHint: "Use your browser's print dialog to save this page as a PDF.",
      selectedProjects: "Projects & Work",
      backToTop: "Back to top",
      footerNav: "Navigation",
      footerOnline: "Online",
      footerInfo: "Information",
      contactDetails: "Contact details",
      readMore: "Read more",
      allProjects: "All projects",
      allExperience: "All experience",
      rights: "All rights reserved.",
      toolsWithheld: "Internal tools not disclosed",
      statusLabels: {
        award: "Award-winning project",
        prototype: "Prototype",
        academic: "Academic project",
        completed: "Completed",
        "in-progress": "In progress",
        professional: "Professional experience",
        confidential: "Confidential",
        research: "Research focus",
      },
      confidentialityNotice:
        "The organization name, project, data, identifiers and architecture are not disclosed. Only generic tools are mentioned.",
      backToExperience: "Back to experience",
      backToProjects: "Back to projects",
      external: "External link",
      allFocus: "Data · Artificial intelligence · Engineering · Health",
      filterLabel: "Filter projects",
      projectPreview: "Project preview",
      galleryLabel: "Project screenshots",
      galleryView: "View screenshot",
      galleryZoom: "Enlarge screenshot",
      galleryZoomHint: "Click a screenshot to enlarge it.",
      galleryClose: "Close preview",
      galleryPrev: "Previous screenshot",
      galleryNext: "Next screenshot",
      demoTitle: "Interactive demo",
      demoLoad: "Load interactive demo",
      demoOpen: "Open in a new tab",
      demoFrameTitle: "Interactive project demo",
    },
  },

  focus: {
    fr: [
      { title: "Data", text: "Préparation, analyse et visualisation de données." },
      { title: "Intelligence artificielle", text: "Expérimentations de machine learning et évaluation honnête des limites." },
      { title: "Ingénierie", text: "Applications web, API et déploiement conteneurisé." },
      { title: "Santé", text: "Santé publique, épidémiologie et données de santé." },
    ],
    en: [
      { title: "Data", text: "Data preparation, analysis and visualization." },
      { title: "Artificial intelligence", text: "Machine learning experiments with explicit limitations." },
      { title: "Engineering", text: "Web applications, APIs and containerized deployment." },
      { title: "Health", text: "Public health, epidemiology and health data." },
    ],
  },

  entries: [
    {
      slug: "sangconnect",
      type: "project",
      order: 1,
      featured: true,
      status: ["award", "prototype"],
      year: "2026",
      filters: ["health", "data", "academic"],
      tags: ["Collectif", "Java", "PostgreSQL", "Santé"],
      links: [{ label: "GitHub", url: "https://github.com/Falilou-MFD/SangConnect_bis" }],
      media: {
        layout: "landscape",
        note: {
          fr: "Captures de l'application exécutée localement — comptes et données de démonstration synthétiques ; envoi de SMS simulé.",
          en: "Captures from the locally running application — synthetic demo accounts and data; SMS sending is simulated.",
        },
        items: [
          {
            src: "projects/sangconnect/accueil.png",
            alt: {
              fr: "Page d'accueil de SangConnect avec sélection d'un produit et d'un groupe sanguin.",
              en: "SangConnect home page with product and blood group selectors.",
            },
            caption: {
              fr: "Accueil — recherche des banques par produit et groupe sanguin.",
              en: "Home — find blood banks by product and blood group.",
            },
          },
          {
            src: "projects/sangconnect/comprendre-le-don.png",
            alt: {
              fr: "Page Comprendre le don de SangConnect avec les informations pratiques sur le don de sang.",
              en: "SangConnect Understand Donation page with practical blood donation information.",
            },
            caption: {
              fr: "Comprendre le don — informations pratiques sur le parcours de don.",
              en: "Understand donation — practical information about the donation process.",
            },
          },
          {
            src: "projects/sangconnect/banques.png",
            alt: {
              fr: "Carte des banques de sang partenaires au Sénégal.",
              en: "Map of partner blood banks in Senegal.",
            },
            caption: {
              fr: "Banques de sang — carte interactive et informations pratiques.",
              en: "Blood banks — interactive map and practical information.",
            },
          },
          {
            src: "projects/sangconnect/banques-liste.png",
            alt: {
              fr: "Liste des banques de sang affichée sous la carte avec type, zone et téléphone.",
              en: "Blood bank list displayed below the map with type, area and phone number.",
            },
            caption: {
              fr: "Annuaire des banques — liste des huit banques de sang connectées.",
              en: "Blood bank directory — list of the eight connected blood banks.",
            },
          },
          {
            src: "projects/sangconnect/inscription.png",
            alt: {
              fr: "Formulaire d'inscription donneur SangConnect organisé en étapes identité, compte et consentement.",
              en: "SangConnect donor registration form organized into identity, account and consent steps.",
            },
            caption: {
              fr: "Inscription — création d'un compte donneur en trois étapes.",
              en: "Registration — donor account creation in three steps.",
            },
          },
          {
            src: "projects/sangconnect/connexion.png",
            alt: {
              fr: "Écran de connexion SangConnect avec champs d'identifiant et de mot de passe.",
              en: "SangConnect sign-in screen with identifier and password fields.",
            },
            caption: {
              fr: "Connexion — authentification à l'espace personnel.",
              en: "Sign in — authentication to the personal account area.",
            },
          },
          {
            src: "projects/sangconnect/tableau-de-bord.png",
            alt: {
              fr: "Tableau de bord national d'administration de SangConnect.",
              en: "SangConnect national administration dashboard.",
            },
            caption: {
              fr: "Tableau de bord national — vue consolidée de la démonstration.",
              en: "National dashboard — consolidated demonstration view.",
            },
          },
          {
            src: "projects/sangconnect/donneur-profil.png",
            alt: {
              fr: "Profil du donneur Awa Diop avec sa carte donneur à QR code et son historique protégé.",
              en: "Donor profile for Awa Diop with a QR-code donor card and protected history.",
            },
            caption: {
              fr: "Profil donneur — carte donneur avec QR code et historique protégé.",
              en: "Donor profile — donor card with QR code and protected history.",
            },
          },
          {
            src: "projects/sangconnect/donneur-alertes.png",
            alt: {
              fr: "Écran des appels au don de SangConnect affichant une alerte critique compatible avec le groupe et la zone du donneur.",
              en: "SangConnect donation call screen showing a critical alert matching the donor's blood group and area.",
            },
            caption: {
              fr: "Alertes SOS donneur — appels au don compatibles avec le groupe et la zone.",
              en: "Donor SOS alerts — donation calls matching blood group and area.",
            },
          },
          {
            src: "projects/sangconnect/banque-tableau-de-bord.png",
            alt: {
              fr: "Tableau de bord de la banque CNTS (Fann) avec indicateurs de stock et graphique par groupe sanguin.",
              en: "CNTS (Fann) blood bank dashboard with stock indicators and a chart by blood group.",
            },
            caption: {
              fr: "Tableau de bord banque — indicateurs de stock et alertes du CNTS (Fann).",
              en: "Blood bank dashboard — stock indicators and alerts for CNTS (Fann).",
            },
          },
          {
            src: "projects/sangconnect/banque-recherche-donneur.png",
            alt: {
              fr: "Recherche d'un donneur par numéro dans l'espace banque, avec le résultat Awa Diop pour le numéro 1000001.",
              en: "Donor search by number in the blood bank area, showing Awa Diop for donor number 1000001.",
            },
            caption: {
              fr: "Recherche donneur — résultat pour le numéro donneur 1000001 (compte de démonstration).",
              en: "Donor search — result for donor number 1000001 (demo account).",
            },
          },
          {
            src: "projects/sangconnect/banque-stocks.png",
            alt: {
              fr: "Écran Stocks & mouvements du CNTS (Fann) avec niveaux par groupe sanguin et lots actifs.",
              en: "CNTS (Fann) Stocks & movements screen with levels by blood group and active batches.",
            },
            caption: {
              fr: "Stocks & mouvements — niveaux par groupe sanguin et lots actifs.",
              en: "Stocks & movements — levels by blood group and active batches.",
            },
          },
          {
            src: "projects/sangconnect/banque-alertes-sos.png",
            alt: {
              fr: "Formulaire de nouvelle alerte SOS de la banque et suivi du cycle de vie des alertes.",
              en: "Blood bank new SOS alert form and alert lifecycle tracking.",
            },
            caption: {
              fr: "Alertes SOS banque — création d'une alerte et suivi de son cycle de vie.",
              en: "Blood bank SOS alerts — alert creation and lifecycle tracking.",
            },
          },
          {
            src: "projects/sangconnect/admin-comptes.png",
            alt: {
              fr: "Écran Comptes & accès avec création de compte agent et liste des comptes existants.",
              en: "Accounts & access screen with agent account creation and a list of existing accounts.",
            },
            caption: {
              fr: "Comptes & accès — création de comptes agents et état des comptes existants.",
              en: "Accounts & access — agent account creation and existing account status.",
            },
          },
          {
            src: "projects/sangconnect/admin-donneurs.png",
            alt: {
              fr: "Gestion des donneurs avec filtres, tableau des donneurs de démonstration et actions d'anonymisation.",
              en: "Donor management with filters, a demo donor table and anonymization actions.",
            },
            caption: {
              fr: "Gestion des donneurs — recherche, filtres et anonymisation.",
              en: "Donor management — search, filters and anonymization.",
            },
          },
        ],
      },
      fr: {
        title: "SangConnect",
        tagline: "Une plateforme de collecte de sang née du DIT Hackathon 2026.",
        summary:
          "SangConnect est un concept de plateforme dédié à la collecte de sang. Le projet a été porté par une équipe de quatre lors du DIT Hackathon 2026 et a remporté la première place.",
        context:
          "Projet collectif de hackathon, en équipe de quatre. Le dépôt public documente une implémentation Java (Spring Boot + Vaadin) d'un premier prototype HTML.",
        contribution:
          "Participation à toutes les étapes du projet, en équipe de quatre : idéation, formulation du problème, conception, développement et présentation.",
        approach: [
          "Quatre rôles : public, donneur, banque du sang et administrateur.",
          "Gestion des stocks par groupe sanguin et par banque.",
          "Alertes de don et tableau de bord national.",
        ],
        stack: ["Java", "Spring Boot", "Vaadin Flow", "PostgreSQL", "Flyway", "Spring Security", "Docker Compose", "ZXing", "PDFBox"],
        results: "1re place — DIT Hackathon 2026, Dakar Institute of Technology, août 2026.",
        limitations: [
          "Prototype : envoi de SMS simulé et historique de collecte synthétique.",
          "Aucune métrique d'usage ou de performance n'est publiée.",
          "Aucun déploiement public vérifié.",
        ],
      },
      en: {
        title: "SangConnect",
        tagline: "A blood collection platform concept born at DIT Hackathon 2026.",
        summary:
          "SangConnect is a platform concept focused on blood collection. It was built by a four-person team during the DIT Hackathon 2026 and won first place.",
        context:
          "Collective hackathon project with a four-person team. The public repository documents a Java implementation (Spring Boot + Vaadin) of an earlier HTML prototype.",
        contribution:
          "Contribution across all project stages, within a four-person team: ideation, problem framing, design, development and presentation.",
        approach: [
          "Four roles: public user, donor, blood bank and administrator.",
          "Stock management by blood group and by bank.",
          "Donation alerts and a national dashboard.",
        ],
        stack: ["Java", "Spring Boot", "Vaadin Flow", "PostgreSQL", "Flyway", "Spring Security", "Docker Compose", "ZXing", "PDFBox"],
        results: "1st place — DIT Hackathon 2026, Dakar Institute of Technology, August 2026.",
        limitations: [
          "Prototype: simulated SMS sending and synthetic collection history.",
          "No usage or performance metric is published.",
          "No verified public deployment.",
        ],
      },
    },
    {
      slug: "woyofal-xam-xam",
      type: "project",
      order: 2,
      featured: true,
      status: ["academic", "prototype"],
      year: "2025",
      filters: ["web", "data", "academic"],
      tags: ["Django", "React", "DevOps", "Scrum"],
      links: [{ label: "GitHub", url: "https://github.com/Falilou-MFD/Projet_DevOPS_L3" }],
      media: {
        layout: "landscape",
        note: {
          fr: "Captures d'une exécution locale avec Docker Compose, une base PostgreSQL de démonstration, des comptes synthétiques (demo_particulier, demo_commercial, demo_industriel) et la grille tarifaire historique du dépôt, aujourd'hui obsolète. Les montants, achats et recommandations affichés proviennent de cette base de démonstration ; aucune affiliation avec la SENELEC.",
          en: "Captures from a local Docker Compose run with a demo PostgreSQL database, synthetic accounts (demo_particulier, demo_commercial, demo_industriel) and the repository's historical tariff grid, now outdated. The displayed amounts, purchases and recommendations come from this demo database; not affiliated with SENELEC.",
        },
        items: [
          {
            src: "projects/woyofal-xam-xam/connexion-desktop.png",
            alt: {
              fr: "Page de connexion desktop de Woyofal XAM-XAM avec le nom d'utilisateur synthétique demo_particulier, un mot de passe masqué et le bouton Se connecter.",
              en: "Woyofal XAM-XAM desktop login page with the synthetic demo_particulier username, a masked password and the Se connecter button.",
            },
            caption: {
              fr: "Connexion desktop — formulaire avec un compte synthétique et mot de passe masqué.",
              en: "Desktop login — form with a synthetic account and masked password.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/connexion-mobile.png",
            alt: {
              fr: "Formulaire de connexion Woyofal XAM-XAM sur mobile avec le compte synthétique demo_particulier, un mot de passe masqué, le bouton Se connecter et le lien d'inscription.",
              en: "Woyofal XAM-XAM login form on mobile with the synthetic demo_particulier account, masked password, Se connecter button and registration link.",
            },
            caption: {
              fr: "Connexion mobile — formulaire adapté au petit écran.",
              en: "Mobile login — form adapted to small screens.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/inscription-desktop.png",
            alt: {
              fr: "Formulaire d'inscription client Woyofal avec les valeurs synthétiques demo_utilisateur et demo.utilisateur@example.test, mot de passe masqué et profil Particulier sélectionné.",
              en: "Woyofal customer registration form with synthetic demo_utilisateur and demo.utilisateur@example.test values, masked password and Particulier profile selected.",
            },
            caption: {
              fr: "Inscription desktop — formulaire de démonstration avec pseudo, e-mail de démonstration, mot de passe masqué et choix du profil.",
              en: "Desktop registration — demo form with synthetic username, email, masked password and profile selection.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/inscription-mobile.png",
            alt: {
              fr: "Formulaire d'inscription Woyofal sur mobile avec les champs pseudo, e-mail, mot de passe masqué et le rôle Particulier.",
              en: "Woyofal registration form on mobile with username, email, masked password and Particulier role fields.",
            },
            caption: {
              fr: "Inscription mobile — formulaire complet avec profil Particulier.",
              en: "Mobile registration — complete form with Particulier profile.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/simulation-vide-desktop.png",
            alt: {
              fr: "Écran Simulation de Woyofal XAM-XAM avec le champ Montant en FCFA à recharger, le bouton Simuler l'Achat et la navigation Simulation, Historique et Recommandation.",
              en: "Woyofal XAM-XAM Simulation screen with the FCFA recharge amount field, Simuler l'Achat button and Simulation, Historique and Recommandation navigation.",
            },
            caption: {
              fr: "Simulation — formulaire initial avec montant en FCFA et navigation principale.",
              en: "Simulation — initial FCFA amount form and main navigation.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/simulation-50-000-desktop.png",
            alt: {
              fr: "Résultat de simulation pour 50 000 FCFA avec 354,62 kWh, redevance fixe, taxe communale, TVA à 18 %, achat d'énergie HT et trois tranches tarifaires.",
              en: "Simulation result for 50,000 CFA francs with 354.62 kWh, fixed fee, municipal tax, 18% VAT, energy purchase excl. tax and three tariff brackets.",
            },
            caption: {
              fr: "Simulation 50 000 FCFA (profil Particulier) — 354,62 kWh et décomposition des frais et des trois tranches (T1, T2, T3).",
              en: "50,000 CFA francs simulation (Individual profile) — 354.62 kWh with fee and three-bracket breakdown (T1, T2, T3).",
            },
          },
          {
            src: "projects/woyofal-xam-xam/simulation-17-032-desktop.png",
            alt: {
              fr: "Résultat de simulation pour 17 032 FCFA affichant 150 kWh exactement et une seule tranche T1 (0–150 kWh) à 91 FCFA/kWh HT.",
              en: "Simulation result for 17,032 CFA francs showing exactly 150 kWh and a single T1 bracket (0–150 kWh) at 91 CFA francs/kWh excl. tax.",
            },
            caption: {
              fr: "Simulation 17 032 FCFA — limite haute de la tranche T1 : 150 kWh exactement, une seule tranche.",
              en: "17,032 CFA francs simulation — upper bound of bracket T1: exactly 150 kWh, single bracket.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/simulation-commercial-desktop.png",
            alt: {
              fr: "Résultat de simulation pour 10 000 FCFA avec le profil Commercial : 34,11 kWh, redevance fixe de 1 000 FCFA, taxe communale de 950 FCFA, TVA à 18 % et tarif unique de 200 FCFA/kWh HT.",
              en: "Simulation result for 10,000 CFA francs with the Commercial profile: 34.11 kWh, 1,000 CFA francs fixed fee, 950 CFA francs municipal tax, 18% VAT and a single 200 CFA francs/kWh excl. tax rate.",
            },
            caption: {
              fr: "Simulation 10 000 FCFA (profil Commercial) — 34,11 kWh et tarif unique de 200 FCFA/kWh HT.",
              en: "10,000 CFA francs simulation (Commercial profile) — 34.11 kWh and single 200 CFA francs/kWh excl. tax rate.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/simulation-industriel-desktop.png",
            alt: {
              fr: "Résultat de simulation pour 30 000 FCFA avec le profil Industriel : 138,02 kWh, redevance fixe de 2 000 FCFA, taxe communale de 1 500 FCFA, TVA à 20 % et tarif unique de 160 FCFA/kWh HT.",
              en: "Simulation result for 30,000 CFA francs with the Industrial profile: 138.02 kWh, 2,000 CFA francs fixed fee, 1,500 CFA francs municipal tax, 20% VAT and a single 160 CFA francs/kWh excl. tax rate.",
            },
            caption: {
              fr: "Simulation 30 000 FCFA (profil Industriel) — 138,02 kWh et tarif unique de 160 FCFA/kWh HT.",
              en: "30,000 CFA francs simulation (Industrial profile) — 138.02 kWh and single 160 CFA francs/kWh excl. tax rate.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/simulation-erreur-minimum-desktop.png",
            alt: {
              fr: "Formulaire de simulation avec 100 FCFA et le message d'erreur indiquant que le montant est insuffisant pour couvrir les frais fixes.",
              en: "Simulation form with 100 CFA francs and the error message stating that the amount is insufficient to cover the fixed fees.",
            },
            caption: {
              fr: "Validation — montant de 100 FCFA insuffisant pour couvrir les frais fixes.",
              en: "Validation — 100 CFA francs insufficient to cover the fixed fees.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/historique-desktop.png",
            alt: {
              fr: "Historique des 3 achats du compte synthétique Particulier avec un montant total de 72 032,00 FCFA et 542,57 kWh achetés, puis trois achats détaillés.",
              en: "Purchase history for the synthetic Individual account with a 72,032.00 CFA francs total and 542.57 kWh purchased, followed by three purchase details.",
            },
            caption: {
              fr: "Historique desktop — trois achats de démonstration (5 000, 17 032 et 50 000 FCFA), total 72 032 FCFA et 542,57 kWh.",
              en: "Desktop history — three demo purchases (5,000, 17,032 and 50,000 CFA francs), 72,032 CFA francs and 542.57 kWh total.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/recommandation-particulier-desktop.png",
            alt: {
              fr: "Recommandation d'achat pour le profil Particulier : 5 000 FCFA conseillés, environ 4 jours d'autonomie et message indiquant une durée estimée de 3,8 jours.",
              en: "Purchase recommendation for the Individual profile: 5,000 CFA francs suggested, about 4 days of autonomy and a message stating an estimated 3.8 days.",
            },
            caption: {
              fr: "Recommandation Particulier — règle conditionnelle : 5 000 FCFA conseillés, environ 4 jours.",
              en: "Individual recommendation — rule-based output: 5,000 CFA francs suggested, about 4 days.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/recommandation-commercial-desktop.png",
            alt: {
              fr: "Recommandation d'achat pour le profil Commercial : 3 000 FCFA conseillés, environ 1 jour d'autonomie et message indiquant une durée estimée de 0,6 jour.",
              en: "Purchase recommendation for the Commercial profile: 3,000 CFA francs suggested, about 1 day of autonomy and a message stating an estimated 0.6 day.",
            },
            caption: {
              fr: "Recommandation Commercial — règle conditionnelle : 3 000 FCFA conseillés, environ 1 jour.",
              en: "Commercial recommendation — rule-based output: 3,000 CFA francs suggested, about 1 day.",
            },
          },
          {
            src: "projects/woyofal-xam-xam/recommandation-industriel-desktop.png",
            alt: {
              fr: "Recommandation d'achat pour le profil Industriel : 25 000 FCFA conseillés, environ 3 jours d'autonomie et message indiquant une durée estimée de 2,8 jours.",
              en: "Purchase recommendation for the Industrial profile: 25,000 CFA francs suggested, about 3 days of autonomy and a message stating an estimated 2.8 days.",
            },
            caption: {
              fr: "Recommandation Industriel — règle conditionnelle : 25 000 FCFA conseillés, environ 3 jours.",
              en: "Industrial recommendation — rule-based output: 25,000 CFA francs suggested, about 3 days.",
            },
          },
        ],
      },
      fr: {
        title: "Woyofal Xam Xam",
        tagline: "Un prototype de simulation de recharge électrique prépayée.",
        summary:
          "À partir d'un montant en FCFA, l'application estime les kWh obtenus en appliquant frais fixes, taxe communale, TVA et tranches tarifaires progressives. Projet académique réalisé en équipe de cinq à six personnes.",
        context:
          "Projet académique de niveau L3 orienté DevOps. Dépôt public avec backend Django, interface React et manifestes Kubernetes.",
        contribution:
          "Modélisation tarifaire et gestion de projet ; Scrum Master de l'équipe de cinq à six personnes.",
        approach: [
          "Modélisation des tarifs : redevance fixe, taxe communale, TVA et tranches progressives.",
          "Service de simulation : déduction des frais, conversion en kWh et historique d'achat.",
          "Interface React : authentification, simulation, historique et recommandation.",
          "Industrialisation : Docker, Docker Compose, Kubernetes, Nginx et Gunicorn.",
          "Les grilles tarifaires proviennent d'une communication SENELEC ; elles sont aujourd'hui obsolètes après une mise à jour.",
          "Le module de recommandation repose sur des règles conditionnelles, pas sur un modèle entraîné.",
        ],
        stack: ["Django", "Django REST Framework", "SimpleJWT", "PostgreSQL", "React", "Material UI", "Axios", "React Router", "Recharts", "Docker", "Kubernetes", "Nginx", "Gunicorn"],
        results: null,
        limitations: [
          "Prototype pédagogique : les grilles tarifaires ne reflètent plus les barèmes actuels.",
          "Le module de recommandation est déterministe, pas un modèle de machine learning.",
          "Aucune démonstration en ligne.",
        ],
      },
      en: {
        title: "Woyofal Xam Xam",
        tagline: "A prepaid electricity recharge simulation prototype.",
        summary:
          "Given an amount in CFA francs, the app estimates the resulting kWh by applying fixed fees, municipal tax, VAT and progressive tariff brackets. Academic project built by a team of five to six people.",
        context:
          "Final-year DevOps project. Public repository with a Django backend, React interface and Kubernetes manifests.",
        contribution:
          "Tariff modeling and project management; Scrum Master for the five-to-six-person team.",
        approach: [
          "Tariff model: fixed fee, municipal tax, VAT and progressive brackets.",
          "Simulation service: fee deduction, kWh conversion and purchase history.",
          "React interface: authentication, simulation, history and recommendation.",
          "Deployment setup: Docker, Docker Compose, Kubernetes, Nginx and Gunicorn.",
          "Tariff grids came from a SENELEC communication; they are now outdated after a tariff update.",
          "The recommendation module uses conditional rules, not a trained model.",
        ],
        stack: ["Django", "Django REST Framework", "SimpleJWT", "PostgreSQL", "React", "Material UI", "Axios", "React Router", "Recharts", "Docker", "Kubernetes", "Nginx", "Gunicorn"],
        results: null,
        limitations: [
          "Educational prototype: tariff grids no longer reflect current schedules.",
          "The recommendation module is deterministic, not a machine learning model.",
          "No live demonstration.",
        ],
      },
      notice: {
        fr: "Projet pédagogique indépendant, non affilié à la SENELEC ni au ministère. Les marques citées appartiennent à leurs propriétaires respectifs.",
        en: "Independent educational project, not affiliated with SENELEC or the ministry. Trademarks belong to their respective owners.",
      },
    },
    {
      slug: "data-lab",
      type: "project",
      order: 3,
      featured: true,
      status: ["prototype", "academic"],
      year: "2025–2026",
      filters: ["data", "ai"],
      tags: ["Python", "ML", "scikit-learn", "XGBoost", "Gradio", "Colab"],
      links: [
        { label: "GitHub", url: "https://github.com/Falilou-MFD" },
        { label: "Hugging Face", url: "https://huggingface.co/Falilou-MFD" },
      ],
      fr: {
        title: "Data Lab",
        tagline: "Expérimentations en analyse de données et machine learning.",
        summary:
          "Data Lab rassemble huit workflows Python en classification, régression, clustering et réduction de dimension, présentés sur des cartes distinctes même lorsque deux workflows partagent le même dépôt source, avec dépôts GitHub, notebooks Google Colab d'adaptation et espaces de démonstration Hugging Face lorsqu'ils existent.",
        context: [
          "Travaux personnels et guidés menés entre 2025 et 2026. Les jeux de données proviennent de l'enseignant, de Kaggle ou sont fournis avec les notebooks ; aucun fichier de licence n'est présent dans les six dépôts GitHub inspectés.",
          "Les dépôts sources ont été inspectés en lecture seule ; les notebooks Colab sont hébergés dans le dépôt portfolio et clonent chaque dépôt source sans le modifier.",
        ],
        contribution:
          "Expérimentations réalisées individuellement ; certains travaux étaient guidés. Les notebooks Colab du portfolio adaptent les notebooks sources et reproduisent leurs workflows principaux sans modifier les dépôts d'origine.",
        approach: [
          "Classification : état neuf/occasion de véhicules, état de téléphones et données tabulaires de diabète.",
          "Régression : indice de performance d'étudiants et prix de vente automobile.",
          "Clustering et réduction de dimension : publications Facebook Live, graines de blé et raisins secs.",
          "Préparation des données, encodage, normalisation, entraînement, évaluation et sérialisation joblib ; notebooks Google Colab fournis pour chaque workflow.",
        ],
        stack: ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "joblib", "Gradio", "Plotly", "Matplotlib", "Google Colab", "Hugging Face"],
        results: [
          "Résultats de validation publiés dans les notebooks sources et repris dans les cartes ci-dessous ; ils ne constituent pas une validation externe.",
          "Démo publique Hugging Face ClusterApp vérifiée en ligne : silhouette 0,7141 pour K=6.",
        ],
        limitations: [
          "Résultats de validation uniquement, sans jeu de test indépendant ; certains notebooks ajustent encodage ou normalisation avant la séparation entraînement/validation (fuite potentielle) et les scores élevés doivent être lus avec prudence.",
          "Les six dépôts GitHub inspectés ne comportent pas de fichier de licence ; trois espaces Hugging Face déclarent Apache-2.0 (Student Performance, Etat Voiture, Selling Price Prediction), ClusterApp n'en déclare pas, et les licences des jeux de données ne sont pas documentées.",
          "Lors de la vérification en ligne, ClusterApp fonctionnait ; Student_Performance et Etat-voiture ont renvoyé une erreur à la soumission et selling-price-prediction était endormi (quota CPU gratuit). Les espaces n'ont pas été modifiés ; les notebooks Colab permettent de reproduire les workflows.",
          "Aucun nouveau Space Hugging Face n'a été publié : les notebooks Colab sont fournis pour les workflows sans démonstration fonctionnelle.",
          "Les expérimentations sont académiques et pédagogiques ; les travaux sur données de santé ne constituent pas un dispositif médical.",
          "Les démonstrations Hugging Face utilisent l'offre gratuite : mise en veille et démarrage à froid ; les résultats peuvent varier légèrement selon les versions des bibliothèques et les graines aléatoires.",
        ],
      },
      en: {
        title: "Data Lab",
        tagline: "Data analysis and machine learning experiments.",
        summary:
          "Data Lab brings together eight Python workflows in classification, regression, clustering and dimensionality reduction, presented on separate cards even when two workflows share the same source repository, with GitHub repositories, adapted Google Colab notebooks and Hugging Face demo Spaces where available.",
        context: [
          "Personal and guided work from 2025 to 2026. Datasets came from the instructor, Kaggle or are bundled with the notebooks; none of the six inspected GitHub repositories contains a license file.",
          "The source repositories were inspected read-only; the Colab notebooks are hosted in the portfolio repository and clone each source repository without modifying it.",
        ],
        contribution:
          "Experiments carried out individually; some work was guided. The portfolio Colab notebooks adapt the source notebooks and reproduce their main workflows without changing the original repositories.",
        approach: [
          "Classification: vehicle condition, phone condition and tabular diabetes data.",
          "Regression: student performance index and used car selling price.",
          "Clustering and dimensionality reduction: Facebook Live posts, wheat seeds and raisins.",
          "Data preparation, encoding, scaling, training, evaluation and joblib serialization; Google Colab notebooks provided for every workflow.",
        ],
        stack: ["Python", "pandas", "NumPy", "scikit-learn", "XGBoost", "joblib", "Gradio", "Plotly", "Matplotlib", "Google Colab", "Hugging Face"],
        results: [
          "Validation results published in the source notebooks and summarized in the cards below; they are not an external validation.",
          "Public Hugging Face ClusterApp demo verified online: silhouette 0.7141 for K=6.",
        ],
        limitations: [
          "Validation results only, without an independent test set; some notebooks fit encoding or scaling before the train/validation split (potential leakage), so high scores must be read cautiously.",
          "The six inspected GitHub repositories contain no license file; three Hugging Face Spaces declare Apache-2.0 (Student Performance, Etat Voiture, Selling Price Prediction), ClusterApp declares none, and dataset licenses are not documented.",
          "During the online check, ClusterApp worked; Student_Performance and Etat-voiture returned an error on submit and selling-price-prediction was sleeping (free CPU quota). The Spaces were not modified; the Colab notebooks can reproduce the workflows.",
          "No new Hugging Face Space was published: Colab notebooks are provided for workflows without a working demo.",
          "The experiments are academic and educational; health-related work is not a medical device.",
          "Hugging Face demos use the free tier: sleep mode and cold starts; results may vary slightly with library versions and random seeds.",
        ],
      },
      labs: [
        {
          key: "facebook-live-sellers",
          title: "Facebook Live Sellers — clustering",
          task: {
            fr: "Segmenter 7 050 publications Facebook Live (4 types de contenu) à partir des réactions, commentaires, partages et autres compteurs d'engagement.",
            en: "Segment 7,050 Facebook Live posts (4 content types) from reactions, comments, shares and other engagement counts.",
          },
          method: {
            fr: "Encodage du type de publication, standardisation, ACP à 2 composantes (53,81 % de variance) et KMeans (k=7) avec score de silhouette.",
            en: "Post type encoding, scaling, 2-component PCA (53.81% variance) and KMeans (k=7) with silhouette score.",
          },
          result: {
            fr: "Notebook source : silhouette 0,55 pour k=7 (0,58 dans la variante commentée) ; démo publique ClusterApp vérifiée : silhouette 0,7141 pour K=6.",
            en: "Source notebook: silhouette 0.55 for k=7 (0.58 in the commented variant); verified public ClusterApp demo: silhouette 0.7141 for K=6.",
          },
          links: [
            {
              label: { fr: "Dépôt GitHub — facebook_live_sellers", en: "GitHub repository — facebook_live_sellers" },
              url: "https://github.com/Falilou-MFD/facebook_live_sellers",
            },
            {
              label: { fr: "Notebook Google Colab", en: "Google Colab notebook" },
              url: "https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/facebook-live-sellers.ipynb",
            },
            {
              label: { fr: "Démo Hugging Face — ClusterApp", en: "Hugging Face demo — ClusterApp" },
              url: "https://huggingface.co/spaces/Falilou-MFD/ClusterApp",
              note: { fr: "Démo publique fonctionnelle lors de la vérification", en: "Public demo working during verification" },
            },
          ],
        },
        {
          key: "ml-diabetes",
          title: "ML_diabetes — classification",
          task: {
            fr: "Classer 520 observations tabulaires de symptômes (16 variables) en deux classes.",
            en: "Classify 520 tabular symptom observations (16 features) into two classes.",
          },
          method: {
            fr: "Encodage, standardisation, séparation 80/10/10 et comparaison KNN, régression logistique et SVM RBF.",
            en: "Encoding, scaling, 80/10/10 split and comparison of KNN, logistic regression and RBF SVM.",
          },
          result: {
            fr: "Validation (52 exemples) : KNN 0,8846 ; régression logistique 0,9231 ; SVM RBF 1,0000 (accuracy et F1 micro).",
            en: "Validation (52 examples): KNN 0.8846; logistic regression 0.9231; RBF SVM 1.0000 (accuracy and micro F1).",
          },
          note: {
            fr: "Pas de Space public ; notebook Colab fourni. Scores élevés à lire avec prudence (petit jeu de validation, normalisation ajustée avant séparation).",
            en: "No public Space; Colab notebook provided. High scores must be read cautiously (small validation set, scaling fitted before splitting).",
          },
          links: [
            {
              label: { fr: "Dépôt GitHub — ML_diabetes", en: "GitHub repository — ML_diabetes" },
              url: "https://github.com/Falilou-MFD/ML_diabetes",
            },
            {
              label: { fr: "Notebook Google Colab", en: "Google Colab notebook" },
              url: "https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/ml-diabetes.ipynb",
            },
          ],
        },
        {
          key: "clustering-wheat-seeds",
          title: "Clustering_Wheat_seeds — KMeans",
          task: {
            fr: "Regrouper 199 graines de blé décrites par 7 variables morphologiques.",
            en: "Group 199 wheat seeds described by 7 morphological features.",
          },
          method: {
            fr: "ACP à 2 composantes (99,3 % de variance), courbe d'inertie et KMeans pour k=3, 6 et 8 ; score de silhouette.",
            en: "2-component PCA (99.3% variance), inertia curve and KMeans for k=3, 6 and 8; silhouette score.",
          },
          result: {
            fr: "Notebook source : silhouette 0,47 pour k=3 et 0,38 pour k=6 ; exécution de référence avec graine 42 : 0,48 et 0,39.",
            en: "Source notebook: silhouette 0.47 for k=3 and 0.38 for k=6; reference run with seed 42: 0.48 and 0.39.",
          },
          note: {
            fr: "Pas de Space public ; le dépôt contient un script Gradio générique (Gradipp.txt) non déployé.",
            en: "No public Space; the repository contains a generic Gradio script (Gradipp.txt) that is not deployed.",
          },
          links: [
            {
              label: { fr: "Dépôt GitHub — Clustering_Wheat_seeds", en: "GitHub repository — Clustering_Wheat_seeds" },
              url: "https://github.com/Falilou-MFD/Clustering_Wheat_seeds",
            },
            {
              label: { fr: "Notebook Google Colab", en: "Google Colab notebook" },
              url: "https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/clustering-wheat-seeds.ipynb",
            },
          ],
        },
        {
          key: "pca-raisin",
          title: "PCA_raisin — réduction de dimension",
          task: {
            fr: "Réduire 900 échantillons de raisins secs (7 variables morphologiques, variétés Kecimen et Besni).",
            en: "Reduce 900 raisin samples (7 morphological features, Kecimen and Besni varieties).",
          },
          method: {
            fr: "Normalisation L2 par ligne, ACP à 2 composantes et projection des variétés ; le notebook source compare aussi une implémentation manuelle et scikit-learn.",
            en: "Row-wise L2 normalization, 2-component PCA and variety projection; the source notebook also compares a manual implementation with scikit-learn.",
          },
          result: {
            fr: "Deux composantes : 99,88 % de la variance expliquée (PC1 96,40 %, PC2 3,48 %).",
            en: "Two components: 99.88% explained variance (PC1 96.40%, PC2 3.48%).",
          },
          note: {
            fr: "Pas de Space public ; notebook Colab fourni. Source indiquée dans le notebook : archive UCI (dataset 850) ; licence non documentée dans le dépôt.",
            en: "No public Space; Colab notebook provided. Source cited in the notebook: UCI archive (dataset 850); license not documented in the repository.",
          },
          links: [
            {
              label: { fr: "Dépôt GitHub — PCA_raisin", en: "GitHub repository — PCA_raisin" },
              url: "https://github.com/Falilou-MFD/PCA_raisin",
            },
            {
              label: { fr: "Notebook Google Colab", en: "Google Colab notebook" },
              url: "https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/pca-raisin.ipynb",
            },
          ],
        },
        {
          key: "students-performance",
          title: "Students-Performance — indice de performance",
          task: {
            fr: "Prédire l'indice de performance de 10 000 étudiants à partir de 5 variables explicatives (heures d'étude, scores antérieurs, activités extrascolaires, sommeil, sujets d'entraînement).",
            en: "Predict the performance index of 10,000 students from 5 explanatory features (hours studied, previous scores, extracurricular activities, sleep hours, practice papers).",
          },
          method: {
            fr: "Encodage de l'activité extrascolaire, normalisation, séparation 80/10/10 et comparaison de régressions linéaire, Ridge, Lasso, forêt aléatoire et XGBoost.",
            en: "Extracurricular activity encoding, scaling, 80/10/10 split and comparison of linear, Ridge, Lasso, random forest and XGBoost regressions.",
          },
          result: {
            fr: "Validation : R² 0,9892 pour les régressions linéaire/Ridge/Lasso et 0,9879 pour la forêt aléatoire et XGBoost (notebook source).",
            en: "Validation: R² 0.9892 for linear/Ridge/Lasso regressions and 0.9879 for random forest and XGBoost (source notebook).",
          },
          note: {
            fr: "Espace Hugging Face Student_Performance : erreur à la prédiction lors de la vérification ; le notebook Colab reproduit le workflow. Normalisation ajustée avant séparation dans le notebook source.",
            en: "Hugging Face Space Student_Performance: prediction error during verification; the Colab notebook reproduces the workflow. Scaling fitted before splitting in the source notebook.",
          },
          links: [
            {
              label: { fr: "Dépôt GitHub — Students-Performance", en: "GitHub repository — Students-Performance" },
              url: "https://github.com/Falilou-MFD/Students-Performance",
            },
            {
              label: { fr: "Notebook Google Colab", en: "Google Colab notebook" },
              url: "https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/students-performance.ipynb",
            },
            {
              label: { fr: "Espace Hugging Face — Student_Performance", en: "Hugging Face Space — Student_Performance" },
              url: "https://huggingface.co/spaces/Falilou-MFD/Student_Performance",
              note: { fr: "Erreur à la prédiction lors de la vérification", en: "Prediction error during verification" },
            },
          ],
        },
        {
          key: "car-price-prediction",
          title: "Students-Performance — prix de vente automobile",
          task: {
            fr: "Prédire le prix de vente de 5 861 véhicules à partir de 6 variables explicatives (kilométrage, prix actuel, carburant, vendeur, transmission, âge).",
            en: "Predict the selling price of 5,861 vehicles from 6 explanatory features (kilometres driven, present price, fuel type, seller type, transmission, age).",
          },
          method: {
            fr: "Remplacement des valeurs extrêmes par la médiane, encodage, normalisation et comparaison de régressions linéaire, Ridge, Lasso et forêt aléatoire.",
            en: "Median replacement of outliers, encoding, scaling and comparison of linear, Ridge, Lasso and random forest regressions.",
          },
          result: {
            fr: "Validation : R² 0,7967 pour la forêt aléatoire dans le notebook source (0,7893 avec graine 42 dans le notebook Colab) et 0,5796 pour les régressions linéaire/Ridge/Lasso.",
            en: "Validation: R² 0.7967 for random forest in the source notebook (0.7893 with seed 42 in the Colab notebook) and 0.5796 for linear/Ridge/Lasso regressions.",
          },
          note: {
            fr: "Espace Hugging Face selling-price-prediction : endormi (quota CPU gratuit) lors de la vérification ; le notebook Colab reproduit le workflow. Prétraitement ajusté avant séparation dans le notebook source.",
            en: "Hugging Face Space selling-price-prediction: sleeping (free CPU quota) during verification; the Colab notebook reproduces the workflow. Preprocessing fitted before splitting in the source notebook.",
          },
          links: [
            {
              label: { fr: "Dépôt GitHub — Students-Performance", en: "GitHub repository — Students-Performance" },
              url: "https://github.com/Falilou-MFD/Students-Performance",
            },
            {
              label: { fr: "Notebook Google Colab", en: "Google Colab notebook" },
              url: "https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/car-price-prediction.ipynb",
            },
            {
              label: { fr: "Espace Hugging Face — selling-price-prediction", en: "Hugging Face Space — selling-price-prediction" },
              url: "https://huggingface.co/spaces/Falilou-MFD/selling-price-prediction",
              note: { fr: "Espace endormi (quota CPU gratuit) lors de la vérification", en: "Sleeping Space (free CPU quota) during verification" },
            },
          ],
        },
        {
          key: "car-condition-classification",
          title: "ML_car_telephone — état des véhicules",
          task: {
            fr: "Classer 5 507 véhicules (5 341 après filtrage IQR k=3) en Occasion ou Venant à partir de 5 variables (marque, année, boîte de vitesses, prix, quartier).",
            en: "Classify 5,507 vehicles (5,341 after IQR k=3 filtering) as Occasion or Venant from 5 features (brand, year, gearbox, price, neighbourhood).",
          },
          method: {
            fr: "Extraction du quartier depuis l'adresse, filtrage IQR k=3, encodage, normalisation et comparaison KNN, régression logistique, SVM RBF, forêt aléatoire et XGBoost.",
            en: "Neighbourhood extraction from address, IQR k=3 filtering, encoding, scaling and comparison of KNN, logistic regression, RBF SVM, random forest and XGBoost.",
          },
          result: {
            fr: "Validation : XGBoost accuracy 0,863–0,865 et F1 classe Venant 0,873–0,874 selon l'exécution (notebook source et notebook Colab).",
            en: "Validation: XGBoost accuracy 0.863–0.865 and Venant-class F1 0.873–0.874 depending on the run (source notebook and Colab notebook).",
          },
          note: {
            fr: "Espace Hugging Face Etat-voiture : erreur à la prédiction lors de la vérification ; le notebook Colab reproduit le workflow.",
            en: "Hugging Face Space Etat-voiture: prediction error during verification; the Colab notebook reproduces the workflow.",
          },
          links: [
            {
              label: { fr: "Dépôt GitHub — ML_car_telephone", en: "GitHub repository — ML_car_telephone" },
              url: "https://github.com/Falilou-MFD/ML_car_telephone",
            },
            {
              label: { fr: "Notebook Google Colab", en: "Google Colab notebook" },
              url: "https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/car-condition-classification.ipynb",
            },
            {
              label: { fr: "Espace Hugging Face — Etat-voiture", en: "Hugging Face Space — Etat-voiture" },
              url: "https://huggingface.co/spaces/Falilou-MFD/Etat-voiture",
              note: { fr: "Erreur à la prédiction lors de la vérification", en: "Prediction error during verification" },
            },
          ],
        },
        {
          key: "phone-condition-classification",
          title: "ML_car_telephone — état des téléphones",
          task: {
            fr: "Classer 3 253 téléphones (2 176 après filtrage IQR k=3) en quatre catégories (Occasion, Neuf, Reconditionné, Venant) à partir de 6 variables (prix, adresse, marque, dimension d'écran, RAM, stockage).",
            en: "Classify 3,253 phones (2,176 after IQR k=3 filtering) into four categories (Occasion, Neuf, Reconditionné, Venant) from 6 features (price, address, brand, screen size, RAM, storage).",
          },
          method: {
            fr: "Encodage des variables catégorielles, filtrage IQR k=3, normalisation et comparaison KNN, régression logistique et SVM RBF.",
            en: "Categorical encoding, IQR k=3 filtering, scaling and comparison of KNN, logistic regression and RBF SVM.",
          },
          result: {
            fr: "Validation (218 exemples) : SVM RBF accuracy/F1 micro 0,8349 ; KNN 0,8303 ; régression logistique 0,7110 (notebook source).",
            en: "Validation (218 examples): RBF SVM accuracy/micro F1 0.8349; KNN 0.8303; logistic regression 0.7110 (source notebook).",
          },
          note: {
            fr: "Aucun Space Hugging Face public pour ce workflow ; notebook Colab fourni. Le notebook source signale 1 056 doublons sans les supprimer.",
            en: "No public Hugging Face Space for this workflow; Colab notebook provided. The source notebook reports 1,056 duplicate rows without removing them.",
          },
          links: [
            {
              label: { fr: "Dépôt GitHub — ML_car_telephone", en: "GitHub repository — ML_car_telephone" },
              url: "https://github.com/Falilou-MFD/ML_car_telephone",
            },
            {
              label: { fr: "Notebook Google Colab", en: "Google Colab notebook" },
              url: "https://colab.research.google.com/github/Falilou-MFD/portfolio/blob/staging/notebooks/data-lab/phone-condition-classification.ipynb",
            },
          ],
        },
      ],
      media: {
        layout: "landscape",
        note: {
          fr: "Captures issues de la démo publique Hugging Face ClusterApp (vérifiée en ligne) et des sorties graphiques des notebooks sources (ACP, matrices de confusion, importance des variables). Les dépôts et espaces Hugging Face n'ont pas été modifiés.",
          en: "Captures from the public Hugging Face ClusterApp demo (verified online) and graphical outputs from the source notebooks (PCA, confusion matrices, feature importance). The repositories and Hugging Face Spaces were not modified.",
        },
        items: [
          {
            src: "projects/data-lab/data-lab-clusterapp.png",
            alt: {
              fr: "Interface de la démo publique ClusterApp sur Hugging Face avec le graphique PCA coloré par clusters pour K=6 et le score de silhouette 0,7141.",
              en: "Public ClusterApp demo interface on Hugging Face showing the PCA plot colored by clusters for K=6 and silhouette score 0.7141.",
            },
            caption: {
              fr: "Démo publique Hugging Face ClusterApp — KMeans avec K=6 et silhouette 0,7141 (capture de la démo en ligne).",
              en: "Public Hugging Face ClusterApp demo — KMeans with K=6 and silhouette 0.7141 (capture from the online demo).",
            },
          },
          {
            src: "projects/data-lab/data-lab-facebook-pca-kmeans.png",
            alt: {
              fr: "Nuage de points des deux composantes principales des publications Facebook Live, coloré par les clusters KMeans k=7 du notebook source.",
              en: "Scatter plot of the two principal components of Facebook Live posts, colored by the source notebook's KMeans k=7 clusters.",
            },
            caption: {
              fr: "Facebook Live Sellers — projection ACP 2D et clusters KMeans k=7 (sortie du notebook source).",
              en: "Facebook Live Sellers — 2D PCA projection and KMeans k=7 clusters (source notebook output).",
            },
          },
          {
            src: "projects/data-lab/data-lab-wheat-elbow.png",
            alt: {
              fr: "Courbe d'inertie en fonction du nombre de clusters de 2 à 10 pour les graines de blé, issue du notebook source.",
              en: "Inertia curve versus number of clusters from 2 to 10 for wheat seeds, from the source notebook.",
            },
            caption: {
              fr: "Graines de blé — courbe d'inertie pour k=2 à 10 (sortie du notebook source).",
              en: "Wheat seeds — inertia curve for k=2 to 10 (source notebook output).",
            },
          },
          {
            src: "projects/data-lab/data-lab-wheat-pca-kmeans.png",
            alt: {
              fr: "Projection PCA 2D des graines de blé colorée par les trois clusters KMeans, issue du notebook source.",
              en: "2D PCA projection of wheat seeds colored by the three KMeans clusters, from the source notebook.",
            },
            caption: {
              fr: "Graines de blé — clusters KMeans k=3 sur l'espace PCA 2D (sortie du notebook source).",
              en: "Wheat seeds — KMeans k=3 clusters on the 2D PCA space (source notebook output).",
            },
          },
          {
            src: "projects/data-lab/data-lab-diabetes-confusion.png",
            alt: {
              fr: "Matrice de confusion du SVM RBF sur le jeu de validation du diabète, avec les classes Négatif et Positif.",
              en: "RBF SVM confusion matrix on the diabetes validation set, with Negative and Positive classes.",
            },
            caption: {
              fr: "ML_diabetes — matrice de confusion du SVM RBF sur la validation (sortie du notebook source).",
              en: "ML_diabetes — RBF SVM confusion matrix on validation (source notebook output).",
            },
          },
          {
            src: "projects/data-lab/data-lab-raisin-pca.png",
            alt: {
              fr: "Projection des deux premières composantes principales des raisins secs, colorée par les variétés Kecimen et Besni.",
              en: "Projection of the first two principal components of raisins, colored by the Kecimen and Besni varieties.",
            },
            caption: {
              fr: "PCA_raisin — projection des variétés Kecimen et Besni sur les deux premières composantes (sortie du notebook source).",
              en: "PCA_raisin — projection of Kecimen and Besni varieties on the first two components (source notebook output).",
            },
          },
          {
            src: "projects/data-lab/data-lab-students-importance.png",
            alt: {
              fr: "Graphique en barres de l'importance des variables de la forêt aléatoire pour l'indice de performance étudiante.",
              en: "Bar chart of random forest feature importances for the student performance index.",
            },
            caption: {
              fr: "Students-Performance — importance des variables de la forêt aléatoire pour l'indice de performance (sortie du notebook source).",
              en: "Students-Performance — random forest feature importance for the performance index (source notebook output).",
            },
          },
          {
            src: "projects/data-lab/data-lab-car-price-importance.png",
            alt: {
              fr: "Graphique en barres de l'importance des variables de la forêt aléatoire pour le prix de vente automobile.",
              en: "Bar chart of random forest feature importances for the car selling price.",
            },
            caption: {
              fr: "Prix automobile — importance des variables de la forêt aléatoire (sortie du notebook source).",
              en: "Car price — random forest feature importance (source notebook output).",
            },
          },
          {
            src: "projects/data-lab/data-lab-car-condition-confusion.png",
            alt: {
              fr: "Matrice de confusion XGBoost pour la classification Occasion/Venant des véhicules.",
              en: "XGBoost confusion matrix for the Occasion/Venant vehicle classification.",
            },
            caption: {
              fr: "ML_car_telephone — matrice de confusion XGBoost pour l'état neuf/occasion des véhicules (sortie du notebook source).",
              en: "ML_car_telephone — XGBoost confusion matrix for vehicle new/used condition (source notebook output).",
            },
          },
          {
            src: "projects/data-lab/data-lab-phone-condition-confusion.png",
            alt: {
              fr: "Matrice de confusion SVM pour les quatre catégories d'état des téléphones : Occasion, Neuf, Reconditionné et Venant.",
              en: "SVM confusion matrix for the four phone condition categories: Occasion, Neuf, Reconditionné and Venant.",
            },
            caption: {
              fr: "ML_car_telephone — matrice de confusion SVM pour l'état des téléphones (Occasion, Neuf, Reconditionné, Venant ; sortie du notebook source).",
              en: "ML_car_telephone — SVM confusion matrix for phone condition (Occasion, Neuf, Reconditionné, Venant; source notebook output).",
            },
          },
        ],
      },
    },
    {
      slug: "covid-19-dashboard",
      type: "project",
      order: 4,
      featured: false,
      status: ["academic", "completed"],
      year: null,
      filters: ["health", "data", "academic"],
      tags: ["R", "Shiny", "Santé", "Licence 1"],
      links: [
        { label: "GitHub", url: "https://github.com/Falilou-MFD/Covid_dashboard" },
        {
          label: { fr: "Démo Shiny", en: "Shiny demo" },
          url: "https://faliloumfd.shinyapps.io/covid-dashboard/",
        },
      ],
      media: {
        layout: "landscape",
        note: {
          fr: "Captures de la démo Shiny publique sur shinyapps.io — données historiques du jeu de données du projet (type Our World in Data, arrêtées au 12/06/2022).",
          en: "Captures from the public Shiny demo on shinyapps.io — historical data from the project dataset (Our World in Data type, ending 12/06/2022).",
        },
        items: [
          {
            src: "projects/covid-19-dashboard/vue-ensemble.png",
            alt: {
              fr: "Vue d'ensemble du tableau de bord COVID-19 avec quatre indicateurs clés et la courbe des nouveaux cas au Sénégal.",
              en: "COVID-19 dashboard overview with four key indicators and the new cases curve for Senegal.",
            },
            caption: {
              fr: "Vue d'ensemble — indicateurs clés et évolution des nouveaux cas au Sénégal.",
              en: "Overview — key indicators and new cases trend for Senegal.",
            },
          },
          {
            src: "projects/covid-19-dashboard/vue-ensemble-lissage.png",
            alt: {
              fr: "Courbe des nouveaux cas au Sénégal lissée sur 7 jours (moyenne mobile) dans la vue d'ensemble.",
              en: "Senegal new cases curve smoothed over 7 days (moving average) in the overview.",
            },
            caption: {
              fr: "Vue d'ensemble — lissage sur 7 jours activé.",
              en: "Overview — 7-day smoothing enabled.",
            },
          },
          {
            src: "projects/covid-19-dashboard/vue-ensemble-analyses.png",
            alt: {
              fr: "Graphiques complémentaires du tableau de bord : nuage cas totaux/nouveaux cas, boîtes à moustaches par continent et facettes des nouveaux cas et décès.",
              en: "Additional dashboard charts: total vs new cases scatter, box plots by continent and new cases/deaths facets.",
            },
            caption: {
              fr: "Vue d'ensemble — nuage de points, répartition par continent et facettes des nouveaux cas et décès.",
              en: "Overview — scatter plot, distribution by continent and new cases/deaths facets.",
            },
          },
          {
            src: "projects/covid-19-dashboard/vue-ensemble-afrique-deces.png",
            alt: {
              fr: "Vue d'ensemble filtrée sur le continent Afrique avec la variable Nouveaux décès lissée pour le Sénégal.",
              en: "Overview filtered to Africa with the smoothed New deaths variable for Senegal.",
            },
            caption: {
              fr: "Filtres — continent Afrique, variable Nouveaux décès et lissage sur 7 jours.",
              en: "Filters — Africa continent, New deaths variable and 7-day smoothing.",
            },
          },
          {
            src: "projects/covid-19-dashboard/vue-ensemble-deces-totaux.png",
            alt: {
              fr: "Vue d'ensemble avec la variable Décès totaux sélectionnée pour le Sénégal.",
              en: "Overview with the Total deaths variable selected for Senegal.",
            },
            caption: {
              fr: "Vue d'ensemble — variable Décès totaux sélectionnée.",
              en: "Overview — Total deaths variable selected.",
            },
          },
          {
            src: "projects/covid-19-dashboard/tableau-donnees.png",
            alt: {
              fr: "Tableau des données paginé du tableau de bord COVID-19 pour le Sénégal, trié par date décroissante.",
              en: "Paginated COVID-19 dashboard data table for Senegal, sorted by descending date.",
            },
            caption: {
              fr: "Tableau des données — 801 entrées pour le Sénégal, pagination et tri.",
              en: "Data table — 801 entries for Senegal, pagination and sorting.",
            },
          },
          {
            src: "projects/covid-19-dashboard/tableau-recherche.png",
            alt: {
              fr: "Tableau des données filtré avec le terme de recherche 2021 dans le tableau de bord COVID-19.",
              en: "Filtered data table with the search term 2021 in the COVID-19 dashboard.",
            },
            caption: {
              fr: "Tableau des données — recherche « 2021 » (365 entrées filtrées).",
              en: "Data table — “2021” search (365 filtered entries).",
            },
          },
          {
            src: "projects/covid-19-dashboard/carte-pays.png",
            alt: {
              fr: "Carte mondiale choroplèthe des cas cumulés de COVID-19 par pays.",
              en: "World choropleth map of cumulative COVID-19 cases by country.",
            },
            caption: {
              fr: "Carte par pays — cas cumulés par pays sur la période sélectionnée.",
              en: "Country map — cumulative cases by country for the selected period.",
            },
          },
          {
            src: "projects/covid-19-dashboard/carte-pays-infobulle.png",
            alt: {
              fr: "Carte mondiale des cas cumulés avec l'infobulle détaillée du Sénégal.",
              en: "World map of cumulative cases with the detailed Senegal tooltip.",
            },
            caption: {
              fr: "Carte par pays — infobulle du Sénégal (population, cas, décès et taux de létalité).",
              en: "Country map — Senegal tooltip (population, cases, deaths and case fatality rate).",
            },
          },
          {
            src: "projects/covid-19-dashboard/carte-pays-afrique.png",
            alt: {
              fr: "Carte mondiale des cas cumulés filtrée sur le continent Afrique ; seuls les pays africains sont colorés.",
              en: "World map of cumulative cases filtered to the Africa continent; only African countries are colored.",
            },
            caption: {
              fr: "Carte par pays — filtre continent Afrique appliqué.",
              en: "Country map — Africa continent filter applied.",
            },
          },
          {
            src: "projects/covid-19-dashboard/carte-continent.png",
            alt: {
              fr: "Carte mondiale choroplèthe des cas cumulés agrégés par continent.",
              en: "World choropleth map of cumulative cases aggregated by continent.",
            },
            caption: {
              fr: "Carte par continent — cas cumulés agrégés par continent.",
              en: "Continent map — cumulative cases aggregated by continent.",
            },
          },
          {
            src: "projects/covid-19-dashboard/carte-continent-infobulle.png",
            alt: {
              fr: "Carte des continents avec l'infobulle agrégée de l'Afrique (41 pays).",
              en: "Continent map with the aggregated Africa tooltip (41 countries).",
            },
            caption: {
              fr: "Carte par continent — infobulle agrégée de l'Afrique (41 pays).",
              en: "Continent map — aggregated Africa tooltip (41 countries).",
            },
          },
          {
            src: "projects/covid-19-dashboard/analyses-croisees.png",
            alt: {
              fr: "Analyses croisées : décès pour 100 000 habitants comparés à la mortalité cardiovasculaire et à la prévalence du diabète, avec l'évolution pour le Sénégal.",
              en: "Cross analyses: deaths per 100,000 inhabitants compared with cardiovascular mortality and diabetes prevalence, plus the trend for Senegal.",
            },
            caption: {
              fr: "Analyses croisées — deux nuages de points par pays et évolution des décès pour 100 000 habitants au Sénégal.",
              en: "Cross analyses — two country scatter plots and deaths per 100,000 inhabitants trend for Senegal.",
            },
          },
          {
            src: "projects/covid-19-dashboard/analyses-croisees-afrique.png",
            alt: {
              fr: "Analyses croisées filtrées sur le continent Afrique : nuages de points des pays africains et évolution pour le Sénégal.",
              en: "Cross analyses filtered to Africa: scatter plots for African countries and trend for Senegal.",
            },
            caption: {
              fr: "Analyses croisées — filtre continent Afrique appliqué aux nuages de points.",
              en: "Cross analyses — Africa continent filter applied to the scatter plots.",
            },
          },
        ],
      },
      fr: {
        title: "Tableau de bord de suivi de la COVID-19",
        tagline: "Un projet académique de visualisation avec R et R Shiny.",
        summary:
          "Tableau de bord interactif développé avec R et R Shiny dans le cadre d'un projet académique individuel de Licence 1, destiné au suivi d'indicateurs liés à la COVID-19. Le projet est terminé et sa démonstration Shiny est accessible en ligne.",
        context:
          "Projet académique individuel, Licence 1, examen de langage R. Le jeu de données a été fourni dans le cadre du cours.",
        contribution: "Travail individuel : conception et développement de l'application R Shiny.",
        approach: [
          "Application R Shiny organisée en cinq vues : vue d'ensemble, tableau des données, cartes par pays et par continent, et analyses croisées.",
          "Packages utilisés (V2) : shiny, shinydashboard, dplyr, ggplot2, plotly et DT.",
        ],
        stack: ["R", "R Shiny", "ggplot2", "dplyr", "plotly", "DT", "shinydashboard"],
        results: null,
        limitations: [
          "Démonstration publique Shiny hébergée sur shinyapps.io, sans usage de production.",
          "Données historiques arrêtées au 12/06/2022 et non mises à jour automatiquement ; 122 pays couverts après nettoyage.",
        ],
      },
      en: {
        title: "COVID-19 Monitoring Dashboard",
        tagline: "An academic data visualization project built with R and R Shiny.",
        summary:
          "An interactive dashboard developed with R and R Shiny for an individual first-year academic project, designed to monitor COVID-19-related indicators. The project is complete and its Shiny demo is available online.",
        context:
          "Individual academic project, first year of university, R language exam. The dataset was provided as part of the course.",
        contribution: "Individual work: design and development of the R Shiny application.",
        approach: [
          "An R Shiny application organized into five views: overview, data table, country and continent maps, and cross analyses.",
          "Packages used (V2): shiny, shinydashboard, dplyr, ggplot2, plotly and DT.",
        ],
        stack: ["R", "R Shiny", "ggplot2", "dplyr", "plotly", "DT", "shinydashboard"],
        results: null,
        limitations: [
          "Public Shiny demo hosted on shinyapps.io, not intended for production use.",
          "Historical data ending 12/06/2022 and not updated automatically; 122 countries covered after cleaning.",
        ],
      },
    },
    {
      slug: "hifz",
      type: "project",
      order: 5,
      featured: false,
      status: ["in-progress"],
      year: "2026",
      filters: ["mobile"],
      tags: ["Flutter", "Dart", "SQLite", "Coran"],
      links: [{ label: "GitHub", url: "https://github.com/Falilou-MFD/Hifz" }],
      media: {
        layout: "portrait",
        note: {
          fr: "Captures de la version web locale (build Flutter expérimental) — corpus embarqué, sans persistance des passages enregistrés.",
          en: "Captures from the local experimental Flutter web build — bundled corpus, with no persistence for saved passages.",
        },
        items: [
          {
            src: "projects/hifz/accueil.png",
            alt: {
              fr: "Tableau de bord du MVP Hifz avec révisions dues et modules.",
              en: "Hifz MVP dashboard with due reviews and modules.",
            },
            caption: {
              fr: "Accueil — tableau de bord du MVP et accès aux modules.",
              en: "Home — MVP dashboard and module access.",
            },
          },
          {
            src: "projects/hifz/bibliotheque.png",
            alt: {
              fr: "Bibliothèque des sourates Hifz avec sélection Hafs ou Warsh.",
              en: "Hifz surah library with Hafs or Warsh selection.",
            },
            caption: {
              fr: "Bibliothèque — sourates et riwāya (Hafs/Warsh).",
              en: "Library — surahs and riwāya (Hafs/Warsh).",
            },
          },
          {
            src: "projects/hifz/bibliotheque-warsh.png",
            alt: {
              fr: "Bibliothèque Hifz avec la riwāya Warsh sélectionnée et la liste des sourates.",
              en: "Hifz library with the Warsh riwāya selected and the list of surahs.",
            },
            caption: {
              fr: "Bibliothèque — riwāya Warsh sélectionnée.",
              en: "Library — Warsh riwāya selected.",
            },
          },
          {
            src: "projects/hifz/lecture.png",
            alt: {
              fr: "Écran de lecture Hifz de la sourate 1 en arabe (Hafs) avec options de langue.",
              en: "Hifz reading screen for surah 1 in Arabic (Hafs) with language options.",
            },
            caption: {
              fr: "Lecture (Hafs) — sourate en arabe avec options de traduction, translittération et wolof.",
              en: "Reading (Hafs) — surah in Arabic with translation, transliteration and Wolof options.",
            },
          },
          {
            src: "projects/hifz/lecture-warsh.png",
            alt: {
              fr: "Écran de lecture Hifz en riwāya Warsh avec l'avertissement sur les options de langue indisponibles.",
              en: "Hifz reading screen in the Warsh riwāya with a notice that language options are unavailable.",
            },
            caption: {
              fr: "Lecture (Warsh) — sourate 1 en arabe ; options de langue indisponibles pour cette riwāya.",
              en: "Reading (Warsh) — surah 1 in Arabic; language options unavailable for this riwāya.",
            },
          },
          {
            src: "projects/hifz/lecture-francais.png",
            alt: {
              fr: "Lecture Hifz avec la traduction française affichée sous les versets arabes.",
              en: "Hifz reading screen with the French translation displayed below the Arabic verses.",
            },
            caption: {
              fr: "Lecture — traduction française activée.",
              en: "Reading — French translation enabled.",
            },
          },
          {
            src: "projects/hifz/lecture-wolof.png",
            alt: {
              fr: "Lecture Hifz avec la traduction en wolof affichée sous les versets arabes.",
              en: "Hifz reading screen with the Wolof translation displayed below the Arabic verses.",
            },
            caption: {
              fr: "Lecture — traduction en wolof activée.",
              en: "Reading — Wolof translation enabled.",
            },
          },
          {
            src: "projects/hifz/seance-guidee.png",
            alt: {
              fr: "Écran de séance guidée Hifz avec modes, riwāya et niveaux d'aide.",
              en: "Hifz guided session screen with modes, riwāya and help levels.",
            },
            caption: {
              fr: "Séance guidée — mode, riwāya, niveau d'aide et saisie des tentatives.",
              en: "Guided session — mode, riwāya, help level and attempt entry.",
            },
          },
          {
            src: "projects/hifz/seance-guidee-tentative.png",
            alt: {
              fr: "Séance guidée Hifz avec une tentative ajoutée dans la session et le résultat proposé.",
              en: "Hifz guided session with one attempt added to the session and the proposed result.",
            },
            caption: {
              fr: "Séance guidée — tentative ajoutée dans la session et résultat proposé.",
              en: "Guided session — attempt added to the session and proposed result.",
            },
          },
          {
            src: "projects/hifz/evaluation.png",
            alt: {
              fr: "Écran d'évaluation Hifz avec exactitude, fluidité et niveau sémantique.",
              en: "Hifz evaluation screen with accuracy, fluency and semantic level.",
            },
            caption: {
              fr: "Évaluation — exactitude, fluidité et niveau sémantique.",
              en: "Evaluation — accuracy, fluency and semantic level.",
            },
          },
          {
            src: "projects/hifz/creer-passage.png",
            alt: {
              fr: "Formulaire Hifz de création d'un passage avec type de séance, riwāya, sourate et plage de versets.",
              en: "Hifz passage creation form with session type, riwāya, surah and verse range.",
            },
            caption: {
              fr: "Créer un passage — formulaire de configuration (non enregistré dans ce build web).",
              en: "Create a passage — configuration form (not saved in this web build).",
            },
          },
          {
            src: "projects/hifz/banque-references.png",
            alt: {
              fr: "Écran Banque de références (Hafs) présentant le module d'enregistrement audio des premiers versets.",
              en: "Reference library (Hafs) screen presenting the audio recording module for the first verses.",
            },
            caption: {
              fr: "Banque de références (Hafs) — module d'enregistrement des références audio.",
              en: "Reference library (Hafs) — audio reference recording module.",
            },
          },
        ],
      },
      fr: {
        title: "Hifz",
        tagline: "Une application Flutter personnelle pour lire, mémoriser et réviser le Coran.",
        summary:
          "Hifz est une application Flutter personnelle en cours de développement. Le MVP actuel réunit une bibliothèque de passages (riwāyāt Hafs et Warsh), la lecture, des séances guidées, des évaluations et un suivi des passages suivis.",
        context:
          "Projet personnel développé en solo. Le dépôt public documente un MVP en développement actif ; aucune version mobile n'est publiée.",
        contribution: "Conception, cadrage fonctionnel et développement en solo.",
        approach: [
          "Bibliothèque et lecture des sourates en arabe (Hafs/Warsh), avec options de traduction, translittération et wolof.",
          "Séances guidées : mode apprentissage, consolidation ou révision, niveaux d'aide A0–A5 et saisie des tentatives.",
          "Évaluation d'exactitude et de fluidité, avec niveaux sémantiques et notes.",
          "Suivi des passages, des échéances et de l'état d'apprentissage.",
          "Corpus local embarqué et stockage SQLite avec Drift pour l'usage hors ligne.",
        ],
        stack: ["Flutter", "Dart", "Drift", "SQLite"],
        results: null,
        limitations: [
          "MVP en cours : audio, synchronisation multi-appareils et modes de groupe ne sont pas encore implémentés.",
          "Aucune version mobile publiée ; la version web expérimentale ne permet pas encore d'enregistrer un passage.",
        ],
      },
      en: {
        title: "Hifz",
        tagline: "A personal Flutter app to read, memorize and review the Quran.",
        summary:
          "Hifz is a personal Flutter application under active development. The current MVP brings together a passage library (Hafs and Warsh riwāyāt), reading, guided sessions, evaluations and tracking of followed passages.",
        context:
          "Solo personal project. The public repository documents an MVP in active development; no mobile release is published.",
        contribution: "Solo design, functional framing and development.",
        approach: [
          "Surah library and reading in Arabic (Hafs/Warsh), with translation, transliteration and Wolof options.",
          "Guided sessions: learning, consolidation or review mode, A0–A5 help levels and attempt logging.",
          "Accuracy and fluency evaluation, with semantic levels and notes.",
          "Tracking of passages, due dates and learning status.",
          "Bundled local corpus and SQLite storage with Drift for offline use.",
        ],
        stack: ["Flutter", "Dart", "Drift", "SQLite"],
        results: null,
        limitations: [
          "MVP in progress: audio, multi-device sync and group modes are not implemented yet.",
          "No published mobile release; the experimental web build cannot yet save a passage.",
        ],
      },
    },
    {
      slug: "pass-tranquille",
      type: "project",
      order: 6,
      featured: false,
      status: ["academic", "prototype"],
      year: "2026",
      filters: ["web", "data", "academic"],
      tags: ["React", "FastAPI", "PostgreSQL/PostGIS", "Transport"],
      links: [{ label: "GitHub", url: "https://github.com/Falilou-MFD/PassTranquille_Dakar_JOJ2026" }],
      media: {
        layout: "landscape",
        note: {
          fr: "Captures de l'application exécutée localement avec le jeu de démonstration 2026.12-demo.1 (réseau non officiel) et le fond de carte OpenStreetMap.",
          en: "Captures from the locally running application with the 2026.12-demo.1 demo dataset (unofficial network) and the OpenStreetMap basemap.",
        },
        items: [
          {
            src: "projects/pass-tranquille/accueil-desktop.png",
            alt: {
              fr: "Page d'accueil desktop de Pass'Tranquille avec formulaire de calcul d'itinéraire et carte OpenStreetMap.",
              en: "Pass'Tranquille desktop home page with a route search form and OpenStreetMap map.",
            },
            caption: {
              fr: "Accueil desktop — formulaire de recherche, carte OpenStreetMap et calques du réseau.",
              en: "Desktop home — search form, OpenStreetMap map and network layers.",
            },
          },
          {
            src: "projects/pass-tranquille/itineraire-alternatif-desktop.png",
            alt: {
              fr: "Carte Pass'Tranquille comparant deux itinéraires vers Pikine sur le fond OpenStreetMap.",
              en: "Pass'Tranquille map comparing two itineraries to Pikine on the OpenStreetMap basemap.",
            },
            caption: {
              fr: "Itinéraires alternatifs — deux propositions affichées simultanément vers Pikine.",
              en: "Alternative itineraries — two proposals displayed together toward Pikine.",
            },
          },
          {
            src: "projects/pass-tranquille/goree-desktop.png",
            alt: {
              fr: "Itinéraire vers Gorée affiché sur la carte interactive OpenStreetMap de Pass'Tranquille.",
              en: "Route to Gorée displayed on the Pass'Tranquille OpenStreetMap interactive map.",
            },
            caption: {
              fr: "Carte vers Gorée — trajet Gare de Dakar → Gorée (débarcadère) sur OpenStreetMap.",
              en: "Map to Gorée — Gare de Dakar → Gorée (ferry terminal) route on OpenStreetMap.",
            },
          },
          {
            src: "projects/pass-tranquille/goree-etapes-desktop.png",
            alt: {
              fr: "Détail de l'itinéraire vers Gorée avec marche, attente et traversée en ferry, sous la carte.",
              en: "Route detail to Gorée with walking, waiting and ferry crossing, below the map.",
            },
            caption: {
              fr: "Détail vers Gorée — étapes de marche, d'attente et de ferry (démonstration).",
              en: "Detail to Gorée — walking, waiting and ferry steps (demonstration).",
            },
          },
          {
            src: "projects/pass-tranquille/diamniadio-desktop.png",
            alt: {
              fr: "Itinéraire vers Diamniadio affiché sur la carte OpenStreetMap de Pass'Tranquille.",
              en: "Route to Diamniadio displayed on the Pass'Tranquille OpenStreetMap map.",
            },
            caption: {
              fr: "Itinéraire vers Diamniadio — trajet TER et calques du réseau sur la carte.",
              en: "Route to Diamniadio — TER journey and network layers on the map.",
            },
          },
          {
            src: "projects/pass-tranquille/dakar-arena-desktop.png",
            alt: {
              fr: "Itinéraire vers Dakar Arena affiché sur la carte OpenStreetMap avec une correspondance.",
              en: "Route to Dakar Arena displayed on the OpenStreetMap map with a transfer.",
            },
            caption: {
              fr: "Itinéraire vers Dakar Arena — carte du trajet avec correspondance.",
              en: "Route to Dakar Arena — journey map with a transfer.",
            },
          },
          {
            src: "projects/pass-tranquille/dakar-arena-etapes-desktop.png",
            alt: {
              fr: "Détail de l'itinéraire vers Dakar Arena avec un trajet TER puis une navette JOJ et une attente.",
              en: "Route detail to Dakar Arena with a TER leg followed by a JOJ shuttle and a wait.",
            },
            caption: {
              fr: "Détail vers Dakar Arena — TER puis navette JOJ, correspondance et attente.",
              en: "Detail to Dakar Arena — TER then JOJ shuttle, transfer and wait.",
            },
          },
          {
            src: "projects/pass-tranquille/carte-bus-desktop.png",
            alt: {
              fr: "Carte Pass'Tranquille zoomée sur Dakar avec le calque des arrêts de bus DDD activé.",
              en: "Pass'Tranquille map zoomed on Dakar with the DDD bus stop layer enabled.",
            },
            caption: {
              fr: "Carte — calque des arrêts de bus DDD activé (jeu de démonstration).",
              en: "Map — DDD bus stop layer enabled (demo dataset).",
            },
          },
          {
            src: "projects/pass-tranquille/service-arrete-desktop.png",
            alt: {
              fr: "Message d'avertissement de Pass'Tranquille indiquant que le service est arrêté à cette heure.",
              en: "Pass'Tranquille warning message indicating that service is closed at that time.",
            },
            caption: {
              fr: "Service arrêté à cette heure — recherche à 02:00 hors de la plage de démonstration.",
              en: "Service closed at this time — search at 02:00 outside the demo service window.",
            },
          },
          {
            src: "projects/pass-tranquille/validation-desktop.png",
            alt: {
              fr: "Message d'erreur Impossible de calculer l'itinéraire lorsque l'origine et la destination sont identiques.",
              en: "Cannot compute itinerary error message when origin and destination are identical.",
            },
            caption: {
              fr: "Validation — erreur affichée lorsque l'origine et la destination sont identiques.",
              en: "Validation — error displayed when origin and destination are identical.",
            },
          },
          {
            src: "projects/pass-tranquille/donnees-methode-desktop.png",
            alt: {
              fr: "Section Données, méthode et limites de Pass'Tranquille avec provenance, licence et avertissements.",
              en: "Pass'Tranquille Data, method and limitations section with provenance, license and warnings.",
            },
            caption: {
              fr: "Données, méthode et limites — provenance du jeu de démonstration, licence et avertissements.",
              en: "Data, method and limitations — demo dataset provenance, license and warnings.",
            },
          },
          {
            src: "projects/pass-tranquille/accueil-mobile.png",
            alt: {
              fr: "Page d'accueil mobile de Pass'Tranquille.",
              en: "Pass'Tranquille mobile home page.",
            },
            caption: {
              fr: "Accueil mobile — formulaire de recherche adapté au petit écran.",
              en: "Mobile home — search form adapted to small screens.",
            },
          },
          {
            src: "projects/pass-tranquille/carte-mobile.png",
            alt: {
              fr: "Carte et résultats d'itinéraires Pass'Tranquille affichés sur mobile vers Pikine.",
              en: "Pass'Tranquille map and itinerary results displayed on mobile toward Pikine.",
            },
            caption: {
              fr: "Résultats mobiles — carte, calques et itinéraires proposés vers Pikine.",
              en: "Mobile results — map, layers and proposed itineraries to Pikine.",
            },
          },
          {
            src: "projects/pass-tranquille/goree-mobile.png",
            alt: {
              fr: "Résultat d'itinéraire vers Gorée sur mobile, avec carte et étapes.",
              en: "Route result to Gorée on mobile, with map and steps.",
            },
            caption: {
              fr: "Résultat mobile vers Gorée — carte et étapes de l'itinéraire.",
              en: "Mobile route result to Gorée — map and itinerary steps.",
            },
          },
        ],
      },
      fr: {
        title: "Pass'Tranquille",
        tagline: "Un calculateur d'itinéraires multimodaux pour un réseau de démonstration de Dakar.",
        summary:
          "Pass'Tranquille est une application web de calcul d'itinéraires en transport collectif pour un réseau de démonstration de Dakar (TER, BRT, bus, ferry et marche), avec carte interactive, points d'intérêt des JOJ 2026 et attentes explicites. Projet de cours construit autour de données générées ou illustratives.",
        context:
          "Projet de cours. Le dépôt public documente une application React/FastAPI/PostgreSQL/PostGIS conteneurisée avec Docker Compose ; le réseau de transport est un jeu de démonstration non officiel, sans GTFS officiel.",
        contribution:
          "Conception et développement de l'application : moteur d'itinéraires RAPTOR, API FastAPI, base PostgreSQL/PostGIS et interface React.",
        approach: [
          "Calcul horaire multimodal jusqu'à trois itinéraires, avec marche, attentes, correspondances et durée détaillée.",
          "Carte interactive Leaflet : arrêts, lignes, itinéraires et points d'intérêt des JOJ Dakar 2026.",
          "États d'erreur explicites et interface responsive, du mobile au bureau.",
          "Pile conteneurisée : Nginx, FastAPI, PostgreSQL/PostGIS et moteur RAPTOR en mémoire.",
        ],
        stack: ["React 19", "TypeScript", "Vite", "React Leaflet", "FastAPI", "PostgreSQL", "PostGIS", "Docker Compose", "Nginx"],
        results: null,
        limitations: [
          "Horaires, fréquences, lignes de bus, navettes et correspondances sont générés ou illustratifs.",
          "Application non déployée en ligne ; exécution locale via Docker Compose.",
          "Projet de cours, sans usage opérationnel.",
        ],
      },
      en: {
        title: "Pass'Tranquille",
        tagline: "A multimodal route planner for a demonstration network in Dakar.",
        summary:
          "Pass'Tranquille is a web app that computes public transport itineraries on a demonstration network in Dakar (TER, BRT, bus, ferry and walking), with an interactive map, Dakar 2026 Youth Olympic Games points of interest and explicit waiting times. It is a course project built on generated or illustrative data.",
        context:
          "Course project. The public repository documents a React/FastAPI/PostgreSQL/PostGIS application containerized with Docker Compose; the transport network is an unofficial demonstration dataset, with no official GTFS feed.",
        contribution:
          "Design and development of the application: RAPTOR routing engine, FastAPI backend, PostgreSQL/PostGIS database and React interface.",
        approach: [
          "Time-dependent multimodal routing for up to three itineraries, with walking, waiting, transfers and detailed duration.",
          "Interactive Leaflet map: stops, lines, routes and Dakar 2026 Youth Olympic Games points of interest.",
          "Explicit error states and a responsive interface, from mobile to desktop.",
          "Containerized stack: Nginx, FastAPI, PostgreSQL/PostGIS and an in-memory RAPTOR engine.",
        ],
        stack: ["React 19", "TypeScript", "Vite", "React Leaflet", "FastAPI", "PostgreSQL", "PostGIS", "Docker Compose", "Nginx"],
        results: null,
        limitations: [
          "Schedules, frequencies, bus lines, shuttles and transfers are generated or illustrative.",
          "Not deployed online; runs locally with Docker Compose.",
          "Course project, with no operational use.",
        ],
      },
      notice: {
        fr: "Réseau de démonstration non officiel : aucune affiliation avec les organisateurs des JOJ Dakar 2026 ni avec les transporteurs. Ne pas utiliser cette application pour se déplacer réellement.",
        en: "Unofficial demonstration network: not affiliated with the Dakar 2026 Youth Olympic Games organizers or transport operators. Do not use this application for actual travel.",
      },
    },
    {
      slug: "tam",
      type: "project",
      order: 7,
      featured: false,
      status: ["prototype", "in-progress"],
      year: "2026",
      filters: ["web", "health"],
      tags: ["Java", "Spring Boot", "Angular", "PostgreSQL", "Keycloak"],
      links: [{ label: "GitHub", url: "https://github.com/Falilou-MFD/TAM" }],
      media: {
        layout: "landscape",
        note: {
          fr: "Captures de l'application exécutée localement — comptes et données de démonstration synthétiques.",
          en: "Captures from the locally running application — synthetic demo accounts and data.",
        },
        items: [
          {
            src: "projects/tam/preinscription-publique.png",
            alt: {
              fr: "Formulaire public de préinscription TAM avec champs d'identité, de contact et de motivation.",
              en: "TAM public pre-registration form with identity, contact and motivation fields.",
            },
            caption: {
              fr: "Préinscription publique — formulaire d'adhésion bénévole.",
              en: "Public pre-registration — volunteer membership form.",
            },
          },
          {
            src: "projects/tam/connexion-keycloak.png",
            alt: {
              fr: "Page de connexion Keycloak de Touba Assistance Médicale avec champs identifiant et mot de passe.",
              en: "Touba Assistance Médicale Keycloak sign-in page with username and password fields.",
            },
            caption: {
              fr: "Connexion — page d'authentification Keycloak.",
              en: "Sign in — Keycloak authentication page.",
            },
          },
          {
            src: "projects/tam/tableau-de-bord.png",
            alt: {
              fr: "Tableau de bord TAM avec indicateurs des membres et des activités.",
              en: "TAM dashboard with member and activity indicators.",
            },
            caption: {
              fr: "Tableau de bord — vue consolidée du périmètre national.",
              en: "Dashboard — consolidated view of the national scope.",
            },
          },
          {
            src: "projects/tam/membres.png",
            alt: {
              fr: "Annuaire des membres TAM avec filtres par statut et par zone.",
              en: "TAM member directory with status and zone filters.",
            },
            caption: {
              fr: "Membres — annuaire, recherche et filtres par zone et statut.",
              en: "Members — directory, search and filters by zone and status.",
            },
          },
          {
            src: "projects/tam/membre-detail.png",
            alt: {
              fr: "Fiche détaillée du membre Cheikh Diop avec informations personnelles et adhésion.",
              en: "Detailed member record for Cheikh Diop with personal information and membership details.",
            },
            caption: {
              fr: "Fiche membre — informations personnelles et adhésion.",
              en: "Member record — personal information and membership.",
            },
          },
          {
            src: "projects/tam/membre-nouveau.png",
            alt: {
              fr: "Formulaire Nouveau membre TAM avec sections identité, coordonnées et adhésion.",
              en: "TAM New member form with identity, contact and membership sections.",
            },
            caption: {
              fr: "Nouveau membre — formulaire de création d'une fiche membre.",
              en: "New member — member record creation form.",
            },
          },
          {
            src: "projects/tam/preinscriptions.png",
            alt: {
              fr: "Liste des préinscriptions TAM avec filtres par statut et actions Valider ou Rejeter.",
              en: "TAM pre-registration list with status filters and Validate or Reject actions.",
            },
            caption: {
              fr: "Préinscriptions — liste des demandes à valider ou rejeter.",
              en: "Pre-registrations — list of requests to validate or reject.",
            },
          },
          {
            src: "projects/tam/preinscriptions-detail.png",
            alt: {
              fr: "Demande de préinscription d'Aminata Fall dépliée avec adresse, motivation et actions.",
              en: "Expanded pre-registration request for Aminata Fall with address, motivation and actions.",
            },
            caption: {
              fr: "Préinscription détaillée — demande dépliée avec motif et actions.",
              en: "Pre-registration detail — expanded request with motivation and actions.",
            },
          },
          {
            src: "projects/tam/activites.png",
            alt: {
              fr: "Liste des activités médicales TAM avec statuts et budgets.",
              en: "TAM medical activity list with statuses and budgets.",
            },
            caption: {
              fr: "Activités médicales — campagnes, missions et journées.",
              en: "Medical activities — campaigns, missions and days.",
            },
          },
          {
            src: "projects/tam/activite-detail.png",
            alt: {
              fr: "Fiche de l'activité Mission nationale Thiès - Kaolack avec circuit de validation, participants et historique.",
              en: "Mission nationale Thiès - Kaolack activity record with validation workflow, participants and history.",
            },
            caption: {
              fr: "Fiche activité — mission nationale Thiès–Kaolack, validation et historique.",
              en: "Activity record — Mission nationale Thiès–Kaolack, validation and history.",
            },
          },
          {
            src: "projects/tam/activite-nouvelle.png",
            alt: {
              fr: "Formulaire Nouvelle activité TAM avec informations générales, dates, lieu et budget.",
              en: "TAM New activity form with general information, dates, location and budget.",
            },
            caption: {
              fr: "Nouvelle activité — formulaire de création d'une activité médicale.",
              en: "New activity — medical activity creation form.",
            },
          },
          {
            src: "projects/tam/notifications.png",
            alt: {
              fr: "Écran Notifications TAM listant les notifications de l'utilisateur.",
              en: "TAM Notifications screen listing the user's notifications.",
            },
            caption: {
              fr: "Notifications — liste des notifications de l'utilisateur.",
              en: "Notifications — list of user notifications.",
            },
          },
          {
            src: "projects/tam/journal-audit.png",
            alt: {
              fr: "Journal d'audit TAM listant les opérations sensibles.",
              en: "TAM audit log listing sensitive operations.",
            },
            caption: {
              fr: "Journal d'audit — traçabilité des opérations sensibles.",
              en: "Audit log — traceability of sensitive operations.",
            },
          },
          {
            src: "projects/tam/journal-audit-detail.png",
            alt: {
              fr: "Entrée du journal d'audit TAM dépliée avec acteur, ressource et détails de l'opération.",
              en: "Expanded TAM audit log entry with actor, resource and operation details.",
            },
            caption: {
              fr: "Détail d'audit — acteur, ressource et contexte d'une opération enregistrée.",
              en: "Audit detail — actor, resource and context of a logged operation.",
            },
          },
          {
            src: "projects/tam/acces-refuse.png",
            alt: {
              fr: "Page Accès non autorisé de TAM avec boutons de retour au tableau de bord et de préinscription.",
              en: "TAM Unauthorized access page with buttons to return to the dashboard or open pre-registration.",
            },
            caption: {
              fr: "Accès refusé — page affichée pour un compte sans les droits requis.",
              en: "Access denied — page displayed for an account without the required permissions.",
            },
          },
        ],
      },
      fr: {
        title: "TAM — Touba Assistance Médicale",
        tagline: "Un prototype de plateforme de gestion pour l'association Touba Assistance Médicale.",
        summary:
          "TAM est un prototype de plateforme web de gestion pour l'association Touba Assistance Médicale : membres, préinscriptions, activités médicales, notifications et journal d'audit, avec authentification et gestion des rôles.",
        context:
          "Projet en cours de développement. Le dépôt public associe une interface Angular, une API Spring Boot, PostgreSQL et Keycloak ; aucune version publique n'est déployée.",
        contribution:
          "Conception et développement du prototype : modèle de données, API Spring Boot, interface Angular et intégration de l'authentification Keycloak.",
        approach: [
          "Gestion des membres par zone et par statut.",
          "Préinscriptions publiques et validation par les responsables.",
          "Activités médicales : campagnes, missions et journées, avec suivi des statuts.",
          "Rôles, périmètres et journal d'audit des opérations sensibles.",
        ],
        stack: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "Angular 19", "Tailwind CSS", "Keycloak", "Docker Compose"],
        results: null,
        limitations: [
          "Prototype en cours : le périmètre fonctionnel couvre les membres, préinscriptions, activités, notifications et audit.",
          "Les modules patients, pharmacie, finances et stocks ne sont pas encore exposés.",
          "Aucune version publique déployée ; les captures proviennent d'une base de démonstration.",
        ],
      },
      en: {
        title: "TAM — Touba Assistance Médicale",
        tagline: "A management platform prototype for the Touba Assistance Médicale association.",
        summary:
          "TAM is a web management platform prototype for the Touba Assistance Médicale association: members, pre-registrations, medical activities, notifications and an audit log, with authentication and role management.",
        context:
          "Project under development. The public repository combines an Angular interface, a Spring Boot API, PostgreSQL and Keycloak; no public version is deployed.",
        contribution:
          "Design and development of the prototype: data model, Spring Boot API, Angular interface and Keycloak authentication integration.",
        approach: [
          "Member management by zone and status.",
          "Public pre-registrations and validation by officers.",
          "Medical activities: campaigns, missions and days, with status tracking.",
          "Roles, scopes and an audit log of sensitive operations.",
        ],
        stack: ["Java 21", "Spring Boot", "PostgreSQL", "Flyway", "Angular 19", "Tailwind CSS", "Keycloak", "Docker Compose"],
        results: null,
        limitations: [
          "Prototype in progress: the functional scope covers members, pre-registrations, activities, notifications and audit.",
          "Patient, pharmacy, finance and inventory modules are not exposed yet.",
          "No public deployment; captures come from a demo database.",
        ],
      },
    },
    {
      slug: "ecg",
      type: "project",
      order: 8,
      featured: false,
      status: ["academic", "prototype"],
      year: null,
      filters: ["health", "ai", "academic"],
      tags: ["Python", "Computer Vision", "TensorFlow/Keras", "OpenCV", "Grad-CAM"],
      links: [
        { label: "GitHub (V2)", url: "https://github.com/Falilou-MFD/projet_ecg/tree/V2" },
        {
          label: { fr: "Notebook Colab", en: "Colab notebook" },
          url: "https://colab.research.google.com/github/Falilou-MFD/projet_ecg/blob/V2/ecg_projet_complet.ipynb",
        },
      ],
      media: {
        layout: "landscape",
        note: {
          fr: "Figures issues de la branche V2 du dépôt GitHub public (entraînement, évaluation sur 71 images de test uniques et exemple de prédiction avec abstention) ; jeu de données source : Khan, Hussain & Malik (2021), CC BY 4.0. Les images brutes ne sont pas versionnées dans le dépôt.",
          en: "Figures from the V2 branch of the public GitHub repository (training, evaluation on 71 unique test images and a prediction example with abstention); source dataset: Khan, Hussain & Malik (2021), CC BY 4.0. Raw images are not versioned in the repository.",
        },
        items: [
          {
            src: "projects/ecg/courbes-entrainement.png",
            alt: {
              fr: "Courbes d'entraînement V2 : perte, accuracy et macro-F1 pour l'entraînement et la validation, avec la limite entre les deux phases.",
              en: "V2 training curves: loss, accuracy and macro-F1 for training and validation, with the boundary between the two phases.",
            },
            caption: {
              fr: "Courbes d'entraînement — loss, accuracy et macro-F1 sur les phases 1 et 2.",
              en: "Training curves — loss, accuracy and macro-F1 across phases 1 and 2.",
            },
          },
          {
            src: "projects/ecg/matrice-confusion.png",
            alt: {
              fr: "Matrice de confusion V2 sur les 71 images de test, avec les classes Normal, IDM, Antecedent_IDM et Arythmie.",
              en: "V2 confusion matrix on the 71 test images, with the classes Normal, IDM, Antecedent_IDM and Arythmie.",
            },
            caption: {
              fr: "Matrice de confusion — 41 images correctement classées sur 71 (accuracy 57,7 %).",
              en: "Confusion matrix — 41 images correctly classified out of 71 (57.7% accuracy).",
            },
          },
          {
            src: "projects/ecg/courbes-roc.png",
            alt: {
              fr: "Courbes ROC un-contre-reste par classe sur le jeu de test V2.",
              en: "One-vs-rest ROC curves per class on the V2 test set.",
            },
            caption: {
              fr: "Courbes ROC — AUROC de 0,787 (Normal), 0,937 (IDM), 0,794 (Antecedent_IDM) et 0,928 (Arythmie).",
              en: "ROC curves — AUROC of 0.787 (Normal), 0.937 (IDM), 0.794 (Antecedent_IDM) and 0.928 (Arythmie).",
            },
          },
          {
            src: "projects/ecg/calibration.png",
            alt: {
              fr: "Courbes de calibration avant et après calibration par température : ECE 0,132 avant, 0,142 après.",
              en: "Calibration curves before and after temperature scaling: ECE 0.132 before, 0.142 after.",
            },
            caption: {
              fr: "Calibration — ECE de 0,132 avant à 0,142 après calibration par température (T = 0,80).",
              en: "Calibration — ECE from 0.132 before to 0.142 after temperature scaling (T = 0.80).",
            },
          },
          {
            src: "projects/ecg/grad-cam.png",
            alt: {
              fr: "Huit exemples de test avec cartes Grad-CAM superposées aux images ECG, indiquant la classe réelle et la prédiction.",
              en: "Eight test examples with Grad-CAM maps overlaid on ECG images, showing the true class and the prediction.",
            },
            caption: {
              fr: "Grad-CAM — zones du tracé utilisées par le modèle sur des exemples du jeu de test (inspection qualitative).",
              en: "Grad-CAM — trace regions used by the model on test-set examples (qualitative inspection).",
            },
          },
          {
            src: "projects/ecg/exemple-prediction.png",
            alt: {
              fr: "Exemple de prédiction V2 : image ECG originale, version prétraitée en letterbox, probabilités calibrées et abstention à 57,3 % sous le seuil de 60 %.",
              en: "V2 prediction example: original ECG image, letterbox-preprocessed version, calibrated probabilities and abstention at 57.3% below the 60% threshold.",
            },
            caption: {
              fr: "Exemple de prédiction — abstention (confiance 57,3 % < seuil de 60 %) pour une image prédite Antécédent d'infarctus du myocarde.",
              en: "Prediction example — abstention (57.3% confidence < 60% threshold) for an image predicted as Antecedent_IDM.",
            },
          },
        ],
      },
      fr: {
        title: "Classification d'images ECG",
        tagline: "Démonstrateur académique de vision par ordinateur pour la classification d'images ECG.",
        summary:
          "Projet académique de vision par ordinateur appliquée à l'imagerie médicale : classification d'images d'électrocardiogrammes 12 dérivations en quatre classes (Normal, IDM, Antécédent d'IDM, Arythmie). La V2 du dépôt public documente un pipeline complet — déduplication du jeu de données, split sans fuite, EfficientNetB0 avec fine-tuning, évaluation multi-métriques, calibration, abstention et Grad-CAM — avec un notebook exécutable dans Google Colab. Les résultats restent modestes et non validés cliniquement.",
        context:
          "Projet académique du cours de Computer Vision en L3 Big Data. La branche V2 du dépôt public contient le code, le notebook Colab, le modèle entraîné, les résultats sur le jeu de test et la documentation (rapport, fiche modèle, audit de la V1). Le jeu de données source est celui de Khan, Hussain & Malik (2021), publié sous licence CC BY 4.0 sur Mendeley Data (DOI 10.17632/gwbz3fsgp8.2) ; les images brutes ne sont pas versionnées dans le dépôt.",
        contribution:
          "Conception et implémentation du pipeline complet : téléchargement et déduplication des données, split stratifié sans fuite, prétraitement, modèle EfficientNetB0 en deux phases, évaluation et calibration, abstention, Grad-CAM, notebook Colab et tests pytest.",
        approach: [
          "Jeu de données : 928 fichiers source vérifiés par SHA-256, dédupliqués en 491 images uniques (437 doublons exacts), puis séparés de façon stratifiée en 350 entraînement / 70 validation / 71 test.",
          "Prétraitement : niveaux de gris, letterbox 224 × 224 à ratio conservé et normalisation [0, 1] ; CLAHE et débruitage disponibles en ablation.",
          "Modèle : EfficientNetB0 pré-entraîné sur ImageNet avec couche Rescaling(255) pour corriger l'échelle, couches denses et dropout, pondération des classes et augmentation douce.",
          "Entraînement en deux phases (tête seule puis fine-tuning depuis block6a_expand_conv), sélection du checkpoint sur la perte de validation et graine fixée à 42.",
          "Évaluation : accuracy, balanced accuracy, macro-F1, sensibilité et spécificité par classe, AUROC, intervalles de confiance bootstrap, calibration par température, abstention et baselines (classe majoritaire, régression logistique 32 × 32).",
          "Explicabilité par cartes Grad-CAM, notebook exécutable dans Google Colab, tests pytest et documentation du modèle.",
        ],
        stack: ["Python", "Jupyter Notebook", "TensorFlow/Keras", "EfficientNetB0", "OpenCV", "scikit-learn", "NumPy", "Matplotlib", "pytest"],
        results:
          "Sur les 71 images de test uniques : accuracy 57,7 % (IC 95 % [46,5 ; 69,0]), balanced accuracy 55,2 %, macro-F1 0,540 et macro-AUROC 0,862. La régression logistique 32 × 32 obtient une meilleure accuracy (67,6 %) ; au seuil d'abstention 0,60, le modèle accepte 23 images sur 71 (32,4 %) avec une accuracy de 87,0 %.",
        limitations: [
          "491 images uniques seulement, dont 30 IDM (4 dans le test) : intervalles de confiance larges et conclusions par classe fragiles.",
          "Biais de sélection possible : les classes proviennent de services différents dans le jeu source ; le modèle peut apprendre la mise en page ou l'acquisition plutôt que la morphologie ECG.",
          "Pas de validation externe ni de données cliniques patients ; la calibration n'améliore pas l'ECE sur le test (0,132 → 0,142) et le CNN ne dépasse pas la régression logistique en accuracy.",
          "Démonstrateur de recherche non validé cliniquement : ne constitue ni un diagnostic ni un dispositif médical.",
        ],
      },
      en: {
        title: "ECG Image Classification",
        tagline: "An academic computer vision demonstrator for ECG image classification.",
        summary:
          "An academic computer vision project applied to medical imaging: classifying 12-lead electrocardiogram images into four classes (Normal, IDM, Antecedent_IDM, Arythmie). Version 2 of the public repository documents a full pipeline — dataset deduplication, leak-free split, EfficientNetB0 fine-tuning, multi-metric evaluation, calibration, abstention and Grad-CAM — with a notebook runnable in Google Colab. Results remain modest and are not clinically validated.",
        context:
          "Academic project for the Computer Vision course in the third year of the Big Data bachelor's program (L3 Big Data). The V2 branch of the public repository contains the code, the Colab notebook, the trained model, the test results and the documentation (report, model card, V1 audit). The source dataset is from Khan, Hussain & Malik (2021), published under CC BY 4.0 on Mendeley Data (DOI 10.17632/gwbz3fsgp8.2); raw images are not versioned in the repository.",
        contribution:
          "Designed and implemented the full pipeline: data download and deduplication, leak-free stratified split, preprocessing, two-phase EfficientNetB0 training, evaluation and calibration, abstention, Grad-CAM, Colab notebook and pytest tests.",
        approach: [
          "Dataset: 928 source files verified with SHA-256, deduplicated to 491 unique images (437 exact duplicates), then stratified into 350 training / 70 validation / 71 test images.",
          "Preprocessing: grayscale, aspect-preserving 224 × 224 letterbox and [0, 1] normalization; CLAHE and denoising remain available for ablation.",
          "Model: EfficientNetB0 pretrained on ImageNet with a Rescaling(255) layer to fix the scale, dense and dropout layers, class weighting and mild augmentation.",
          "Two-phase training (head only, then fine-tuning from block6a_expand_conv), checkpoint selection on validation loss and random seed 42.",
          "Evaluation: accuracy, balanced accuracy, macro-F1, per-class sensitivity and specificity, AUROC, bootstrap confidence intervals, temperature calibration, abstention and baselines (majority class, 32 × 32 logistic regression).",
          "Grad-CAM explainability, a notebook runnable in Google Colab, pytest tests and model documentation.",
        ],
        stack: ["Python", "Jupyter Notebook", "TensorFlow/Keras", "EfficientNetB0", "OpenCV", "scikit-learn", "NumPy", "Matplotlib", "pytest"],
        results:
          "On the 71 unique test images: 57.7% accuracy (95% CI [46.5%, 69.0%]), 55.2% balanced accuracy, 0.540 macro-F1 and 0.862 macro-AUROC. The 32 × 32 logistic regression baseline achieves higher accuracy (67.6%); at the 0.60 abstention threshold, the model accepts 23 of 71 images (32.4%) with 87.0% accuracy.",
        limitations: [
          "Only 491 unique images, including 30 IDM images (4 in the test set): wide confidence intervals and fragile per-class conclusions.",
          "Possible selection bias: classes come from different departments in the source dataset; the model may learn layout or acquisition rather than ECG morphology.",
          "No external validation or full patient clinical data; calibration does not improve ECE on the test set (0.132 → 0.142), and the CNN does not outperform logistic regression in accuracy.",
          "Research demonstrator not clinically validated: it is neither a diagnosis nor a medical device.",
        ],
      },
      notice: {
        fr: "Démonstrateur de recherche en vision par ordinateur, non validé cliniquement. Les figures et prédictions présentées ne constituent pas un diagnostic médical.",
        en: "Research computer vision demonstrator, not clinically validated. The figures and predictions shown are not a medical diagnosis.",
      },
    },
    {
      slug: "chatbot-gouvernement",
      type: "project",
      order: 9,
      featured: false,
      status: ["prototype"],
      year: "2026",
      filters: ["ai", "data", "web"],
      tags: ["Python", "FastAPI", "RAG", "Gemini", "FAISS", "BM25", "React", "Docker"],
      links: [{ label: "GitHub", url: "https://github.com/Falilou-MFD/Chatbot-Gouvernement" }],
      media: {
        layout: "landscape",
        note: {
          fr: "Captures de l'interface React exécutée localement avec un backend de démonstration simulé, sans clé API Gemini : les réponses et sources affichées sont construites à partir des 9 PDF du corpus, avec des scores de pertinence simulés ; elles ne proviennent pas d'appels réels à Gemini.",
          en: "Captures from the React interface running locally with a simulated demo backend and no Gemini API key: the displayed answers and sources are built from the 9 corpus PDFs, with simulated relevance scores; they do not come from live Gemini calls.",
        },
        items: [
          {
            src: "projects/chatbot-gouvernement/accueil-desktop.png",
            alt: {
              fr: "Page d'accueil desktop de l'assistant documentaire avec badge « Service en ligne · 9 documents indexés », quatre questions suggérées et champ de saisie.",
              en: "Desktop home of the document assistant with a “Service en ligne · 9 documents indexés” badge, four suggested questions and an input field.",
            },
            caption: {
              fr: "Accueil desktop (démonstration) — questions suggérées et champ de saisie.",
              en: "Desktop home (demo) — suggested questions and input field.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/accueil-mobile.png",
            alt: {
              fr: "Page d'accueil mobile de l'assistant documentaire avec questions suggérées et champ de saisie.",
              en: "Mobile home of the document assistant with suggested questions and an input field.",
            },
            caption: {
              fr: "Accueil mobile (démonstration) — mise en page responsive et questions suggérées.",
              en: "Mobile home (demo) — responsive layout and suggested questions.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-7-janvier-decisions.png",
            alt: {
              fr: "Réponse de démonstration sur les décisions du Conseil des ministres du 7 janvier 2026, avec liste à puces et deux cartes de sources.",
              en: "Demo answer about the decisions of the 7 January 2026 Council of Ministers, with a bulleted list and two source cards.",
            },
            caption: {
              fr: "Démonstration — décisions du Conseil des ministres du 7 janvier 2026 et deux sources citées (pages 1 et 4).",
              en: "Demo — decisions of the 7 January 2026 Council of Ministers and two cited sources (pages 1 and 4).",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-7-janvier-mobile.png",
            alt: {
              fr: "Vue mobile de la réponse de démonstration sur les décisions du Conseil des ministres du 7 janvier 2026.",
              en: "Mobile view of the demo answer about the decisions of the 7 January 2026 Council of Ministers.",
            },
            caption: {
              fr: "Démonstration mobile — décisions du 7 janvier 2026 et début de la réponse à puces.",
              en: "Mobile demo — 7 January 2026 decisions and the beginning of the bulleted answer.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-7-janvier-mesures-individuelles.png",
            alt: {
              fr: "Réponse de démonstration listant les mesures individuelles du Conseil des ministres du 7 janvier 2026, avec une source page 4.",
              en: "Demo answer listing the individual measures of the 7 January 2026 Council of Ministers, with a page 4 source.",
            },
            caption: {
              fr: "Démonstration — mesures individuelles du 7 janvier 2026 (nominations) et source page 4.",
              en: "Demo — individual measures of 7 January 2026 (appointments) and page 4 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-7-janvier-presidence.png",
            alt: {
              fr: "Réponse de démonstration indiquant la date et la présidence du Conseil des ministres du 7 janvier 2026, avec une source page 1.",
              en: "Demo answer giving the date and chair of the 7 January 2026 Council of Ministers, with a page 1 source.",
            },
            caption: {
              fr: "Démonstration — date et présidence du Conseil des ministres du 7 janvier 2026, source page 1.",
              en: "Demo — date and chair of the 7 January 2026 Council of Ministers, page 1 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-3-decembre-tirailleurs.png",
            alt: {
              fr: "Réponse de démonstration sur les Tirailleurs sénégalais : 81e anniversaire de Thiaroye, première Journée et Mémorial, avec une source page 1.",
              en: "Demo answer about the Tirailleurs sénégalais: 81st anniversary of Thiaroye, first Day and memorial, with a page 1 source.",
            },
            caption: {
              fr: "Démonstration — Tirailleurs sénégalais : commémoration de Thiaroye et Mémorial, source page 1.",
              en: "Demo — Tirailleurs sénégalais: Thiaroye commemoration and memorial, page 1 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-11-decembre-enseignement-superieur.png",
            alt: {
              fr: "Réponse de démonstration sur l'enseignement supérieur : Plan d'urgence, LMD, numérique et gestion 2026, avec une source page 1.",
              en: "Demo answer about higher education: emergency plan, LMD, digitalization and 2026 management, with a page 1 source.",
            },
            caption: {
              fr: "Démonstration — enseignement supérieur : Plan d'urgence, LMD, numérique et gestion 2026, source page 1.",
              en: "Demo — higher education: emergency plan, LMD, digitalization and 2026 management, page 1 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-12-novembre-forces-armees.png",
            alt: {
              fr: "Réponse de démonstration sur la Journée des Forces armées du 10 novembre 2025 et le thème des JOJ Dakar 2026, avec une source page 1.",
              en: "Demo answer about the Armed Forces Day of 10 November 2025 and the Dakar 2026 Youth Olympics theme, with a page 1 source.",
            },
            caption: {
              fr: "Démonstration — Journée des Forces armées et JOJ Dakar 2026, source page 1.",
              en: "Demo — Armed Forces Day and Dakar 2026 Youth Olympics, page 1 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-19-novembre-pacte-social.png",
            alt: {
              fr: "Réponse de démonstration sur le Pacte national de stabilité sociale et le point mensuel en Conseil des ministres, avec une source page 1.",
              en: "Demo answer about the National Social Stability Pact and the monthly Council of Ministers update, with a page 1 source.",
            },
            caption: {
              fr: "Démonstration — Pacte national de stabilité sociale et point mensuel, source page 1.",
              en: "Demo — National Social Stability Pact and monthly update, page 1 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-21-janvier-appel-layenes.png",
            alt: {
              fr: "Réponse de démonstration sur la 146e édition de l'Appel de Seydina Limamou Lahi, avec une source page 1.",
              en: "Demo answer about the 146th edition of Seydina Limamou Lahi's Call, with a page 1 source.",
            },
            caption: {
              fr: "Démonstration — 146e édition de l'Appel de Seydina Limamou Lahi, source page 1.",
              en: "Demo — 146th edition of Seydina Limamou Lahi's Call, page 1 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-26-decembre-voeux.png",
            alt: {
              fr: "Réponse de démonstration sur les vœux à la Communauté chrétienne pour Noël, avec une source page 1.",
              en: "Demo answer about Christmas wishes to the Christian community, with a page 1 source.",
            },
            caption: {
              fr: "Démonstration — vœux à la Communauté chrétienne pour Noël, source page 1.",
              en: "Demo — Christmas wishes to the Christian community, page 1 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/conseil-26-novembre-sunu-champion.png",
            alt: {
              fr: "Réponse de démonstration sur l'initiative « Sunu Champion » et Sénégal 2050, avec une source page 1.",
              en: "Demo answer about the “Sunu Champion” initiative and Sénégal 2050, with a page 1 source.",
            },
            caption: {
              fr: "Démonstration — initiative « Sunu Champion » et Sénégal 2050, source page 1.",
              en: "Demo — “Sunu Champion” initiative and Sénégal 2050, page 1 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/budget-recettes-2026.png",
            alt: {
              fr: "Réponse de démonstration sur les recettes 2026 arrêtées à 6 188,8 milliards FCFA, avec une source page 3 du budget.",
              en: "Demo answer about 2026 revenue set at 6,188.8 billion FCFA, with a page 3 budget source.",
            },
            caption: {
              fr: "Démonstration — recettes 2026 arrêtées à 6 188,8 milliards FCFA, source page 3.",
              en: "Demo — 2026 revenue set at 6,188.8 billion FCFA, page 3 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/budget-justice.png",
            alt: {
              fr: "Réponse de démonstration sur le budget 2026 du ministère de la Justice, avec une source page 5 du budget.",
              en: "Demo answer about the 2026 budget of the Ministry of Justice, with a page 5 budget source.",
            },
            caption: {
              fr: "Démonstration — budget 2026 du ministère de la Justice, source page 5.",
              en: "Demo — 2026 budget of the Ministry of Justice, page 5 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/budget-interieur.png",
            alt: {
              fr: "Réponse de démonstration sur le budget 2026 du ministère de l'Intérieur et de la Sécurité publique, avec une source page 13 du budget.",
              en: "Demo answer about the 2026 budget of the Ministry of the Interior and Public Security, with a page 13 budget source.",
            },
            caption: {
              fr: "Démonstration — budget 2026 du ministère de l'Intérieur et de la Sécurité publique, source page 13.",
              en: "Demo — 2026 budget of the Ministry of the Interior and Public Security, page 13 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/budget-integration-africaine.png",
            alt: {
              fr: "Réponse de démonstration sur le budget 2026 du ministère de l'Intégration africaine, des Affaires étrangères et des Sénégalais de l'Extérieur, avec une source page 9.",
              en: "Demo answer about the 2026 budget of the Ministry of African Integration, Foreign Affairs and Senegalese Abroad, with a page 9 source.",
            },
            caption: {
              fr: "Démonstration — budget 2026 du ministère de l'Intégration africaine, des Affaires étrangères et des Sénégalais de l'Extérieur, source page 9.",
              en: "Demo — 2026 budget of the Ministry of African Integration, Foreign Affairs and Senegalese Abroad, page 9 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/budget-part-integration-africaine.png",
            alt: {
              fr: "Réponse de démonstration indiquant que 18 % des crédits sont destinés à la promotion de l'intégration africaine, avec une source page 10.",
              en: "Demo answer stating that 18% of credits are allocated to promoting African integration, with a page 10 source.",
            },
            caption: {
              fr: "Démonstration — 18 % des crédits pour l'intégration africaine, source page 10.",
              en: "Demo — 18% of credits for African integration, page 10 source.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/multitour-interieur.png",
            alt: {
              fr: "Conversation de démonstration multi-tour : budget 2026 de la Justice puis question courte « Et pour l'Intérieur ? » et réponse associée, avec deux sources.",
              en: "Multi-turn demo conversation: 2026 Justice budget, then the short follow-up “Et pour l’Intérieur ?” and its answer, with two sources.",
            },
            caption: {
              fr: "Démonstration — conversation multi-tour : budget de la Justice puis « Et pour l'Intérieur ? ».",
              en: "Demo — multi-turn conversation: Justice budget then “Et pour l’Intérieur ?”.",
            },
          },
          {
            src: "projects/chatbot-gouvernement/hors-corpus-refus.png",
            alt: {
              fr: "Réponse de démonstration de refus hors corpus à une question sur la météo à Dakar, sans carte de source.",
              en: "Demo out-of-corpus refusal to a question about the weather in Dakar, with no source card.",
            },
            caption: {
              fr: "Démonstration — refus hors corpus sur une question météo, sans source citée.",
              en: "Demo — out-of-corpus refusal on a weather question, with no cited source.",
            },
          },
        ],
      },
      fr: {
        title: "Chatbot Gouvernement — assistant documentaire",
        tagline:
          "Assistant documentaire RAG pour interroger en langage naturel les communiqués du Conseil des ministres et la note sur le budget 2026.",
        summary:
          "Chatbot-Gouvernement est un assistant documentaire qui permet d'interroger en langage naturel un corpus de documents publics sénégalais : huit communiqués du Conseil des ministres (novembre 2025 – janvier 2026) et la note au public sur le budget 2026, soit 9 PDF et 95 pages. Le backend FastAPI combine recherche dense FAISS et lexicale BM25, génération ancrée avec citations de sources et refus hors corpus ; le frontend React affiche les réponses en streaming et les sources consultées. Le dépôt public fournit aussi un harnais d'évaluation du retrieval, des tests et un déploiement Docker.",
        context:
          "Projet personnel publié sur GitHub (branche main). Le corpus versionné dans Donnees/ contient 9 PDF — huit communiqués du Conseil des ministres de novembre 2025 à janvier 2026 et la note au public sur le budget 2026 — soit 95 pages. Aucune démo en ligne n'est publiée et le dépôt ne déclare pas de licence à ce jour.",
        contribution:
          "Conception et développement du projet : backend FastAPI (ingestion PyMuPDF, index FAISS + BM25, fusion RRF, orchestration RAG, streaming SSE, historique multi-tour), frontend React/TypeScript, harnais d'évaluation du retrieval, tests pytest, Docker et CI GitHub Actions.",
        approach: [
          "Corpus : 9 PDF (8 communiqués du Conseil des ministres de novembre 2025 à janvier 2026 et la note au public sur le budget 2026), soit 95 pages.",
          "Ingestion hors ligne : extraction PyMuPDF, nettoyage des en-têtes et pieds répétitifs, découpage récursif (300 mots, chevauchement de 45) et enrichissement des chunks avec titre, date, type et page.",
          "Recherche hybride : embeddings gemini-embedding-001 dans FAISS (cosinus) et BM25, fusionnés par Reciprocal Rank Fusion, avec seuil de pertinence pour refuser les questions hors corpus.",
          "Génération ancrée : Gemini 2.5 Flash, température 0, prompt strict avec citations [n] et cartes de sources (document, page, extrait, score).",
          "Multi-tour : historique en mémoire avec TTL et réécriture heuristique des questions courtes (par exemple « Et pour l'Intérieur ? ») ; streaming SSE avec événements sources, token, done et error.",
          "Frontend React 19 et TypeScript : rendu Markdown assaini, questions suggérées, bouton d'arrêt, nouvelle conversation, badge d'état /ready et interface responsive ; Docker Compose (API non-root et nginx) et CI GitHub Actions.",
          "Évaluation : golden set de 14 questions de référence et 3 questions hors domaine ; métriques Recall@1/3/5 et MRR.",
        ],
        stack: [
          "Python",
          "FastAPI",
          "PyMuPDF",
          "FAISS",
          "BM25",
          "Gemini",
          "React 19",
          "TypeScript",
          "Vite",
          "Docker",
          "GitHub Actions",
        ],
        results:
          "Le dépôt public contient le backend FastAPI, le frontend React, la configuration Docker et CI ainsi que le harnais d'évaluation ; aucune démo en ligne ni aucun résultat chiffré d'évaluation du retrieval ne sont publiés à ce jour.",
        limitations: [
          "Aucune démo en ligne : les captures du portfolio montrent l'interface locale avec un backend de démonstration simulé, sans clé API Gemini ; les réponses, sources et scores affichés ne proviennent pas d'appels réels à Gemini.",
          "Aucun résultat chiffré de Recall@k ou de MRR n'est publié dans le dépôt ; le harnais d'évaluation nécessite un index construit et une clé API.",
          "L'extraction linéaire des PDF avec PyMuPDF préserve le texte mais pas la structure des tableaux, ce qui limite certaines questions chiffrées.",
          "Historique des conversations en mémoire (non partagé entre workers ou redémarrages), sans authentification ni limitation de débit ; pas de reranker ni d'évaluation de la fidélité de génération.",
          "Corpus limité à 9 PDF (95 pages) et dépôt public sans licence explicite à ce jour.",
        ],
      },
      en: {
        title: "Government Chatbot — document assistant",
        tagline:
          "A RAG document assistant for asking questions in natural language about Council of Ministers communiqués and the 2026 budget note.",
        summary:
          "Chatbot-Gouvernement is a document assistant that lets users query a corpus of Senegalese public documents in natural language: eight Council of Ministers communiqués (November 2025 – January 2026) and the public note on the 2026 budget, 9 PDFs and 95 pages in total. The FastAPI backend combines dense FAISS retrieval with lexical BM25, grounded generation with source citations and out-of-corpus refusal; the React frontend streams answers and displays the retrieved sources. The public repository also provides a retrieval evaluation harness, tests and a Docker deployment.",
        context:
          "Personal project published on GitHub (main branch). The corpus versioned in Donnees/ contains 9 PDFs — eight Council of Ministers communiqués from November 2025 to January 2026 and the public note on the 2026 budget — 95 pages in total. No online demo is published and the repository declares no license to date.",
        contribution:
          "Designed and developed the project: FastAPI backend (PyMuPDF ingestion, FAISS + BM25 index, RRF fusion, RAG orchestration, SSE streaming, multi-turn history), React/TypeScript frontend, retrieval evaluation harness, pytest tests, Docker and GitHub Actions CI.",
        approach: [
          "Corpus: 9 PDFs (8 Council of Ministers communiqués from November 2025 to January 2026 and the public note on the 2026 budget), 95 pages in total.",
          "Offline ingestion: PyMuPDF extraction, repeated header/footer cleanup, recursive chunking (300 words, 45-word overlap) and chunk metadata enrichment with title, date, type and page.",
          "Hybrid retrieval: gemini-embedding-001 embeddings in FAISS (cosine) and BM25, merged with Reciprocal Rank Fusion, plus a relevance threshold to refuse out-of-corpus questions.",
          "Grounded generation: Gemini 2.5 Flash, temperature 0, strict prompt with [n] citations and source cards (document, page, excerpt, score).",
          "Multi-turn: in-memory history with TTL and heuristic rewrite of short follow-up questions (for example “Et pour l’Intérieur ?”); SSE streaming with sources, token, done and error events.",
          "React 19 and TypeScript frontend: sanitized Markdown rendering, suggested questions, stop button, new conversation, /ready status badge and responsive interface; Docker Compose (non-root API and nginx) and GitHub Actions CI.",
          "Evaluation: golden set of 14 reference questions and 3 out-of-domain questions; Recall@1/3/5 and MRR metrics.",
        ],
        stack: [
          "Python",
          "FastAPI",
          "PyMuPDF",
          "FAISS",
          "BM25",
          "Gemini",
          "React 19",
          "TypeScript",
          "Vite",
          "Docker",
          "GitHub Actions",
        ],
        results:
          "The public repository contains the FastAPI backend, React frontend, Docker and CI configuration and the evaluation harness; no online demo or numerical retrieval evaluation results are published to date.",
        limitations: [
          "No online demo: the portfolio screenshots show the local interface with a simulated demo backend and no Gemini API key; the displayed answers, sources and scores do not come from live Gemini calls.",
          "No numerical Recall@k or MRR results are published in the repository; the evaluation harness requires a built index and an API key.",
          "Linear PDF extraction with PyMuPDF preserves text but not table structure, which limits some numerical questions.",
          "Conversation history is kept in memory (not shared across workers or restarts), with no authentication or rate limiting; no reranker or generation-faithfulness evaluation.",
          "Corpus limited to 9 PDFs (95 pages) and the public repository has no explicit license to date.",
        ],
      },
      notice: {
        fr: "Projet personnel sans affiliation avec le Gouvernement du Sénégal. Les captures présentées proviennent d'une exécution locale avec un backend de démonstration simulé, sans clé API Gemini : les réponses affichées sont construites à partir des PDF du corpus avec des scores de pertinence simulés et ne sont pas les sorties d'un assistant officiel.",
        en: "Personal project not affiliated with the Government of Senegal. The screenshots come from a local run with a simulated demo backend and no Gemini API key: the displayed answers are built from the corpus PDFs with simulated relevance scores and are not outputs of an official assistant.",
      },
    },
    {
      slug: "professional-experience",
      type: "experience",
      order: 1,
      featured: false,
      status: ["confidential"],
      period: {
        fr: "24 mars – 31 décembre 2026 (fin prévue)",
        en: "March 24 – December 31, 2026 (expected end)",
      },
      domain: "Data Processing, Reporting & Digital Solutions",
      tags: ["PostgreSQL", "DuckDB", "Airflow", "Reflex", "Docker", "Keycloak"],
      filters: [],
      links: [],
      confidential: true,
      fr: {
        title: "Stagiaire — Données & Reporting",
        tagline: "Activités de données et de reporting dans un cadre professionnel confidentiel.",
        summary:
          "Depuis le 24 mars 2026, j'effectue un stage dans le domaine du traitement de données, du reporting et des solutions numériques. Les missions détaillées et le nom de l'organisation restent confidentiels.",
        context:
          "Expérience professionnelle anonymisée. Organisation, projet et architecture non divulgués.",
        contribution: [
          "Travail sur des bases de données relationnelles.",
          "Préparation et traitement de données.",
          "Suivi d'indicateurs et production de reporting.",
          "Participation à la conception d'une solution interne de suivi et d'évaluation.",
        ],
        approach: [
          "Automatisation d'un reporting hebdomadaire auparavant réalisé manuellement par le superviseur.",
          "Mise à jour et suivi du statut via un DAG Airflow, avec un cycle de traitement cible de 12 heures.",
        ],
        stack: ["PostgreSQL", "DuckDB", "Reflex", "Airflow", "Docker", "Keycloak"],
        results:
          "Un pipeline de reporting automatisé et un suivi de statut via Airflow ont été conçus ; le cycle de traitement cible est de 12 heures.",
        limitations: [
          "Cette entrée est volontairement incomplète.",
          "Le statut de déploiement en production n'est pas divulgué.",
          "Aucun nom d'organisation, de projet ou d'outil interne identifiant n'est publié.",
        ],
      },
      en: {
        title: "Data Intern — Data & Reporting",
        tagline: "Data and reporting activities in a confidential professional context.",
        summary:
          "Since March 24, 2026, I have been interning in data processing, reporting and digital solutions. The detailed missions and the organization name remain confidential.",
        context:
          "Anonymized professional experience. Organization, project and architecture are not disclosed.",
        contribution: [
          "Work on relational databases.",
          "Data preparation and processing.",
          "Indicator tracking and reporting.",
          "Participation in the design of an internal monitoring and evaluation solution.",
        ],
        approach: [
          "Automation of a weekly report previously prepared manually by the supervisor.",
          "Status updates and tracking through an Airflow DAG, with a target processing cycle of 12 hours.",
        ],
        stack: ["PostgreSQL", "DuckDB", "Reflex", "Airflow", "Docker", "Keycloak"],
        results:
          "An automated reporting pipeline and Airflow-based status tracking were designed; the target processing cycle is 12 hours.",
        limitations: [
          "This entry is intentionally incomplete.",
          "Production deployment status is not disclosed.",
          "No organization, project or identifying internal tool name is published. Only generic tools are mentioned.",
        ],
      },
    },
    {
      slug: "sar-business-intelligence",
      type: "experience",
      order: 2,
      featured: true,
      status: ["professional"],
      period: {
        fr: "4 – 29 août 2025 · 1 mois",
        en: "August 4–29, 2025 · 1 month",
      },
      domain: "Business Intelligence — Oil & Gas",
      tags: ["Power BI", "SAP Analytics Cloud", "BI"],
      filters: [],
      links: [],
      fr: {
        title: "Stagiaire — Business Intelligence, SAR",
        tagline: "Une première immersion professionnelle dans la Business Intelligence.",
        summary:
          "Du 4 au 29 août 2025, j'ai effectué un stage d'un mois à la Société Africaine de Raffinage (SAR), acteur principal du raffinage au Sénégal. J'ai découvert l'environnement de la Business Intelligence, utilisé Microsoft Power BI et SAP Analytics Cloud, et réalisé une étude comparative entre les deux plateformes.",
        context: "Stage d'un mois, en août 2025, dans le secteur Oil & Gas.",
        contribution: [
          "Découverte de l'environnement professionnel de la Business Intelligence.",
          "Familiarisation avec les concepts, les terminologies et les usages de la BI en entreprise.",
          "Utilisation de Microsoft Power BI et de SAP Analytics Cloud.",
          "Réalisation d'une étude comparative entre les deux plateformes, sous forme de document interne.",
          "Découverte de l'environnement industriel Oil & Gas à travers la SAR.",
        ],
        approach: [
          "Étude comparative réalisée dans un cadre d'apprentissage.",
          "Les critères détaillés et les conclusions ne sont pas publics.",
          "Le livrable est un document interne.",
        ],
        stack: ["Microsoft Power BI", "SAP Analytics Cloud", "Business Intelligence", "Data Visualization"],
        results: "Une étude comparative a été produite sous forme de document interne ; son contenu n'est pas public.",
        limitations: [
          "Stage d'un mois : découverte et analyse comparative, pas expertise avancée.",
          "Aucune solution BI en production ni tableau de bord opérationnel revendiqué.",
          "Maîtrise non exhaustive des deux plateformes.",
        ],
      },
      en: {
        title: "Business Intelligence Intern, SAR",
        tagline: "A first professional immersion in Business Intelligence.",
        summary:
          "From August 4 to 29, 2025, I completed a one-month internship at Société Africaine de Raffinage (SAR), a leading refining company in Senegal. I discovered the Business Intelligence environment, used Microsoft Power BI and SAP Analytics Cloud, and carried out a comparative study between the two platforms.",
        context: "One-month internship in August 2025, in the Oil & Gas sector.",
        contribution: [
          "Discovering the professional Business Intelligence environment.",
          "Becoming familiar with BI concepts, terminology and practices in a company.",
          "Using Microsoft Power BI and SAP Analytics Cloud.",
          "Carrying out a comparative study between the two platforms, delivered as an internal document.",
          "Discovering the industrial Oil & Gas environment through SAR.",
        ],
        approach: [
          "Comparative study carried out in a learning context.",
          "The detailed criteria and conclusions are not public.",
          "The deliverable is an internal document.",
        ],
        stack: ["Microsoft Power BI", "SAP Analytics Cloud", "Business Intelligence", "Data Visualization"],
        results: "A comparative study was produced as an internal document; its content is not public.",
        limitations: [
          "One-month internship: discovery and comparative analysis, not advanced expertise.",
          "No production BI solution or operational dashboard claimed.",
          "Non-exhaustive mastery of both platforms.",
        ],
      },
    },
    {
      slug: "research-interests",
      type: "research",
      order: 6,
      featured: false,
      status: ["research"],
      year: "2026",
      filters: ["health", "ai", "data"],
      tags: ["Santé", "IA", "Épidémiologie"],
      links: [],
      notice: {
        fr: "Page en construction. Aucun travail de recherche, publication ou affiliation n'est revendiqué à ce jour ; les éléments ci-dessous sont des orientations.",
        en: "Page under construction. No research work, publication or affiliation is claimed yet; the elements below are future directions.",
      },
      fr: {
        title: "Intérêts de recherche",
        tagline: "Santé computationnelle, santé publique, épidémiologie, IA en santé et science des données de santé.",
        summary:
          "Ces centres d'intérêt et orientations futures guident ma formation et mes projets. Ils ne constituent pas un programme de recherche publié.",
        context:
          "Positionnement professionnel et académique. Aucune publication, thèse ou affiliation de recherche à ce jour.",
        contribution:
          "Il s'agit de centres d'intérêt et d'orientations futures, pas d'une contribution scientifique revendiquée.",
        approach: [
          "Analyse et visualisation de données de santé.",
          "Indicateurs de surveillance et de santé publique.",
          "Intelligence artificielle appliquée à la santé, avec attention aux limites et à l'interprétabilité.",
          "Science des données de santé : structuration, qualité et exploitation des données.",
          "Directions envisagées : Master, collaboration de recherche, doctorat.",
        ],
        stack: ["R", "R Shiny", "Python", "scikit-learn", "TensorFlow/Keras"],
        results: null,
        limitations: [
          "Aucune production scientifique à ce jour.",
          "Ces intérêts ne doivent pas être lus comme une expertise établie.",
        ],
      },
      en: {
        title: "Research Interests",
        tagline: "Computational health, public health, epidemiology, AI in healthcare and health data science.",
        summary:
          "These interests and future directions guide my training and projects. They are not a published research program.",
        context:
          "Professional and academic positioning. No publication, thesis or research affiliation to date.",
        contribution:
          "These are areas of interest and future directions, not a claimed scientific contribution.",
        approach: [
          "Health data analysis and visualization.",
          "Public health and surveillance indicators.",
          "Artificial intelligence applied to health, with attention to limitations and interpretability.",
          "Health data science: structuring, quality and use of health data.",
          "Intended directions: Master's degree, research collaboration, PhD.",
        ],
        stack: ["R", "R Shiny", "Python", "scikit-learn", "TensorFlow/Keras"],
        results: null,
        limitations: [
          "No scientific output yet.",
          "These interests should not be read as established expertise.",
        ],
      },
    },
  ],
};
