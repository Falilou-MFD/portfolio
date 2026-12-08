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
  lastUpdated: "2026-12-08",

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
      selectedWork: "Projets sélectionnés",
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
        "Parcours, expériences, compétences et projets sélectionnés. La version en ligne est volontairement anonymisée pour l'expérience 2026.",
      cvNote:
        "Le PDF original n'est pas publié : il contient des informations couvertes par la confidentialité. L'impression du navigateur permet d'enregistrer cette page en PDF.",
      myContribution: "Ma contribution",
      projectStack: "Stack du projet",
      verifiedStack: "Technologies vérifiées",
      technologies: "Technologies",
      approach: "Démarche",
      context: "Contexte",
      results: "Résultats",
      limitations: "Limites",
      links: "Liens",
      status: "Statut",
      year: "Année",
      updated: "Mis à jour le",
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
      selectedProjects: "Projets sélectionnés",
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
      selectedWork: "Selected work",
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
        "Background, experience, skills and selected projects. This online version is intentionally anonymized for the 2026 experience.",
      cvNote:
        "The original PDF is not published because it contains confidential information. Use your browser's print dialog to save this page as a PDF.",
      myContribution: "My contribution",
      projectStack: "Project stack",
      verifiedStack: "Verified stack",
      technologies: "Technologies",
      approach: "Approach",
      context: "Context",
      results: "Results",
      limitations: "Limitations",
      links: "Links",
      status: "Status",
      year: "Year",
      updated: "Updated",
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
      selectedProjects: "Selected projects",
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
      links: [{ label: "GitHub", url: "https://github.com/Falilou-MFD/SangConnect" }],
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
      tags: ["Python", "ML", "Hugging Face"],
      links: [
        { label: "Hugging Face", url: "https://huggingface.co/Falilou-MFD" },
        { label: "ECG (GitHub)", url: "https://github.com/Falilou-MFD/projet_ecg" },
      ],
      fr: {
        title: "Data Lab",
        tagline: "Expérimentations en analyse de données et machine learning.",
        summary:
          "Data Lab rassemble mes expérimentations Python : préparation des données, entraînement, sérialisation, interfaces Gradio et publication de démonstrations sur Hugging Face.",
        context:
          "Travaux personnels et guidés menés entre 2025 et 2026. Les jeux de données proviennent de l'enseignant, de Kaggle ou ont été générés ; aucune licence n'est documentée.",
        contribution:
          "Expérimentations réalisées individuellement ; certains travaux étaient guidés.",
        approach: [
          "Prédiction du prix de vente d'un véhicule : forêt aléatoire et prédiction par CSV.",
          "État neuf/occasion d'un véhicule : classification XGBoost.",
          "Indice de performance d'un élève : régression XGBoost.",
          "Segmentation de vendeurs en ligne : KMeans, PCA et score de silhouette.",
          "Classification d'images ECG : projet académique avec EfficientNetB0, non finalisé, sans résultat publié.",
        ],
        stack: ["Python", "pandas", "scikit-learn", "XGBoost", "joblib", "Gradio", "Plotly", "NumPy", "TensorFlow/Keras", "OpenCV"],
        results: null,
        limitations: [
          "Aucun rapport d'évaluation chiffré n'est publié.",
          "Certains jeux de données n'ont pas de licence documentée.",
          "Les démonstrations utilisent l'offre gratuite Hugging Face : mise en veille et démarrage à froid.",
          "Le projet ECG est un exercice académique incomplet, pas un dispositif médical.",
        ],
      },
      en: {
        title: "Data Lab",
        tagline: "Data analysis and machine learning experiments.",
        summary:
          "Data Lab gathers my Python experiments: data preparation, training, serialization, Gradio interfaces and published Hugging Face demos.",
        context:
          "Personal and guided work from 2025 to 2026. Datasets came from the instructor, Kaggle or were generated; no license is documented.",
        contribution:
          "Experiments carried out individually; some work was guided.",
        approach: [
          "Used car price prediction: random forest and CSV batch prediction.",
          "Vehicle condition (new/used): XGBoost classification.",
          "Student performance index: XGBoost regression.",
          "Online seller segmentation: KMeans, PCA and silhouette score.",
          "ECG image classification: academic project with EfficientNetB0, unfinished, no published result.",
        ],
        stack: ["Python", "pandas", "scikit-learn", "XGBoost", "joblib", "Gradio", "Plotly", "NumPy", "TensorFlow/Keras", "OpenCV"],
        results: null,
        limitations: [
          "No quantitative evaluation report is published.",
          "Some datasets have no documented license.",
          "Demos use the free Hugging Face tier: sleep mode and cold starts.",
          "The ECG project is an unfinished academic exercise, not a medical device.",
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
      links: [],
      fr: {
        title: "Tableau de bord de suivi de la COVID-19",
        tagline: "Un projet académique de visualisation avec R et R Shiny.",
        summary:
          "Tableau de bord interactif développé avec R et R Shiny dans le cadre d'un projet académique individuel de Licence 1, destiné au suivi d'indicateurs liés à la COVID-19. Le projet est terminé et n'est pas encore redéployé en ligne.",
        context:
          "Projet académique individuel, Licence 1, examen de langage R. Le jeu de données a été fourni dans le cadre du cours.",
        contribution: "Travail individuel : conception et développement de l'application R Shiny.",
        approach: [
          "Application R Shiny organisée autour d'indicateurs et de visualisations interactives.",
          "Packages utilisés : ggplot2, dplyr, leaflet, plotly et shinydashboard, entre autres.",
        ],
        stack: ["R", "R Shiny", "ggplot2", "dplyr", "leaflet", "plotly", "shinydashboard"],
        results: null,
        limitations: [
          "Projet non déployé en production.",
          "Lien de démonstration à rétablir.",
          "Liste détaillée des indicateurs non publiée.",
        ],
      },
      en: {
        title: "COVID-19 Monitoring Dashboard",
        tagline: "An academic data visualization project built with R and R Shiny.",
        summary:
          "An interactive dashboard developed with R and R Shiny for an individual first-year academic project, designed to monitor COVID-19-related indicators. The project is complete and is not yet redeployed online.",
        context:
          "Individual academic project, first year of university, R language exam. The dataset was provided as part of the course.",
        contribution: "Individual work: design and development of the R Shiny application.",
        approach: [
          "An R Shiny application organized around indicators and interactive visualizations.",
          "Packages used include ggplot2, dplyr, leaflet, plotly and shinydashboard, among others.",
        ],
        stack: ["R", "R Shiny", "ggplot2", "dplyr", "leaflet", "plotly", "shinydashboard"],
        results: null,
        limitations: [
          "Not deployed in production.",
          "Demo link to be restored.",
          "Detailed list of indicators not published.",
        ],
      },
    },
    {
      slug: "hifz",
      type: "project",
      order: 5,
      featured: false,
      status: ["in-progress"],
      year: null,
      filters: ["mobile"],
      tags: ["Flutter", "Mobile", "Coran"],
      links: [],
      fr: {
        title: "Hifz",
        tagline: "Une application mobile personnelle pour apprendre, réviser et réciter le Coran.",
        summary:
          "Hifz est une application mobile personnelle réalisée avec Flutter. La version actuelle permet de lire et d'écouter le Coran. Le projet est en cours et n'a pas de version publique.",
        context: "Projet personnel, démarré il y a environ deux mois, sans feuille de route formalisée.",
        contribution: "Conception et développement en solo.",
        approach: ["Lecture du Coran.", "Écoute audio du Coran."],
        stack: ["Flutter"],
        results: null,
        limitations: [
          "Application non publiée.",
          "Versions Flutter/Dart et packages non figées.",
          "Roadmap non définie.",
        ],
      },
      en: {
        title: "Hifz",
        tagline: "A personal mobile app to learn, review and recite the Quran.",
        summary:
          "Hifz is a personal mobile app built with Flutter. The current version lets users read and listen to the Quran. The project is in progress and has no public release.",
        context: "Personal project started about two months ago, without a formal roadmap.",
        contribution: "Solo design and development.",
        approach: ["Quran reading.", "Quran audio listening."],
        stack: ["Flutter"],
        results: null,
        limitations: [
          "Unpublished application.",
          "Flutter/Dart versions and packages are not fixed.",
          "No roadmap defined.",
        ],
      },
    },
    {
      slug: "professional-experience",
      type: "experience",
      order: 1,
      featured: false,
      status: ["confidential"],
      period: "24 mars – 31 décembre 2026 (fin prévue)",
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
      period: "4 – 29 août 2025 · 1 mois",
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
