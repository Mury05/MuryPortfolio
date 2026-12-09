export const PROFILE = {
  fullName: 'B. Murielle Odilone Bokossa',
  displayName: 'Murielle Bokossa',
  monogram: 'MB',
  location: {
    fr: 'Godomey, Abomey-Calavi / Cotonou, Bénin',
    en: 'Godomey, Abomey-Calavi / Cotonou, Benin',
  },
  timezone: 'UTC+1',
  email: 'murielle.bokossa05@gmail.com',
  phone: '+229 01 53 53 70 02',
  phoneHref: 'tel:+2290153537002',
  github: 'https://github.com/mury05',
  githubHandle: '@mury05',
  // Renseigner l'URL LinkedIn réelle dès qu'elle est disponible
  linkedin: null,
  // Placer le fichier CV PDF dans public/cv/CV_Murielle_Bokossa.pdf et définir '/cv/CV_Murielle_Bokossa.pdf'
  cvUrl: null,
  // Placer une photo portrait professionnelle dans public/images/profile.jpg et définir '/images/profile.jpg'
  portraitUrl: null,
  emailjs: {
    publicKey: 'tzObcsmOwHvPy6Rhp',
    serviceId: 'service_4h8g7vb',
    templateId: 'template_seyjkzn',
  },
}

export const COPY = {
  fr: {
    nav: {
      about: 'À propos',
      expertise: 'Expertise',
      experience: 'Expériences',
      projects: 'Projets',
      credentials: 'Parcours',
      contact: 'Me contacter',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
      skipToContent: 'Aller au contenu principal',
    },
    hero: {
      availability: 'Disponible pour collaborations & freelance',
      eyebrow: 'Développeuse Full-Stack & DevOps · Bénin',
      headlineLead: 'Je conçois des applications web fiables,',
      headlineAccent: 'sécurisées et pensées pour le métier.',
      subheadline:
        "Diplômée Major de promotion (1re/70) en Informatique de Gestion à l'UAC-ENEAM et Développeuse Junior chez Vipp Digital Services. J'allie développement Full-Stack, automatisation CI/CD et rigueur analytique.",
      ctaProjects: 'Explorer les projets',
      ctaContact: 'Démarrer un échange',
      ctaCvReady: 'Télécharger le CV',
      ctaCvRequest: 'Demander le CV (PDF)',
      proofTitle: 'Repères vérifiés',
      proofItems: [
        { label: 'Poste actuel', value: 'Vipp Digital Services · Temps plein' },
        { label: 'Académique', value: 'Major UAC-ENEAM · 15,65/20 (1re/70)' },
        { label: 'Distinction', value: '1er Prix Hackathon Fantasma 2025' },
        { label: 'Certifications', value: 'IBM DevOps · ASIN AppSec · EF SET C1' },
      ],
      portraitSlotHint: 'Emplacement photo portrait (à ajouter)',
    },
    about: {
      sectionIndex: '01',
      sectionTitle: 'À propos & Méthodologie',
      lead: "Du besoin métier au déploiement automatisé, avec un souci constant de clarté et de sécurité.",
      paragraphs: [
        "Formée à l'analyse informatique, à la programmation et à la gestion à l'UAC-ENEAM (Major de promotion 2024), j'aborde chaque projet technique par sa finalité opérationnelle : comprendre les flux métier, modéliser des données cohérentes et livrer des interfaces utilisables sans friction.",
        "Chez Vipp Digital Services, je conçois et maintiens des outils internes critiques pour les équipes commerciales et l'automatisation des processus. Parallèlement, je m'investis dans une communauté de veille technologique (IA générative, cybersécurité, big data) afin de garder mes pratiques à jour.",
      ],
      methodologyTitle: 'Approche d’ingénierie',
      methodology: [
        {
          step: '01',
          title: 'Analyse & Cadrage métier',
          desc: "Compréhension des contraintes opérationnelles, modélisation relationnelle et définition d'un périmètre clair avant d'écrire la première ligne de code.",
        },
        {
          step: '02',
          title: 'Architecture & Sécurité',
          desc: 'Conception modulaire front-end/back-end intégrant dès le départ les contre-mesures OWASP (XSS, injections SQL, CSRF).',
        },
        {
          step: '03',
          title: 'Développement maintenable',
          desc: 'Code lisible, structuré et testé, adapté aux équipes agiles et à la pérennité des outils internes.',
        },
        {
          step: '04',
          title: 'Automatisation & CI/CD',
          desc: "Intégration de workflows GitHub Actions, optimisation algorithmique et suivi de la qualité jusqu'au déploiement.",
        },
      ],
    },
    expertise: {
      sectionIndex: '02',
      sectionTitle: 'Expertise technique',
      lead: "Un socle polyvalent Web, Mobile, Données et DevOps — structuré par domaines d'intervention.",
      domains: [
        {
          id: 'frontend',
          title: 'Frontend & Mobile',
          summary: 'Interfaces réactives, accessibles et applications cross-platform.',
          items: [
            'JavaScript / TypeScript',
            'React & Next.js',
            'Vue.js & Nuxt',
            'Angular',
            'React Native',
            'Dart / Flutter',
            'Figma & Canva',
          ],
        },
        {
          id: 'backend',
          title: 'Backend & APIs',
          summary: 'Services métier, APIs REST et logique serveur robuste.',
          items: [
            'Python (Django, FastAPI)',
            'Node.js (Express.js, AdonisJS)',
            'PHP (Laravel)',
            'Java (Spring Boot)',
            'Go (Gin)',
          ],
        },
        {
          id: 'data',
          title: 'Bases de données & Data',
          summary: 'Modélisation relationnelle, NoSQL et exploitation analytique.',
          items: [
            'SQL & PostgreSQL',
            'Oracle',
            'MongoDB',
            'Analyse de données (Python)',
            'Bases IA / Machine Learning',
          ],
        },
        {
          id: 'devops',
          title: 'DevOps & Sécurité Web',
          summary: 'Automatisation des livraisons et durcissement applicatif.',
          items: [
            'Git, GitHub & GitLab',
            'CI/CD (GitHub Actions)',
            'Sécurité OWASP',
            'Prévention XSS, SQLi & CSRF',
            'Administration système de base',
          ],
        },
        {
          id: 'business',
          title: 'Gestion, Outils & Langues',
          summary: 'Double culture technique et gestion pour dialoguer avec les équipes métier.',
          items: [
            'Jira & travail Agile',
            'Comptabilité & contrôle de gestion',
            'Analyse financière de base',
            'Français C1 · Anglais C1 (EF SET)',
            'Fon (Langue maternelle)',
          ],
        },
      ],
    },
    experience: {
      sectionIndex: '03',
      sectionTitle: 'Expériences professionnelles',
      lead: 'Une progression continue en entreprise, de la maintenance système à la conception d’outils internes en production.',
      items: [
        {
          company: 'Vipp Digital Services (Vipp Interstis)',
          role: 'Développeur Junior — Temps plein',
          period: 'Septembre 2024 – Présent',
          location: 'Cotonou, Bénin',
          context:
            'Conception et développement d’outils internes dédiés à l’optimisation des processus commerciaux et opérationnels.',
          highlights: [
            'Développement d’une application de suivi des performances des équipes commerciales.',
            'Création d’un outil d’automatisation de scripts internes et de plusieurs applications métier.',
            'Mise en pratique du développement collaboratif, de l’optimisation d’algorithmes, de la sécurité web, de l’analyse de données et du CI/CD via GitHub Actions.',
          ],
          stack: ['Full-Stack', 'CI/CD', 'GitHub Actions', 'Sécurité Web', 'Analyse de données'],
        },
        {
          company: 'Nextmux S.A.S',
          role: 'Développeur Stagiaire — Analyse Informatique & Programmation',
          period: 'Mars 2024 – Juin 2024 (3 mois)',
          location: 'Cotonou, Bénin',
          context:
            'Développement de modules front-end et back-end pour des applications web en environnement agile.',
          highlights: [
            'Contribution à une plateforme d’organisation de concours d’innovation (sujet de mémoire de Licence).',
            'Développement d’outils internes de gestion avec intégration web et bases de données.',
            'Pratique du travail en équipe agile et des fondamentaux DevOps.',
          ],
          stack: ['Front-end', 'Back-end', 'Bases de données', 'Agile', 'DevOps'],
        },
        {
          company: 'SoBAPS S.A',
          role: 'Développeur Stagiaire — Développement & Maintenance',
          period: 'Juin 2023 – Août 2023 (2 mois)',
          location: 'Cotonou, Bénin',
          context:
            'Participation à la conception d’une plateforme interne et à la maintenance du parc informatique.',
          highlights: [
            'Conception et déploiement en interne d’une plateforme de gestion et de suivi des stagiaires.',
            'Support technique interne, administration système, gestion de bases de données, dépannage matériel et bases en cybersécurité.',
          ],
          stack: ['Admin Système', 'Bases de données', 'Cybersécurité', 'Support IT'],
        },
      ],
    },
    projects: {
      sectionIndex: '04',
      sectionTitle: 'Projets sélectionnés',
      lead: 'Des réalisations concrètes — du prototype primé en hackathon aux outils métier déployés en entreprise.',
      filters: [
        { id: 'all', label: 'Tous' },
        { id: 'web', label: 'Applications Web' },
        { id: 'internal', label: 'Outils Internes' },
        { id: 'automation', label: 'Automatisation' },
      ],
      viewCaseStudy: 'Voir l’étude de cas',
      liveDemo: 'Démo en ligne',
      featuredBadge: 'Projet phare · 1er Prix',
      confidentialBadge: 'Projet interne (confidentiel)',
      modal: {
        close: 'Fermer',
        problem: 'Problématique',
        solution: 'Solution & Architecture',
        role: 'Rôle & Contribution',
        features: 'Fonctionnalités clés',
        results: 'Résultats & Validation',
        stack: 'Technologies & Pratiques',
        mediaNote: 'Visuels & dépôt',
        mediaMissing:
          'Captures d’écran et lien GitHub non publiés pour ce projet (code interne ou en attente d’ajout).',
      },
      items: [
        {
          id: 'iw3-event-manager',
          category: 'web',
          featured: true,
          title: 'IW3 Event Manager',
          subtitle: 'Hackathon « Fantasma » · Impact Web (Juil.–Août 2025)',
          summary:
            'Application web complète de gestion d’événements conçue en équipe pluridisciplinaire et lauréate du 1er prix du jury.',
          badge: '1er Prix Hackathon',
          liveUrl: 'https://iw3-event-manager.vercel.app/',
          githubUrl: null,
          problem:
            'Les organisateurs d’événements locaux manquent souvent d’un outil unifié reliant la promotion, l’inscription en ligne, le suivi des paiements et le contrôle fluide des entrées le jour J.',
          solution:
            'Conception et déploiement d’un prototype web fonctionnel centralisant tout le cycle de vie d’un événement, de la page de promotion jusqu’au scan sur place.',
          role:
            'Projet d’équipe pluridisciplinaire : développement de l’interface utilisateur en front-end, contribution au back-end, réalisation des tests, validation technique du prototype et présentation du pitch final devant le jury.',
          features: [
            'Pages de promotion et d’inscription en ligne',
            'Billetterie numérique et suivi des paiements',
            'Système de check-in rapide via QR Code',
          ],
          results:
            'Lauréat du 1er Prix du Hackathon « Fantasma » pour la pertinence de la solution, sa qualité technique et son potentiel d’adoption. Déployé en ligne sur Vercel.',
          stack: ['Full-Stack Web', 'UI Front-end', 'Back-end', 'QR Code Check-in', 'Vercel'],
        },
        {
          id: 'sales-performance-tracker',
          category: 'internal',
          featured: false,
          title: 'Suivi des Performances Commerciales',
          subtitle: 'Vipp Digital Services · 2024 – Présent',
          summary:
            'Application interne conçue pour suivre l’activité des équipes commerciales et fiabiliser l’analyse des données métier.',
          badge: 'En production interne',
          liveUrl: null,
          githubUrl: null,
          problem:
            'Centraliser le suivi des performances commerciales afin d’optimiser les processus internes et faciliter l’aide à la décision.',
          solution:
            'Conception et développement d’une application web interne structurée autour de l’analyse de données et du suivi opérationnel des équipes.',
          role:
            'Conception et développement Full-Stack au sein de l’équipe technique de Vipp Digital Services.',
          features: [
            'Suivi structuré des indicateurs commerciaux',
            'Tableaux de bord pour l’analyse de données',
            'Sécurisation des accès et des flux applicatifs',
          ],
          results:
            'Outil utilisé en interne pour le pilotage des processus commerciaux (métriques chiffrées confidentielles).',
          stack: ['Full-Stack', 'Analyse de données', 'Sécurité Web'],
        },
        {
          id: 'script-automation-tool',
          category: 'automation',
          featured: false,
          title: 'Outil d’Automatisation de Scripts',
          subtitle: 'Vipp Digital Services · 2024 – Présent',
          summary:
            'Utilitaire interne d’automatisation de scripts récurrents intégrant optimisation algorithmique et workflows CI/CD.',
          badge: 'DevOps & Automatisation',
          liveUrl: null,
          githubUrl: null,
          problem:
            'Réduire les manipulations manuelles répétitives sur les scripts internes et fiabiliser l’exécution des workflows techniques.',
          solution:
            'Développement d’un outil d’automatisation couplé à l’optimisation des algorithmes de traitement et à des pipelines CI/CD sous GitHub Actions.',
          role:
            'Développement, optimisation algorithmique et mise en place de l’intégration continue.',
          features: [
            'Exécution automatisée de scripts internes',
            'Optimisation des temps de traitement algorithmique',
            'Intégration de pipelines CI/CD via GitHub Actions',
          ],
          results:
            'Fiabilisation des workflows internes et standardisation des pratiques DevOps au sein des projets.',
          stack: ['CI/CD', 'GitHub Actions', 'Optimisation d’algorithmes', 'Automatisation'],
        },
        {
          id: 'innovation-competition-platform',
          category: 'web',
          featured: false,
          title: 'Plateforme de Concours d’Innovation',
          subtitle: 'Mémoire de Licence & Nextmux S.A.S · 2024',
          summary:
            'Plateforme web dédiée à l’organisation et à la gestion de concours d’innovation, développée dans le cadre du mémoire de Licence.',
          badge: 'Mémoire · 15,65/20',
          liveUrl: null,
          githubUrl: null,
          problem:
            'Structurer la soumission, le suivi et l’organisation de concours d’innovation au sein d’une interface web centralisée.',
          solution:
            'Développement de modules front-end et back-end reliés à une base de données relationnelle, dans un cadre de travail agile.',
          role:
            'Développeur Stagiaire en Analyse Informatique et Programmation chez Nextmux S.A.S et auteure du mémoire associé.',
          features: [
            'Modules front-end et back-end dédiés aux concours',
            'Modélisation et gestion de bases de données',
            'Intégration web responsive',
          ],
          results:
            'Projet validé dans le cadre du mémoire de Licence en Informatique de Gestion (moyenne générale 15,65/20 — Major de promotion).',
          stack: ['Front-end', 'Back-end', 'Bases de données', 'Agile'],
        },
        {
          id: 'intern-management-platform',
          category: 'internal',
          featured: false,
          title: 'Plateforme de Gestion des Stagiaires',
          subtitle: 'SoBAPS S.A · Juin – Août 2023',
          summary:
            'Outil interne conçu et déployé pour centraliser le suivi des stagiaires et appuyer le support technique.',
          badge: 'Déployé en interne',
          liveUrl: null,
          githubUrl: null,
          problem:
            'Suivre les parcours et informations des stagiaires au sein de l’entreprise via un outil dédié.',
          solution:
            'Participation à la conception et au déploiement d’une application interne adossée à une base de données et à l’administration système.',
          role:
            'Développeur Stagiaire en Développement et Maintenance : conception, déploiement et support technique interne.',
          features: [
            'Enregistrement et suivi des stagiaires',
            'Gestion de base de données interne',
            'Déploiement et maintenance sur l’environnement interne',
          ],
          results:
            'Outil déployé en interne chez SoBAPS S.A.',
          stack: ['Développement Web', 'Bases de données', 'Administration système'],
        },
      ],
    },
    credentials: {
      sectionIndex: '05',
      sectionTitle: 'Formation, Distinctions & Certifications',
      lead: 'Un parcours académique d’excellence complété par des certifications reconnues en DevOps, sécurité web et anglais.',
      educationTitle: 'Formation & Distinctions',
      education: [
        {
          title: 'Licence en Informatique de Gestion',
          subtitle: 'Spécialité Analyse Informatique et Programmation',
          org: "École Nationale d'Économie Appliquée et de Management (UAC-ENEAM), Cotonou",
          period: '2021 – 2024',
          details: [
            'Moyenne de fin de formation : 15,65 / 20 — Mention Bien.',
            'Major de promotion : classée 1re sur 70 étudiants (Attestation de rang délivrée en 2026).',
            'Mémoire : Mise en place d’une plateforme d’organisation de concours d’innovation.',
          ],
        },
        {
          title: '1er Prix — Hackathon « Fantasma »',
          subtitle: 'Équipe gagnante · IW3 Event Manager',
          org: 'Impact Web, Cotonou (Bénin)',
          period: 'Juillet – Août 2025',
          details: [
            'Conception, tests, validation technique et pitch final devant le jury.',
            'Récompensé pour la pertinence de la solution, la qualité technique et le potentiel d’adoption.',
          ],
        },
        {
          title: 'Communauté de Veille Technologique & Lecture Professionnelle',
          subtitle: 'Membre active',
          org: 'Cercle étudiant & pairs',
          period: '2024 – Présent',
          details: [
            'Sessions de lecture et partage sur l’IA générative, la data science, la cybersécurité, le big data et le développement logiciel.',
            'Rédaction de synthèses et vulgarisation auprès des pairs.',
          ],
        },
      ],
      certificationsTitle: 'Certifications vérifiées',
      certifications: [
        {
          title: 'Introduction to DevOps',
          issuer: 'IBM (via Coursera)',
          year: '2025',
          detail:
            'Encadré par John J. Rofrano (Senior Technical Staff Member & DevOps Champion, IBM T.J. Watson Research Center).',
          url: null,
        },
        {
          title: 'Attestation sur la sécurité des applications web',
          issuer: 'ASIN — Agence Nationale des Systèmes d’Information et du Numérique (Bénin)',
          year: '2024',
          detail:
            'Analyse des vulnérabilités, évaluation des risques et mise en œuvre de contre-mesures (XSS, injections SQL, CSRF, etc.).',
          url: null,
        },
        {
          title: 'EF SET English Certificate — C1 Advanced',
          issuer: 'EF Standard English Test',
          year: '2024',
          detail:
            'Maîtrise avancée de l’anglais technique et professionnel (C1), en complément du français (C1) et du fon (langue maternelle).',
          url: null,
        },
      ],
    },
    contact: {
      sectionIndex: '06',
      sectionTitle: 'Contact & Collaboration',
      lead: 'Un projet web ou mobile, un besoin d’automatisation DevOps ou une opportunité d’équipe ? Échangeons.',
      directTitle: 'Coordonnées directes',
      copyEmail: 'Copier',
      copiedEmail: 'Copié',
      linkedinPlaceholder: 'LinkedIn — lien à ajouter prochainement',
      form: {
        title: 'Envoyer un message',
        name: 'Nom complet',
        namePlaceholder: 'Votre nom ou organisation',
        email: 'Adresse e-mail',
        emailPlaceholder: 'vous@exemple.com',
        subject: 'Sujet',
        subjectPlaceholder: 'Projet, recrutement, collaboration…',
        message: 'Message',
        messagePlaceholder: 'Décrivez brièvement votre besoin, le contexte ou l’échéance…',
        submit: 'Envoyer le message',
        sending: 'Envoi en cours…',
        successTitle: 'Message envoyé avec succès',
        successBody: 'Merci pour votre message. Je vous répondrai dans les plus brefs délais.',
        sendAnother: 'Envoyer un autre message',
        errorBody:
          "L'envoi automatique via le formulaire a rencontré un problème. Vous pouvez me joindre directement à murielle.bokossa05@gmail.com.",
      },
    },
    footer: {
      rights: 'Tous droits réservés.',
      builtWith: 'Conçu et développé avec rigueur · React & Vite',
      backToTop: 'Haut de page',
    },
  },
  en: {
    nav: {
      about: 'About',
      expertise: 'Expertise',
      experience: 'Experience',
      projects: 'Projects',
      credentials: 'Credentials',
      contact: 'Contact',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      skipToContent: 'Skip to main content',
    },
    hero: {
      availability: 'Available for freelance & collaborations',
      eyebrow: 'Full-Stack & DevOps Developer · Benin',
      headlineLead: 'I engineer reliable web applications,',
      headlineAccent: 'secure and built for real business workflows.',
      subheadline:
        'Valedictorian (1st/70) in Management Information Systems at UAC-ENEAM and Junior Developer at Vipp Digital Services. I combine Full-Stack engineering, CI/CD automation, and analytical rigor.',
      ctaProjects: 'Explore projects',
      ctaContact: 'Start a conversation',
      ctaCvReady: 'Download CV',
      ctaCvRequest: 'Request CV (PDF)',
      proofTitle: 'Verified highlights',
      proofItems: [
        { label: 'Current role', value: 'Vipp Digital Services · Full-time' },
        { label: 'Academics', value: 'UAC-ENEAM Valedictorian · 15.65/20 (1st/70)' },
        { label: 'Award', value: '1st Prize · Fantasma Hackathon 2025' },
        { label: 'Credentials', value: 'IBM DevOps · ASIN AppSec · EF SET C1' },
      ],
      portraitSlotHint: 'Portrait photo slot (ready to add)',
    },
    about: {
      sectionIndex: '01',
      sectionTitle: 'About & Engineering Approach',
      lead: 'From business requirements to automated deployment, with an emphasis on clarity and application security.',
      paragraphs: [
        'Trained in software analysis, programming, and management at UAC-ENEAM (Class of 2024 Valedictorian), I approach engineering from its operational purpose: understanding business processes, modeling clean data structures, and delivering frictionless interfaces.',
        'At Vipp Digital Services, I design and maintain internal tools that optimize commercial workflows and script automation. Alongside my work, I actively participate in a Tech Watch & Professional Reading Community covering generative AI, cybersecurity, and big data.',
      ],
      methodologyTitle: 'How I work',
      methodology: [
        {
          step: '01',
          title: 'Business & Requirement Analysis',
          desc: 'Understanding operational constraints, relational data modeling, and clear scoping before writing production code.',
        },
        {
          step: '02',
          title: 'Architecture & Security',
          desc: 'Modular front-end and back-end design integrating OWASP countermeasures (XSS, SQL injection, CSRF) from day one.',
        },
        {
          step: '03',
          title: 'Maintainable Engineering',
          desc: 'Readable, structured, and tested codebases tailored for agile teams and long-term internal tool reliability.',
        },
        {
          step: '04',
          title: 'Automation & CI/CD',
          desc: 'GitHub Actions workflows, algorithmic optimization, and quality checks through to deployment.',
        },
      ],
    },
    expertise: {
      sectionIndex: '02',
      sectionTitle: 'Technical Expertise',
      lead: 'A versatile Web, Mobile, Data, and DevOps foundation — organized by engineering domain.',
      domains: [
        {
          id: 'frontend',
          title: 'Frontend & Mobile',
          summary: 'Responsive, accessible interfaces and cross-platform mobile apps.',
          items: [
            'JavaScript / TypeScript',
            'React & Next.js',
            'Vue.js & Nuxt',
            'Angular',
            'React Native',
            'Dart / Flutter',
            'Figma & Canva',
          ],
        },
        {
          id: 'backend',
          title: 'Backend & APIs',
          summary: 'Business logic, REST APIs, and reliable server-side services.',
          items: [
            'Python (Django, FastAPI)',
            'Node.js (Express.js, AdonisJS)',
            'PHP (Laravel)',
            'Java (Spring Boot)',
            'Go (Gin)',
          ],
        },
        {
          id: 'data',
          title: 'Databases & Data',
          summary: 'Relational modeling, NoSQL stores, and analytical processing.',
          items: [
            'SQL & PostgreSQL',
            'Oracle',
            'MongoDB',
            'Python Data Analysis',
            'Foundational AI / ML',
          ],
        },
        {
          id: 'devops',
          title: 'DevOps & Web Security',
          summary: 'Delivery automation and application hardening.',
          items: [
            'Git, GitHub & GitLab',
            'CI/CD (GitHub Actions)',
            'OWASP Security Practices',
            'XSS, SQLi & CSRF Prevention',
            'Foundational System Admin',
          ],
        },
        {
          id: 'business',
          title: 'Management, Tooling & Languages',
          summary: 'Dual engineering and management fluency for cross-functional collaboration.',
          items: [
            'Jira & Agile teamwork',
            'Accounting & budget control',
            'Basic financial analysis',
            'French C1 · English C1 (EF SET)',
            'Fon (Native)',
          ],
        },
      ],
    },
    experience: {
      sectionIndex: '03',
      sectionTitle: 'Professional Experience',
      lead: 'Steady progression from system maintenance to designing production internal applications.',
      items: [
        {
          company: 'Vipp Digital Services (Vipp Interstis)',
          role: 'Junior Developer — Full-Time',
          period: 'September 2024 – Present',
          location: 'Cotonou, Benin',
          context:
            'Designing and building internal tools to optimize commercial and operational business processes.',
          highlights: [
            'Built an internal sales team performance tracking application.',
            'Developed an internal script automation tool alongside several internal company applications.',
            'Applied collaborative development, algorithm optimization, web application security, data analysis, and CI/CD with GitHub Actions.',
          ],
          stack: ['Full-Stack', 'CI/CD', 'GitHub Actions', 'Web Security', 'Data Analysis'],
        },
        {
          company: 'Nextmux S.A.S',
          role: 'Software Analysis & Programming Intern',
          period: 'March 2024 – June 2024 (3 months)',
          location: 'Cotonou, Benin',
          context:
            'Front-end and back-end module development for web applications in an agile team.',
          highlights: [
            'Contributed to an innovation competition organization platform (also my Bachelor’s thesis project).',
            'Built internal management tools covering web integration and database management.',
            'Practiced agile collaboration and foundational DevOps workflows.',
          ],
          stack: ['Front-end', 'Back-end', 'Databases', 'Agile', 'DevOps'],
        },
        {
          company: 'SoBAPS S.A',
          role: 'Development & Maintenance Intern',
          period: 'June 2023 – August 2023 (2 months)',
          location: 'Cotonou, Benin',
          context:
            'Contributed to internal platform design and corporate IT maintenance operations.',
          highlights: [
            'Designed and deployed an internal intern tracking platform.',
            'Handled internal technical support, system administration, database management, hardware troubleshooting, and cybersecurity basics.',
          ],
          stack: ['System Admin', 'Databases', 'Cybersecurity', 'IT Support'],
        },
      ],
    },
    projects: {
      sectionIndex: '04',
      sectionTitle: 'Selected Projects',
      lead: 'Real-world builds — from an award-winning hackathon product to internal business systems.',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'web', label: 'Web Apps' },
        { id: 'internal', label: 'Internal Tools' },
        { id: 'automation', label: 'Automation' },
      ],
      viewCaseStudy: 'Read case study',
      liveDemo: 'Live demo',
      featuredBadge: 'Featured · 1st Prize',
      confidentialBadge: 'Internal project (private)',
      modal: {
        close: 'Close',
        problem: 'Problem Statement',
        solution: 'Solution & Architecture',
        role: 'Role & Ownership',
        features: 'Key Capabilities',
        results: 'Results & Validation',
        stack: 'Technologies & Practices',
        mediaNote: 'Media & Repository',
        mediaMissing:
          'Screenshots and public GitHub links are not available for this project (internal codebase or pending upload).',
      },
      items: [
        {
          id: 'iw3-event-manager',
          category: 'web',
          featured: true,
          title: 'IW3 Event Manager',
          subtitle: '“Fantasma” Hackathon · Impact Web (Jul–Aug 2025)',
          summary:
            'Full-featured event management web application built in a multidisciplinary team, awarded 1st Prize by the jury.',
          badge: '1st Prize Winner',
          liveUrl: 'https://iw3-event-manager.vercel.app/',
          githubUrl: null,
          problem:
            'Event organizers often lack a unified web workflow connecting event promotion, attendee registration, payment tracking, and fast on-site check-in.',
          solution:
            'Designed and deployed a functional web application covering the entire event lifecycle from promotion pages to on-site QR Code verification.',
          role:
            'Multidisciplinary team project: developed the front-end user interface, contributed to back-end logic, executed technical testing and validation, and delivered the final jury pitch.',
          features: [
            'Event promotion and online registration pages',
            'Online ticketing and payment tracking',
            'Fast attendee check-in via QR Code',
          ],
          results:
            'Won 1st Prize at the “Fantasma” Hackathon for solution relevance, technical quality, and adoption potential. Deployed live on Vercel.',
          stack: ['Full-Stack Web', 'Front-end UI', 'Back-end', 'QR Code Check-in', 'Vercel'],
        },
        {
          id: 'sales-performance-tracker',
          category: 'internal',
          featured: false,
          title: 'Sales Performance Tracker',
          subtitle: 'Vipp Digital Services · 2024 – Present',
          summary:
            'Internal web application built to monitor commercial team performance and support data-driven business decisions.',
          badge: 'Internal Production',
          liveUrl: null,
          githubUrl: null,
          problem:
            'Centralize commercial performance tracking to streamline reporting and optimize internal business processes.',
          solution:
            'Designed and developed an internal web application focused on structured data analysis and operational visibility.',
          role:
            'Full-Stack design and development within the Vipp Digital Services engineering team.',
          features: [
            'Structured tracking of commercial performance metrics',
            'Data analysis views for operational decision-making',
            'Web security best practices for internal data flows',
          ],
          results:
            'Used internally to support commercial process optimization (exact usage metrics remain confidential).',
          stack: ['Full-Stack', 'Data Analysis', 'Web Security'],
        },
        {
          id: 'script-automation-tool',
          category: 'automation',
          featured: false,
          title: 'Internal Script Automation Tool',
          subtitle: 'Vipp Digital Services · 2024 – Present',
          summary:
            'Internal utility automating recurring operational scripts with algorithmic optimization and GitHub Actions CI/CD.',
          badge: 'DevOps & Automation',
          liveUrl: null,
          githubUrl: null,
          problem:
            'Eliminate repetitive manual script execution and improve reliability across internal technical workflows.',
          solution:
            'Built an automation utility combining optimized processing algorithms with CI/CD pipelines powered by GitHub Actions.',
          role:
            'Development, algorithm optimization, and CI/CD workflow integration.',
          features: [
            'Automated execution of recurring internal scripts',
            'Algorithmic efficiency improvements',
            'CI/CD pipeline integration via GitHub Actions',
          ],
          results:
            'Improved workflow reliability and standardized DevOps practices across internal projects.',
          stack: ['CI/CD', 'GitHub Actions', 'Algorithm Optimization', 'Automation'],
        },
        {
          id: 'innovation-competition-platform',
          category: 'web',
          featured: false,
          title: 'Innovation Competition Platform',
          subtitle: "Bachelor's Thesis & Nextmux S.A.S · 2024",
          summary:
            'Web platform for organizing innovation competitions, built during my internship at Nextmux S.A.S and Bachelor’s thesis.',
          badge: 'Thesis · 15.65/20',
          liveUrl: null,
          githubUrl: null,
          problem:
            'Structure submissions, participant management, and competition workflows within a centralized web application.',
          solution:
            'Developed front-end and back-end modules backed by a relational database in an agile team environment.',
          role:
            'Software Analysis & Programming Intern at Nextmux S.A.S and author of the corresponding Bachelor’s thesis.',
          features: [
            'Front-end and back-end competition management modules',
            'Relational database design and management',
            'Responsive web integration',
          ],
          results:
            'Successfully defended as Bachelor’s thesis in Management Information Systems (15.65/20 final GPA — Valedictorian).',
          stack: ['Front-end', 'Back-end', 'Databases', 'Agile'],
        },
        {
          id: 'intern-management-platform',
          category: 'internal',
          featured: false,
          title: 'Intern Management Platform',
          subtitle: 'SoBAPS S.A · June – August 2023',
          summary:
            'Internal platform designed and deployed to centralize intern tracking and support internal IT workflows.',
          badge: 'Deployed Internally',
          liveUrl: null,
          githubUrl: null,
          problem:
            'Track intern records and onboarding workflows centrally within the organization.',
          solution:
            'Contributed to designing and deploying an internal tracking application backed by database and system administration.',
          role:
            'Development & Maintenance Intern: application design, internal deployment, and technical support.',
          features: [
            'Intern tracking and record management',
            'Internal database management',
            'Deployment and maintenance on internal infrastructure',
          ],
          results:
            'Successfully deployed internally at SoBAPS S.A.',
          stack: ['Web Development', 'Databases', 'System Administration'],
        },
      ],
    },
    credentials: {
      sectionIndex: '05',
      sectionTitle: 'Education, Awards & Certifications',
      lead: 'Academic distinction paired with verified credentials in DevOps, web security, and English.',
      educationTitle: 'Education & Honors',
      education: [
        {
          title: "Bachelor's Degree in Management Information Systems",
          subtitle: 'Specialization in Software Analysis & Programming',
          org: "École Nationale d'Économie Appliquée et de Management (UAC-ENEAM), Cotonou",
          period: '2021 – 2024',
          details: [
            'Final GPA: 15.65 / 20 — Mention Bien.',
            'Valedictorian: Ranked 1st out of 70 students (Official Rank Certificate issued in 2026).',
            'Thesis: Design and implementation of an innovation competition organization platform.',
          ],
        },
        {
          title: '1st Prize — “Fantasma” Hackathon',
          subtitle: 'Winning Team · IW3 Event Manager',
          org: 'Impact Web, Cotonou (Benin)',
          period: 'July – August 2025',
          details: [
            'UI front-end, back-end contribution, technical validation, and final jury pitch.',
            'Awarded for solution relevance, technical quality, and adoption potential.',
          ],
        },
        {
          title: 'Tech Watch & Professional Reading Community',
          subtitle: 'Active Member',
          org: 'Peer & Student Circle',
          period: '2024 – Present',
          details: [
            'Reading and knowledge-sharing sessions on generative AI, data science, cybersecurity, big data, and software engineering.',
            'Authored technical syntheses for peer distribution.',
          ],
        },
      ],
      certificationsTitle: 'Certifications',
      certifications: [
        {
          title: 'Introduction to DevOps',
          issuer: 'IBM (via Coursera)',
          year: '2025',
          detail:
            'Supervised by John J. Rofrano (Senior Technical Staff Member & DevOps Champion, IBM T.J. Watson Research Center).',
          url: null,
        },
        {
          title: 'Web Application Security Certificate',
          issuer: 'ASIN — National Agency for Information Systems & Digital (Benin)',
          year: '2024',
          detail:
            'Vulnerability analysis, risk assessment, and implementation of countermeasures (XSS, SQL injection, CSRF, etc.).',
          url: null,
        },
        {
          title: 'EF SET English Certificate — C1 Advanced',
          issuer: 'EF Standard English Test',
          year: '2024',
          detail:
            'Advanced professional and technical English proficiency (C1), alongside French (C1) and Fon (Native).',
          url: null,
        },
      ],
    },
    contact: {
      sectionIndex: '06',
      sectionTitle: 'Contact & Collaboration',
      lead: 'Looking for a Full-Stack & DevOps developer for a product build, internal tooling, or engineering team? Let’s talk.',
      directTitle: 'Direct channels',
      copyEmail: 'Copy',
      copiedEmail: 'Copied',
      linkedinPlaceholder: 'LinkedIn — link to be added soon',
      form: {
        title: 'Send a message',
        name: 'Full name',
        namePlaceholder: 'Your name or organization',
        email: 'Email address',
        emailPlaceholder: 'you@example.com',
        subject: 'Subject',
        subjectPlaceholder: 'Project, role, collaboration…',
        message: 'Message',
        messagePlaceholder: 'Briefly share your context, goals, or timeline…',
        submit: 'Send message',
        sending: 'Sending…',
        successTitle: 'Message sent',
        successBody: 'Thank you for reaching out. I will get back to you shortly.',
        sendAnother: 'Send another message',
        errorBody:
          'Automatic form delivery encountered an issue. Please email me directly at murielle.bokossa05@gmail.com.',
      },
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Designed & engineered with precision · React & Vite',
      backToTop: 'Back to top',
    },
  },
}
