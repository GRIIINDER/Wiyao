(function () {
  "use strict";

  const STORAGE_KEY = "wiyao-lang";

  // Traductions des liens de nav/footer, indexées par href : partagées par
  // toutes les pages sans avoir à taguer chaque lien individuellement.
  const BY_HREF = {
    "proposer.html": { fr: "Proposer un contenu", en: "Suggest content" },
    "test-orientation.html": { fr: "Test d'orientation", en: "Orientation test" },
    "roadmaps.html": { fr: "Roadmaps", en: "Roadmaps" },
    "ecoles.html": { fr: "Écoles & universités", en: "Schools & universities" },
    "calendrier.html": { fr: "Calendrier", en: "Calendar" },
    "stages-emploi.html": { fr: "Stages & emploi", en: "Internships & jobs" },
    "ecosysteme.html": { fr: "Écosystème togolais", en: "Togolese tech ecosystem" },
    "bourses-financement.html": { fr: "Bourses & financement", en: "Scholarships & funding" },
    "actualites.html": { fr: "Actualités", en: "News" },
    "temoignages.html": { fr: "Témoignages", en: "Testimonials" },
    "faq.html": { fr: "FAQ", en: "FAQ" },
    "contact.html": { fr: "Contact", en: "Contact" },
    "about.html": { fr: "À propos & méthodologie", en: "About & methodology" },
    "mentions-legales.html": { fr: "Mentions légales", en: "Legal notice" },
    "politique-confidentialite.html": { fr: "Politique de confidentialité", en: "Privacy policy" },
    "conditions-utilisation.html": { fr: "Conditions d'utilisation", en: "Terms of use" },
  };

  // Éléments de nav/footer sans href, repérés par sélecteur CSS stable
  // (structure identique sur toutes les pages).
  const BY_SELECTOR = [
    { selector: "#nav-parcours .nav-more-toggle", fr: "Parcours ▾", en: "Journey ▾" },
    { selector: "#nav-opportunites .nav-more-toggle", fr: "Opportunités ▾", en: "Opportunities ▾" },
    { selector: "#nav-communaute .nav-more-toggle", fr: "Communauté ▾", en: "Community ▾" },
    { selector: "#nav-contact .nav-more-toggle", fr: "Contact ▾", en: "Contact ▾" },
    { selector: "#nav-parcours .nav-group-label", fr: "Parcours", en: "Journey" },
    { selector: "#nav-opportunites .nav-group-label", fr: "Opportunités", en: "Opportunities" },
    { selector: "#nav-communaute .nav-group-label", fr: "Communauté", en: "Community" },
    { selector: "#nav-contact .nav-group-label", fr: "Contact", en: "Contact" },
    { selector: ".skip-link", fr: "Aller au contenu", en: "Skip to content" },
  ];

  // Titres d'onglet, repérés par leur texte français (la 404 s'affiche à
  // n'importe quelle adresse). Celui d'une roadmap est posé par app.js.
  const TITLES = {
    "WIYAO - Après le bac, tes études et métiers tech au Togo": "WIYAO - After the Bac, your tech studies and careers in Togo",
    "Roadmaps - WIYAO": "Roadmaps - WIYAO",
    "Test d'orientation - WIYAO": "Orientation test - WIYAO",
    "Écoles & universités - WIYAO": "Schools & universities - WIYAO",
    "Après le bac : calendrier des dates clés - WIYAO": "After the Bac: key dates calendar - WIYAO",
    "Bourses & financement - WIYAO": "Scholarships & funding - WIYAO",
    "Stages & emploi - WIYAO": "Internships & jobs - WIYAO",
    "Écosystème tech togolais - WIYAO": "Togolese tech ecosystem - WIYAO",
    "Actualités - WIYAO": "News - WIYAO",
    "Convaincs tes parents - WIYAO": "Convince your parents - WIYAO",
    "FAQ - WIYAO": "FAQ - WIYAO",
    "Contact - WIYAO": "Contact - WIYAO",
    "Proposer un contenu - WIYAO": "Suggest content - WIYAO",
    "Recherche - WIYAO": "Search - WIYAO",
    "Page introuvable - WIYAO": "Page not found - WIYAO",
    "À propos & méthodologie - WIYAO": "About & methodology - WIYAO",
    "Mentions légales - WIYAO": "Legal notice - WIYAO",
    "Politique de confidentialité - WIYAO": "Privacy policy - WIYAO",
    "Conditions d'utilisation - WIYAO": "Terms of use - WIYAO",
  };
  let titleFr = null;

  // Contenu propre à index.html (hero + parcours en 6 étapes), repéré par
  // data-i18n-key posé directement dans le HTML de cette page.
  const PAGE_CONTENT = {
    "hero.title": {
      fr: 'Trace ton <span class="hero-accent">parcours tech</span> au Togo',
      en: 'Chart your <span class="hero-accent">tech path</span> in Togo',
    },
    "hero.subtitle": { fr: "De l'orientation au premier emploi, WIYAO éclaire chaque étape de ton parcours dans le numérique : choix du domaine, de la filière et de l'établissement, roadmaps métier, bourses et stages, à Lomé comme dans tout le Togo.", en: "From orientation to your first job, WIYAO sheds light on every stage of your path into tech: choosing a field, a program and an institution, career roadmaps, scholarships and internships, in Lomé and across Togo." },
    "hero.cta": {
      fr: "Faire le test d'orientation",
      en: "Take the orientation test",
    },
    // Bandeau défilant de l'accueil (décoratif) et son bouton pause.
    "marquee.orientation": { fr: "Orientation", en: "Guidance" },
    "marquee.roadmaps": { fr: "Roadmaps", en: "Roadmaps" },
    "marquee.ecoles": { fr: "Écoles", en: "Schools" },
    "marquee.calendrier": { fr: "Calendrier", en: "Calendar" },
    "marquee.bourses": { fr: "Bourses", en: "Scholarships" },
    "marquee.stages": { fr: "Stages", en: "Internships" },
    "marquee.ecosysteme": { fr: "Écosystème", en: "Ecosystem" },
    "marquee.pause": { fr: "Mettre en pause le bandeau défilant", en: "Pause the scrolling banner" },
    // Bandeaux des autres pages (ceux de l'Écosystème et de Témoignages
    // reprennent les clés de leurs rubriques).
    "marquee.dom.dev": { fr: "Développement", en: "Development" },
    "marquee.dom.data": { fr: "Data &amp; IA", en: "Data &amp; AI" },
    "marquee.dom.secu": { fr: "Sécurité", en: "Security" },
    "marquee.dom.produit": { fr: "Produit &amp; Design", en: "Product &amp; Design" },
    "marquee.dom.infra": { fr: "Infrastructure &amp; DevOps", en: "Infrastructure &amp; DevOps" },
    "marquee.dom.marketing": { fr: "Marketing digital", en: "Digital Marketing" },
    "marquee.dom.gestion": { fr: "Gestion &amp; Management", en: "Management" },
    "marquee.quiz.questions": { fr: "15 questions", en: "15 questions" },
    "marquee.quiz.domaine": { fr: "Ton domaine", en: "Your domain" },
    "marquee.quiz.metier": { fr: "Ton métier", en: "Your career" },
    "marquee.quiz.ecoles": { fr: "Tes écoles", en: "Your schools" },
    "marquee.ecoles.filieres": { fr: "Filières", en: "Programs" },
    "marquee.ecoles.niveaux": { fr: "Niveaux", en: "Levels" },
    "marquee.ecoles.admission": { fr: "Admission", en: "Admission" },
    "marquee.ecoles.frais": { fr: "Frais de scolarité", en: "Tuition fees" },
    "marquee.ecoles.bac": { fr: "Série du bac", en: "Bac stream" },
    "marquee.ecoles.lexique": { fr: "Lexique", en: "Glossary" },
    "marquee.cal.candidatures": { fr: "Candidatures", en: "Applications" },
    "marquee.cal.clotures": { fr: "Clôtures", en: "Deadlines" },
    "marquee.cal.concours": { fr: "Concours", en: "Entrance exams" },
    "marquee.cal.resultats": { fr: "Résultats", en: "Results" },
    "marquee.cal.rentrees": { fr: "Rentrées", en: "Start of term" },
    "marquee.bourses.ecoles": { fr: "Bourses des écoles", en: "School scholarships" },
    "marquee.bourses.etat": { fr: "Bourse d'État", en: "State scholarship" },
    "marquee.bourses.banque": { fr: "Financement bancaire", en: "Bank financing" },
    "marquee.bourses.inter": { fr: "Bourses internationales", en: "International scholarships" },
    "marquee.bourses.gratuit": { fr: "Formations sans frais", en: "Tuition-free training" },
    "marquee.stages.plateformes": { fr: "Plateformes d'emploi", en: "Job platforms" },
    "marquee.stages.employeurs": { fr: "Employeurs", en: "Employers" },
    "marquee.stages.ressources": { fr: "Ressources locales", en: "Local resources" },
    "marquee.stages.decrocher": { fr: "Décrocher un stage", en: "Landing an internship" },
    "marquee.actu.evenements": { fr: "Événements", en: "Events" },
    "marquee.actu.formations": { fr: "Formations", en: "Training" },
    "marquee.actu.education": { fr: "Éducation", en: "Education" },
    "marquee.actu.startups": { fr: "Startups", en: "Startups" },
    "marquee.actu.ecosysteme": { fr: "Écosystème", en: "Ecosystem" },
    "marquee.actu.cyber": { fr: "Cybersécurité", en: "Cybersecurity" },
    "marquee.actu.gouvernement": { fr: "Gouvernement", en: "Government" },
    "marquee.faq.wiyao": { fr: "WIYAO", en: "WIYAO" },
    "marquee.faq.frais": { fr: "Frais", en: "Fees" },
    "marquee.contact.question": { fr: "Une question&nbsp;?", en: "A question?" },
    "marquee.contact.correction": { fr: "Une correction&nbsp;?", en: "A correction?" },
    "marquee.contact.ecris": { fr: "Écris-nous", en: "Write to us" },
    "marquee.proposer.ecole": { fr: "Une école", en: "A school" },
    "marquee.proposer.entreprise": { fr: "Une entreprise", en: "A company" },
    "marquee.proposer.communaute": { fr: "Une communauté", en: "A community" },
    "marquee.proposer.evenement": { fr: "Un événement", en: "An event" },
    "marquee.proposer.verifie": { fr: "On vérifie", en: "We check" },
    "marquee.proposer.ajoute": { fr: "On ajoute", en: "We add" },
    // Pages de lecture, 404 et recherche (À propos et Mentions légales
    // reprennent les clés de leurs rubriques).
    "marquee.conf.collecte": { fr: "Collecte de données", en: "Data collection" },
    "marquee.conf.base": { fr: "Base légale", en: "Legal basis" },
    "marquee.conf.droits": { fr: "Tes droits", en: "Your rights" },
    "marquee.conf.conservation": { fr: "Conservation", en: "Retention" },
    "marquee.conf.securite": { fr: "Sécurité", en: "Security" },
    "marquee.conf.mineurs": { fr: "Mineurs", en: "Minors" },
    "marquee.conf.cookies": { fr: "Cookies", en: "Cookies" },
    "marquee.conf.ipdcp": { fr: "IPDCP", en: "IPDCP" },
    "marquee.cgu.services": { fr: "Informations et services", en: "Information and services" },
    "marquee.cgu.conduite": { fr: "Règles de conduite", en: "Rules of conduct" },
    "marquee.cgu.responsabilite": { fr: "Garanties et responsabilité", en: "Warranties and liability" },
    "marquee.cgu.propriete": { fr: "Propriété intellectuelle", en: "Intellectual property" },
    "marquee.cgu.liens": { fr: "Liens et contenus tiers", en: "Third-party links and content" },
    "marquee.cgu.droit": { fr: "Droit applicable", en: "Governing law" },
    "marquee.404.code": { fr: "404", en: "404" },
    "marquee.search.test": { fr: "Test d'orientation", en: "Orientation test" },
    "marquee.search.ecoles": { fr: "Écoles &amp; universités", en: "Schools &amp; universities" },
    "marquee.search.bourses": { fr: "Bourses &amp; financement", en: "Scholarships &amp; funding" },
    "marquee.search.stages": { fr: "Stages &amp; emploi", en: "Internships &amp; jobs" },
    "marquee.search.eco": { fr: "Écosystème togolais", en: "Togolese ecosystem" },
    "marquee.search.actu": { fr: "Actualités", en: "News" },
    "marquee.search.temoin": { fr: "Témoignages", en: "Testimonials" },
    "marquee.search.faq": { fr: "FAQ", en: "FAQ" },
    "journey.bac": { fr: "Tu viens d'avoir ton bac ? Résultats, inscriptions, concours et rentrée : les étapes dans l'ordre sont dans le <a href=\"calendrier.html#calendrier-type\">calendrier type</a>.", en: "Just got your Bac? Results, registrations, entrance exams and start of classes: the steps, in order, are in the <a href=\"calendrier.html#calendrier-type\">typical calendar</a>." },
    "hero.guide": { fr: "Première visite ? Découvre en trente secondes <a href=\"about.html\">ce qu'est WIYAO</a>.", en: "First visit? Discover <a href=\"about.html\">what WIYAO is</a> in thirty seconds." },
    "roadmap.print": { fr: "Imprimer / PDF", en: "Print / PDF" },
    "roadmap.reset": { fr: "Réinitialiser la progression", en: "Reset progress" },
    "quiz.primer.title": { fr: "L'informatique, en 7 grands domaines", en: "Tech, in 7 major domains" },
    "quiz.primer.show": { fr: "Voir les 7 domaines", en: "See the 7 domains" },
    "quiz.primer.hide": { fr: "Masquer", en: "Hide" },
    "quiz.primer.desc": {
      fr: "Un aperçu rapide si tu veux t'y repérer : pas besoin de tout connaître par cœur, c'est justement le rôle du test de t'aider à t'y retrouver. Chaque domaine est une catégorie mondiale du secteur tech  ; la dernière ligne de chaque carte, marquée d'un repère, précise sa présence concrète sur le marché togolais.",
      en: "A quick overview if you want your bearings: no need to know it all by heart, that's exactly what the test is here to help you sort out. Each domain is a worldwide tech-sector category; the last line of each card, marked with a pin, points to its concrete presence on the Togolese market.",
    },
    "roadmaps.hero.title": {
      fr: 'Choisis ta <span class="hero-accent">roadmap</span>',
      en: 'Choose your <span class="hero-accent">roadmap</span>',
    },
    "roadmaps.hero.subtitle": { fr: "Une roadmap trace, étape par étape, le chemin d'apprentissage d'un métier ou d'une compétence. WIYAO en propose 89, 60 métiers et 29 compétences tech, chacune adossée à des ressources vérifiées, togolaises comme internationales.", en: "A roadmap charts, step by step, the learning path toward a role or a skill. WIYAO offers 89 of them, 60 roles and 29 tech skills, each grounded in verified resources, both Togolese and international." },
    "roadmaps.hero.propose": { fr: "Un métier ou une compétence manque à l'appel ? <a href=\"proposer.html\">Propose-le</a> : nous le vérifions avant de l'ajouter.", en: "Is a role or a skill missing? <a href=\"proposer.html\">Suggest it</a>: we verify it before adding it." },
    "roadmaps.parmetier.h2": { fr: "Roadmaps par métier", en: "Roadmaps by role" },
    "roadmaps.parmetier.desc": { fr: "Le chemin complet à suivre pour viser un rôle donné.", en: "The full path to follow to aim for a given role." },
    "roadmaps.parcompetence.h2": { fr: "Roadmaps par compétence", en: "Roadmaps by skill" },
    "roadmaps.parcompetence.desc": { fr: "Une compétence précise à maîtriser, utile pour plusieurs métiers.", en: "A specific skill to master, useful across several roles." },
    "roadmaps.noresults": { fr: "Aucune roadmap dans ce domaine pour l'instant. Choisis « Tous » pour tout voir.", en: "No roadmap in this field yet. Pick “All” to see everything." },
    "roadmaps.filter.all": { fr: "Tous", en: "All" },
    "roadmaps.filter.dev": { fr: "Développement", en: "Development" },
    "roadmaps.filter.data": { fr: "Data &amp; IA", en: "Data &amp; AI" },
    "roadmaps.filter.securite": { fr: "Sécurité", en: "Security" },
    "roadmaps.filter.produit": { fr: "Produit &amp; Design", en: "Product &amp; Design" },
    "roadmaps.filter.infra": { fr: "Infrastructure &amp; DevOps", en: "Infrastructure &amp; DevOps" },
    "roadmaps.filter.marketing": { fr: "Marketing digital", en: "Digital Marketing" },
    "roadmaps.filter.gestion": { fr: "Gestion &amp; Management", en: "Management" },
    "journey.title": { fr: "Le parcours WIYAO, dans l'ordre", en: "The WIYAO journey, in order" },
    "journey.desc": {
      fr: "Pas besoin de tout faire d'un coup : voici dans quel ordre avancer, étape par étape.",
      en: "No need to do everything at once: here's the order to move through, step by step.",
    },
    "journey.1.title": { fr: "Découvre ton domaine", en: "Discover your field" },
    "journey.1.desc": {
      fr: "Pas sûr·e de ta voie ? Le test d'orientation identifie en 15 questions le domaine tech, et le métier précis, qui te correspond.",
      en: "Not sure which path? The orientation test identifies the tech field, and the specific role, that suits you in 15 questions.",
    },
    "journey.1.link": { fr: "Faire le test d'orientation →", en: "Take the orientation test →" },
    "journey.2.title": { fr: "Suis ta roadmap", en: "Follow your roadmap" },
    "journey.2.desc": {
      fr: "Une fois le métier ou la compétence choisie, la roadmap te montre précisément quoi apprendre, dans quel ordre.",
      en: "Once you've picked a role or skill, the roadmap shows you exactly what to learn, and in what order.",
    },
    "journey.2.link": { fr: "Voir les roadmaps →", en: "See the roadmaps →" },
    "journey.3.title": { fr: "Choisis ton école", en: "Choose your school" },
    "journey.3.desc": {
      fr: 'Compare 33 écoles et universités togolaises : filières, niveaux, admission, frais de scolarité, et les <a href="bourses-financement.html">bourses disponibles</a> pour les alléger.',
      en: 'Compare 33 Togolese schools and universities: programs, levels, admission, tuition fees, and the <a href="bourses-financement.html">scholarships available</a> to ease them.',
    },
    "journey.3.link": { fr: "Comparer les écoles →", en: "Compare schools →" },
    "journey.4.title": { fr: "Vise les bonnes dates", en: "Aim for the right dates" },
    "journey.4.desc": {
      fr: "Concours, inscriptions, rentrées : le calendrier te dit quand agir pour ne rien rater.",
      en: "Entrance exams, registration, start of term: the calendar tells you when to act so you don't miss anything.",
    },
    "journey.4.link": { fr: "Voir le calendrier →", en: "See the calendar →" },
    "journey.5.title": { fr: "Prépare ton stage ou ton premier emploi", en: "Prepare your internship or first job" },
    "journey.5.desc": {
      fr: "Plateformes togolaises, employeurs qui recrutent des profils tech, et un guide pratique pour te démarquer.",
      en: "Togolese platforms, employers hiring tech profiles, and a practical guide to stand out.",
    },
    "journey.5.link": { fr: "Voir stages &amp; emploi →", en: "See internships &amp; jobs →" },
    "journey.6.title": { fr: "Reste connecté·e à l'écosystème", en: "Stay connected to the ecosystem" },
    "journey.6.desc": {
      fr: "Communautés, hubs et événements togolais : utile à chaque étape, pas seulement à la fin du parcours.",
      en: "Togolese communities, hubs and events: useful at every step, not just at the end of the journey.",
    },
    "journey.6.link": { fr: "Découvrir l'écosystème togolais →", en: "Discover the Togolese ecosystem →" },

    "ecoles.hero.title": {
      fr: 'Trouve l\'<span class="hero-accent">école</span> qu\'il te faut',
      en: 'Find the <span class="hero-accent">school</span> that\'s right for you',
    },
    "ecoles.hero.subtitle": { fr: "33 écoles et universités togolaises qui forment à l'informatique et au numérique, présentées avec leurs filières, leurs niveaux d'études, leurs conditions d'admission et leurs frais, pour comparer en connaissance de cause.", en: "33 Togolese schools and universities that teach computing and digital technology, presented with their programs, levels of study, admission requirements and fees, so you can compare them with full knowledge." },
    "ecoles.hero.propose": { fr: "Une école togolaise manque à l'appel ? <a href=\"proposer.html\">Propose-la</a> : nous la vérifions avant de l'ajouter.", en: "Is a Togolese school missing? <a href=\"proposer.html\">Suggest it</a>: we verify it before adding it." },

    "calendrier.hero.title": {
      fr: 'Ne rate pas ta <span class="hero-accent">date limite</span>',
      en: 'Don\'t miss your <span class="hero-accent">deadline</span>',
    },
    "calendrier.hero.subtitle": { fr: "Le calendrier type d'une candidature au Togo, suivi des dates connues établissement par établissement. Une inscription manquée coûte souvent une année entière : avant tout engagement, vérifie chaque date directement auprès de l'école.", en: "The typical application calendar in Togo, followed by the known dates for each institution. A missed registration often costs a full year: before committing, confirm every date directly with the school." },
    "calendrier.hero.cta": { fr: "Encore possible aujourd'hui", en: "Still possible today" },
    "calendrier.section1.title": { fr: "Le calendrier type", en: "The typical calendar" },
    "calendrier.section1.desc": {
      fr: "Un repère général : chaque établissement a son propre calendrier, parfois différent.",
      en: "A general guide: each school has its own calendar, sometimes different.",
    },
    "calendrier.section2.title": { fr: "Dates par école", en: "Dates by school" },
    "calendrier.section2.desc": {
      fr: "D'abord ce qui reste possible aujourd'hui, puis les écoles avec une date à venir, celles à campagne fixe, celles en admission continue et celles sans date publiée. Touche une école pour voir ses dates et son contact.",
      en: "First what is still possible today, then schools with an upcoming date, fixed-intake schools, rolling admissions and schools with no published date. Tap a school to see its dates and contact.",
    },

    "bourses.hero.title": {
      fr: 'Comment <span class="hero-accent">financer</span> tes études ?',
      en: 'How to <span class="hero-accent">fund</span> your studies?',
    },
    "bourses.hero.subtitle": { fr: "Le coût des études ne devrait pas décider de ton avenir. Voici les bourses, réductions et solutions de financement réelles et vérifiées auxquelles peuvent prétendre les bacheliers et bachelières du Togo, y compris celles des écoles.", en: "The cost of studying should not decide your future. Here are the real, verified scholarships, discounts and funding options available to Togolese high-school graduates, including those offered by the schools themselves." },

    "stages.hero.title": {
      fr: 'Et après la <span class="hero-accent">formation</span> ?',
      en: 'What comes after <span class="hero-accent">training</span>?',
    },
    "stages.hero.subtitle": { fr: "Où chercher un stage ou un premier emploi dans la tech au Togo, et comment mettre toutes les chances de ton côté. Cette page recense des ressources durables plutôt que des offres ponctuelles, trop éphémères pour rester fiables : pour celles-ci, consulte les plateformes présentées ci-dessous.", en: "Where to look for an internship or a first tech job in Togo, and how to give yourself every chance of success. This page lists lasting resources rather than individual openings, which are too short-lived to stay reliable here: for those, turn to the platforms presented below." },
    "stages.hero.propose": { fr: "Une entreprise togolaise qui recrute manque à l'appel ? <a href=\"proposer.html\">Propose-la</a> : nous la vérifions avant de l'ajouter.", en: "Is a hiring Togolese company missing? <a href=\"proposer.html\">Suggest it</a>: we verify it before adding it." },

    "quiz.hero.title": {
      fr: 'Pas sûr·e de ta <span class="hero-accent">voie</span> ?',
      en: 'Not sure about your <span class="hero-accent">path</span>?',
    },
    "quiz.hero.subtitle": { fr: "En 15 questions, ce test identifie le domaine tech qui te correspond, puis le métier le plus cohérent avec tes réponses, et enfin les écoles togolaises adaptées à ton niveau, à ta ville et à ton budget : non pas une étiquette vague, mais un véritable point de départ.", en: "In 15 questions, this test identifies the tech field that suits you, then the role most consistent with your answers, and finally the Togolese schools matched to your level, city and budget: not a vague label, but a genuine starting point." },
    "quiz.hero.faq": { fr: "Tu t'interroges sur la méthode ? Lis <a href=\"about.html#methode-test\">comment marche le test</a> et la <a href=\"faq.html#orientation\">FAQ orientation &amp; roadmaps</a>.", en: "Curious about the method? Read <a href=\"about.html#methode-test\">how the test works</a> and the <a href=\"faq.html#orientation\">orientation &amp; roadmaps FAQ</a>." },

    "eco.hero.title": {
      fr: 'Écosystème tech <span class="hero-accent">togolais</span>',
      en: 'Togolese tech <span class="hero-accent">ecosystem</span>',
    },
    "eco.hero.subtitle": { fr: "Écoles, communautés, pôles d'innovation et institutions : les acteurs à connaître pour bâtir une carrière dans la tech au Togo.", en: "Schools, communities, innovation hubs and institutions: the key players to know when building a tech career in Togo." },
    "eco.hero.guide": { fr: "Tu cherches une école ? Consulte la page « <a href=\"ecoles.html\">Écoles &amp; universités</a> ». Tu développes et cherches un réseau ? Rejoins les « <a href=\"#communautes\">Communautés et événements</a> ». Tu portes un projet et cherches un accompagnement ? Explore les « <a href=\"#hubs\">Hubs et incubateurs</a> ».", en: "Looking for a school? Visit the \"<a href=\"ecoles.html\">Schools &amp; universities</a>\" page. A developer seeking a network? Join the \"<a href=\"#communautes\">Communities and events</a>\". A founder seeking support? Explore the \"<a href=\"#hubs\">Hubs and incubators</a>\"." },
    "eco.hero.propose": { fr: "Une communauté ou un événement tech togolais manque à l'appel ? <a href=\"proposer.html\">Propose-le</a> : nous le vérifions avant de l'ajouter.", en: "Is a Togolese tech community or event missing? <a href=\"proposer.html\">Suggest it</a>: we verify it before adding it." },
    "eco.jump.communautes": { fr: "Communautés &amp; événements", en: "Communities &amp; events" },
    "eco.jump.femmes": { fr: "Femmes dans la tech", en: "Women in tech" },
    "eco.jump.hubs": { fr: "Hubs &amp; incubateurs", en: "Hubs &amp; incubators" },
    "eco.jump.startups": { fr: "Startups togolaises", en: "Togolese startups" },
    "eco.jump.institutions": { fr: "Institutions &amp; employeurs", en: "Institutions &amp; employers" },
    "eco.jump.cybersecurite": { fr: "Cybersécurité &amp; gouvernance", en: "Cybersecurity &amp; governance" },
    "eco.jump.ressources": { fr: "Ressources en ligne", en: "Online resources" },

    "actu.hero.title": {
      fr: 'Ce qui se passe dans la <span class="hero-accent">tech togolaise</span>',
      en: 'What\'s happening in <span class="hero-accent">Togolese tech</span>',
    },
    "actu.hero.subtitle": { fr: "Événements, lancements, startups, financements : les faits marquants de l'écosystème, sourcés et datés. Aucun flux automatique ici : chaque entrée est vérifiée à la main et accompagnée de sa source.", en: "Events, launches, startups, funding: the ecosystem's notable developments, sourced and dated. No automated feed here: every entry is verified by hand and accompanied by its source." },
    "actu.hero.guide": { fr: "Dernière mise à jour : 31 décembre 2026.", en: "Last updated: December 31, 2026." },
    "actu.hero.propose": { fr: "Une actualité ou un événement tech togolais manque à l'appel ? <a href=\"proposer.html\">Propose-le</a> : nous le vérifions avant de l'ajouter.", en: "Is a Togolese tech event or news item missing? <a href=\"proposer.html\">Suggest it</a>: we verify it before adding it." },
    "actu.meta.date": { fr: "Date", en: "Date" },
    "actu.meta.category": { fr: "Catégorie", en: "Category" },
    "actu.readSource": { fr: "Lire la source", en: "Read source" },
    "actu.t14.date": { fr: "Inscriptions prolongées jusqu'au 30 septembre 2026 (closes)", en: "Registration extended until September 30, 2026 (closed)" },
    "actu.t14.h3": { fr: "Nana Tech Tour : une tournée nationale pour les jeunes femmes du numérique", en: "Nana Tech Tour: a national tour for young women in tech" },
    "actu.t14.p": {
      fr: "Tournée nationale du programme gouvernemental Nana Tech pour développer les compétences numériques\n             des jeunes femmes dans six villes : Lomé, Aného, Sokodé, Kpalimé, Atakpamé et Kara. Certificat de\n             participation pour toutes, parcours de formation certifiante offert aux meilleures. Portée par le\n             ministère de l'Efficacité du Service Public et de la Transformation Numérique, avec Djanta Tech\n             Hub, la coopération allemande (GIZ), l'Union européenne, le Luxembourg, Digital Girl, GDG Lomé,\n             RedTeam-TG et Women Techmakers Lomé.",
      en: "National tour of the government's Nana Tech program to build digital skills among young women across six cities: Lomé, Aného, Sokodé, Kpalimé, Atakpamé and Kara. A participation certificate for everyone, with a certifying training track offered to the best participants. Run by the Ministry of Public Service Efficiency and Digital Transformation, with Djanta Tech Hub, German cooperation (GIZ), the European Union, Luxembourg, Digital Girl, GDG Lomé, RedTeam-TG and Women Techmakers Lomé.",
    },
    "actu.t14.cat": { fr: "Formation", en: "Training" },
    "actu.t26.date": { fr: "Mercredi 18 novembre 2026, 14h-17h, Institut français du Togo (Lomé) (terminé)", en: "Wednesday, November 18, 2026, 2pm-5pm, French Institute of Togo (Lomé) (ended)" },
    "actu.t26.h3": { fr: "Friends of Figma Lomé : atelier gratuit « Concevoir pour tous et pour tout », le 18 novembre", en: "Friends of Figma Lomé: free “Design for all and everything” workshop, November 18" },
    "actu.t26.p": { fr: "La communauté Friends of Figma de Lomé a organisé un après-midi de découverte du design avec les outils de Figma : visuels (Buzz), présentations (Slides), ateliers interactifs (FigJam), animations (Motion), interfaces (Figma), sites web (Make et Sites), documentation (Spec), et un aperçu de Weavy. Chaque participant choisissait les outils qui lui convenaient et les prenait en main pas à pas, avec un objectif affiché : rendre le design accessible à tout le monde. L'inscription était gratuite mais obligatoire.", en: "The Friends of Figma community in Lomé hosted an afternoon to discover design with Figma's tools: visuals (Buzz), presentations (Slides), interactive workshops (FigJam), animation (Motion), interfaces (Figma), websites (Make and Sites), documentation (Spec), and a look at Weavy. Each participant picked the tools that suited them and got hands-on step by step, with a stated goal: making design accessible to everyone. Registration was free but required." },
    "actu.t26.cat": { fr: "Formation", en: "Training" },
    "actu.t38.date": { fr: "Candidatures jusqu'au vendredi 8 janvier 2027 (appel lancé le 20 novembre 2026)", en: "Applications open until Friday, January 8, 2027 (call launched November 20, 2026)" },
    "actu.t38.h3": { fr: "BoD-TPME : les startups togolaises ont jusqu'au 8 janvier 2027 pour proposer leurs logiciels", en: "BoD-TPME: Togolese startups have until January 8, 2027 to submit their software" },
    "actu.t38.p": { fr: "La BoD-TPME (Boîte à outils digitaux des très petites, petites et moyennes entreprises) est une plateforme publique, lancée en juin 2026 sous la conduite de l'Agence Togo Digital, qui présente des logiciels aux petites entreprises. Un appel invite les développeurs et startups togolais à y proposer les leurs : créer un espace sur le site, présenter la solution et la soumettre à une évaluation avant un éventuel référencement. Ce n'est ni une commande publique ni une garantie de ventes, et la presse consultée ne donne pas de critères d'éligibilité détaillés. Pour apprendre à créer ce type de logiciel, vois la roadmap <a href=\"roadmap.html?id=web-dev\">Développeur Web</a>.", en: "BoD-TPME (digital toolbox for very small, small and medium-sized businesses) is a public platform, launched in June 2026 under the lead of the Togo Digital Agency (ATD), that showcases software to small businesses. A call invites Togolese developers and startups to submit theirs: create an account on the site, present the solution and submit it for review before possible listing. It is neither a public contract nor a sales guarantee, and the press coverage we read gives no detailed eligibility criteria. To learn how to build this kind of software, see the <a href=\"roadmap.html?id=web-dev\">Web Developer</a> roadmap." },
    "actu.t38.cat": { fr: "Appel à candidatures", en: "Call for applications" },
    "actu.t37.date": { fr: "Dépôt clos le mardi 15 décembre 2026 (lancé le 5 décembre)", en: "Submissions closed on Tuesday, December 15, 2026 (launched December 5)" },
    "actu.t37.h3": { fr: "Hackathon de l'Institut français du Togo : construis le portail des communautés tech de Lomé, dépôt clos le 15 décembre", en: "Institut Français du Togo hackathon: build the portal for Lomé's tech communities, submissions closed December 15" },
    "actu.t37.p": { fr: "L'Institut français du Togo a lancé un hackathon : développer en équipe un portail web qui recense les communautés tech de Lomé, garde l'historique de leurs événements, suit les conventions signées et mesure l'impact des actions auprès des jeunes. La page du hackathon recommande Next.js, une base Postgres et un déploiement sur Vercel, et demande une application en ligne avec des comptes de test, son code sur GitHub, un guide d'utilisation et une vidéo de démonstration de 3 à 5 minutes. Le jury note sur 100 points, dont 20 pour l'usage de l'IA. Le dépôt se fait par formulaire, sans créer de compte. D'après l'annonce de l'Institut, les finalistes présentent leur projet le 19 décembre, et l'utilisation de Notion avec l'IA donne un bonus. La page ne précisait ni qui pouvait participer ni les prix. Le dépôt est clos : pour une prochaine édition, suis les annonces de l'Institut. Pour te former à ce type de projet, vois la roadmap <a href=\"roadmap.html?id=web-dev\">Développeur Web</a>.", en: "The Institut Français du Togo launched a hackathon: build, as a team, a web portal that lists Lomé's tech communities, keeps the history of their events, tracks signed agreements and measures the impact of actions with young people. The hackathon page recommends Next.js, a Postgres database and deployment on Vercel, and asks for a live application with test accounts, its code on GitHub, a user guide and a 3 to 5 minute demo video. The jury scores out of 100 points, 20 of them for the use of AI. Submission is through a form, with no account needed. According to the Institute's announcement, finalists present their project on December 19, and using Notion with AI earns a bonus. The page did not say who could take part or what the prizes were. Submissions are closed: for a future edition, follow the Institute's announcements. To learn how to build this kind of project, see the <a href=\"roadmap.html?id=web-dev\">Web Developer</a> roadmap." },
    "actu.t37.cat": { fr: "Concours", en: "Competition" },
    "actu.t36.date": { fr: "Vendredi 11 décembre 2026, dès 8h30, UNFPA Togo, Lomé (terminé)", en: "Friday, December 11, 2026, from 8:30am, UNFPA Togo, Lomé (ended)" },
    "actu.t36.h3": { fr: "Girls Digital Academy 2026 : conférence de clôture « GDA NEXT », le vendredi 11 décembre à Lomé", en: "Girls Digital Academy 2026: closing conference “GDA NEXT”, Friday, December 11 in Lomé" },
    "actu.t36.p": { fr: "La Girls Digital Academy, un programme d'apprentissage du numérique pour jeunes filles, a clos son édition 2026 avec la conférence « GDA NEXT » : panels avec des femmes qui sont des modèles dans l'informatique, keynotes, présentations des projets des participantes, remise de prix et d'attestations. D'après le formulaire d'inscription des organisateurs, le rendez-vous avait lieu à UNFPA Togo, à Lomé, dès 8h30, sur inscription en ligne. Une autre annonce citait l'Espace Orange Jeune comme lieu : nous n'avons pas pu confirmer le lieu exact. Le formulaire ne disait ni qui organise l'académie, ni si la participation était gratuite. Pour découvrir les métiers du numérique, vois <a href=\"roadmaps.html\">les roadmaps</a>.", en: "The Girls Digital Academy, a digital learning programme for young girls, closed its 2026 edition with the “GDA NEXT” conference: panels with women who are role models in IT, keynotes, presentations of the participants' projects, and an awards and certificates ceremony. According to the organizers' registration form, the event took place at UNFPA Togo in Lomé, from 8:30am, with online registration. Another announcement named Espace Orange Jeune as the venue: we could not confirm the exact venue. The form did not say who runs the academy or whether attendance was free. To discover digital careers, see <a href=\"roadmaps.html\">the roadmaps</a>." },
    "actu.t36.cat": { fr: "Événement", en: "Event" },
    "actu.t35.date": { fr: "Vendredi 11 décembre 2026, 8h-16h30, siège de Yas Togo (terminé)", en: "Friday, December 11, 2026, 8am-4:30pm, Yas Togo headquarters (ended)" },
    "actu.t35.h3": { fr: "Yas Togo : 2e Forum des Métiers d'Avenir, le vendredi 11 décembre, sur les métiers du numérique, des télécoms et de l'IA", en: "Yas Togo: 2nd Future Careers Forum, Friday, December 11, on digital, telecom and AI careers" },
    "actu.t35.p": { fr: "Yas Togo (l'opérateur télécoms et Mobile Money) a organisé la deuxième édition de son Forum des Métiers d'Avenir, dans le cadre de SoWe, son programme pour les jeunes de 15 à 34 ans. Selon l'annonce publiée sur le <a href=\"https://www.linkedin.com/company/yas_togo/\" target=\"_blank\" rel=\"noopener\">LinkedIn de Yas Togo</a>, il s'adressait aux étudiants, aux jeunes diplômés et aux passionnés du digital : découvrir les métiers émergents du numérique et des télécommunications liés à l'IA, rencontrer des professionnels et recevoir des conseils pour construire sa carrière. La première édition, en novembre 2025, avait réuni des stands d'écoles partenaires et de recruteurs de Yas Togo, des conférences d'orientation et des rendez-vous individuels avec des gestionnaires de talents. L'annonce de cette édition ne précisait ni inscription ni gratuité. Pour la prochaine, suis les annonces de Yas Togo. Pour explorer ces métiers, vois les roadmaps <a href=\"roadmap.html?id=cyber\">Cybersécurité &amp; Réseaux</a> et <a href=\"roadmaps.html\">toutes les roadmaps</a>.", en: "Yas Togo (the telecom and Mobile Money operator) held the second edition of its Future Careers Forum, as part of SoWe, its programme for 15 to 34-year-olds. According to the announcement on <a href=\"https://www.linkedin.com/company/yas_togo/\" target=\"_blank\" rel=\"noopener\">Yas Togo's LinkedIn</a>, it was aimed at students, recent graduates and digital enthusiasts: discover emerging digital and telecom careers linked to AI, meet professionals and get advice on building your career. The first edition, in November 2025, featured booths from partner schools and Yas Togo recruiters, career-guidance talks and one-on-one meetings with talent managers. The announcement for this edition did not say whether registration was required or whether entry was free. For the next one, follow Yas Togo's announcements. To explore these careers, see the <a href=\"roadmap.html?id=cyber\">Cybersecurity &amp; Networks</a> roadmap and <a href=\"roadmaps.html\">all roadmaps</a>." },
    "actu.t35.cat": { fr: "Événement", en: "Event" },
    "actu.t34.date": { fr: "Vendredi 27 novembre 2026 (journée de tests)", en: "Friday, November 27, 2026 (test day)" },
    "actu.t34.h3": { fr: "Office du Bac : les démarches du bac en ligne (diplôme, duplicata, candidat libre…) testées par des usagers le 27 novembre", en: "Baccalaureate Office: online bac procedures (diploma, duplicate, external candidates…) tested by users on November 27" },
    "actu.t34.p": { fr: "L'Office du Baccalauréat (OBAC) a déjà une plateforme en ligne, officedubactogo.net, qui propose six démarches : authentification du relevé et de l'attestation, retrait du diplôme, duplicata en cas de perte, inscription au bac II en candidat libre, réclamation sur les résultats et rectification d'erreurs. On y crée un compte, on choisit la démarche, on charge les pièces demandées et on paie en ligne. Selon une annonce publiée sur LinkedIn, une journée de tests a réuni des usagers le 27 novembre 2026 avec l'OBAC, Palmares Secu Doc (la société qui a conçu la plateforme) et La Poste, avec l'appui de l'Agence Togo Digital (ATD) : paiement, notifications, signature électronique et livraison des documents ont été essayés avant les derniers ajustements. Aucune date n'est annoncée pour ces nouveautés ; en attendant, les tarifs et les pièces à fournir sont affichés sur la plateforme.", en: "The Baccalaureate Office (OBAC) already has an online platform, officedubactogo.net, offering six procedures: authentication of the transcript and certificate, collecting your diploma, a duplicate after a loss, registering for the bac II as an external candidate, a complaint about your results and correction of errors. You create an account, choose the procedure, upload the required documents and pay online. According to an announcement posted on LinkedIn, a test day on November 27, 2026 brought together users with OBAC, Palmares Secu Doc (the company that built the platform) and La Poste, with support from the Togo Digital Agency (ATD): payment, notifications, electronic signature and document delivery were tried out before the final adjustments. No date has been announced for these new features; in the meantime, fees and required documents are listed on the platform." },
    "actu.t34.cat": { fr: "Éducation", en: "Education" },
    "actu.t33.date": { fr: "Samedi 19 décembre 2026, 17h (heure de Lomé), en ligne sur Google Meet (terminé)", en: "Saturday, December 19, 2026, 5pm (Lomé time), online on Google Meet (ended)" },
    "actu.t33.h3": { fr: "Webinaire gratuit d'OuraGrove : protéger ton WhatsApp, ta boîte mail et ton portail étudiant, le 19 décembre", en: "Free OuraGrove webinar: protecting your WhatsApp, email and student portal, December 19" },
    "actu.t33.p": { fr: "OuraGrove, l'initiative dont fait partie WIYAO, a lancé une série de webinaires. Première session : « Comment éviter que ton compte soit hacké », pour apprendre à protéger ton WhatsApp, ta boîte mail et ton portail étudiant grâce à la double authentification (un code demandé en plus du mot de passe). Elle durait 90 minutes en trois parties, suivies de questions, sur Google Meet, pour les étudiants et les débutants, sans prérequis, gratuitement. Pour les prochaines sessions, surveille les annonces d'OuraGrove. Pour aller plus loin, vois la roadmap <a href=\"roadmap.html?id=cyber\">Cybersécurité &amp; Réseaux</a>.", en: "OuraGrove, the initiative WIYAO is part of, launched a webinar series. First session: “Comment éviter que ton compte soit hacké” (How to keep your account from being hacked), on protecting your WhatsApp, email and student portal with two-factor authentication (a code asked for on top of your password). It lasted 90 minutes in three parts, followed by questions, on Google Meet, for students and beginners, with no prerequisites, free of charge. For the next sessions, watch OuraGrove's announcements. To go further, see the <a href=\"roadmap.html?id=cyber\">Cybersecurity &amp; Networks</a> roadmap." },
    "actu.t33.cat": { fr: "Formation", en: "Training" },
    "actu.t32.date": { fr: "Samedi 19 décembre 2026, 8h-17h, Institut Français du Togo (Quartier administratif, avenue de Gaulle), Lomé (terminé)", en: "Saturday, December 19, 2026, 8am-5pm, French Institute of Togo (Administrative District, Avenue de Gaulle), Lomé (ended)" },
    "actu.t32.h3": { fr: "Notion Togo : journée « Innovate with AI » sur l'IA au travail, le 19 décembre à l'Institut Français, gratuite", en: "Notion Togo: “Innovate with AI” day on AI at work, December 19 at the French Institute, free" },
    "actu.t32.p": { fr: "La communauté Notion Togo (autour de Notion, un outil de prise de notes et d'organisation) a organisé une journée intitulée « Innovate with AI: Building Smarter Businesses » (innover avec l'intelligence artificielle pour construire des entreprises plus intelligentes). D'après l'annonce, trois temps : comprendre comment l'IA et les outils numériques changent la façon de travailler, passer à la pratique sur des cas concrets, et rencontrer des entrepreneurs, des freelances, des étudiants et des créateurs. Les trois ateliers annoncés portaient sur le « vibe coding » avec l'IA (programmer en décrivant ce qu'on veut à une IA), la gestion de clients avec un CRM, et la création d'agents et d'automatisations pour gagner du temps. C'était en présentiel, gratuit, sur inscription.", en: "The Notion Togo community (built around Notion, a note-taking and organization tool) held a day titled “Innovate with AI: Building Smarter Businesses”. According to the announcement, it has three parts: understanding how AI and digital tools are changing the way people work, putting it into practice on real cases, and meeting entrepreneurs, freelancers, students and creators. The three announced workshops covered “vibe coding” with AI (programming by describing what you want to an AI), managing customers with a CRM, and building agents and automations to save time. It was in person, free, with registration required." },
    "actu.t32.cat": { fr: "Événement", en: "Event" },
    "actu.t31.date": { fr: "Samedi 12 décembre 2026, 8h30-16h, hôtel Sarakawa, Lomé (terminé)", en: "Saturday, December 12, 2026, 8:30am-4pm, Hôtel Sarakawa, Lomé (ended)" },
    "actu.t31.h3": { fr: "PMI Togo : conférence annuelle sur la gestion de projet, le 12 décembre 2026 à l'hôtel Sarakawa", en: "PMI Togo: annual project management conference, December 12, 2026 at Hôtel Sarakawa" },
    "actu.t31.p": { fr: "Le PMI Togo Chapter, la branche togolaise du Project Management Institute (l'association internationale des professionnels de la gestion de projet), a tenu sa conférence annuelle le samedi 12 décembre 2026, de 8h30 à 16h, à l'hôtel Sarakawa, à Lomé, sur le thème « De la vision à l'impact : transformer le Togo par les projets ». Le programme comprenait : conférences, panels, masterclass et remise de prix ; l'après-midi, quatre parcours en parallèle, dont un sur l'agilité et l'intelligence artificielle en gestion de projet, et un autre consacré aux jeunes : l'emploi grâce à la certification CAPM du PMI et la finale d'un concours de pitchs étudiants. Entrée : gratuite pour les membres du PMI, 5 000 FCFA pour les étudiants sur justificatif et 20 000 FCFA pour les autres, déjeuner compris. Le même jour, le DevFest Lomé 2026 tenait sa première journée à BlueZone (vois sa carte plus bas). Pour découvrir ce métier, vois la roadmap <a href=\"roadmap.html?id=project-manager\">Chef de Projet IT</a>.", en: "The PMI Togo Chapter, the Togolese branch of the Project Management Institute (the international association of project management professionals), held its annual conference on Saturday, December 12, 2026, from 8:30am to 4pm at Hôtel Sarakawa in Lomé, themed “De la vision à l'impact : transformer le Togo par les projets” (From vision to impact: transforming Togo through projects). The programme included: keynotes, panels, masterclasses and an awards ceremony; in the afternoon, four parallel tracks, including one on agility and artificial intelligence in project management and one for young people: employability through PMI's CAPM certification and the final of a student pitch competition. Entry: free for PMI members, 5,000 FCFA for students with proof of status and 20,000 FCFA for everyone else, lunch included. The same day, DevFest Lomé 2026 held its first day at BlueZone (see its card below). To discover this job, see the <a href=\"roadmap.html?id=project-manager\">IT Project Manager</a> roadmap." },
    "actu.t31.cat": { fr: "Événement", en: "Event" },
    "actu.t30.date": { fr: "Candidatures jusqu'au 31 décembre 2026", en: "Applications until December 31, 2026" },
    "actu.t30.h3": { fr: "Stages à la Commission de l'Union africaine : candidatures jusqu'au 31 décembre 2026", en: "Internships at the African Union Commission: applications until December 31, 2026" },
    "actu.t30.p": { fr: "La Commission de l'Union africaine, à Addis-Abeba (Éthiopie), accueille des stagiaires dans ses départements, dont la division des systèmes d'information, l'équipe ERP et le département Éducation, sciences, technologies et innovation. Le stage dure trois mois, renouvelable une fois, et ne demande aucune expérience. Il s'adresse aux ressortissants d'un pays membre de l'Union africaine, comme le Togo, âgés de 32 ans au plus, en dernière année de licence ou déjà titulaires d'une licence ou d'un master, et parlant une langue de travail de l'Union africaine (le français en fait partie). Attention : le stage n'est pas rémunéré, et le voyage, le logement et la vie sur place sont à la charge du stagiaire. Candidature en ligne sur le portail de recrutement de l'Union africaine, avec son modèle de CV obligatoire, une lettre de motivation, une pièce d'identité, les diplômes certifiés et une lettre de recommandation de son établissement.", en: "The African Union Commission in Addis Ababa (Ethiopia) takes interns in its departments, including the Management Information Systems Division, the ERP team and the Education, Science, Technology and Innovation department. The internship lasts three months, renewable once, and requires no experience. It is open to nationals of an African Union member state, such as Togo, aged 32 or under, in the final year of a bachelor's degree or already holding a bachelor's or master's degree, and fluent in an African Union working language (French is one of them). Note: the internship is unpaid, and travel, accommodation and living costs are the intern's responsibility. Apply online on the African Union recruitment portal, with its mandatory CV template, a motivation letter, an ID document, certified degrees and a recommendation letter from your institution." },
    "actu.t30.cat": { fr: "Stage", en: "Internship" },
    "actu.t29.date": { fr: "Inaugurée le mardi 1er décembre 2026 ; inscriptions définitives jusqu'au 18 décembre 2026", en: "Opened on Tuesday, December 1, 2026; final registration until December 18, 2026" },
    "actu.t29.h3": { fr: "Université de Datcha : la troisième université publique du Togo inaugurée, sans filière informatique pour l'instant", en: "University of Datcha: Togo's third public university opens, with no computer science program for now" },
    "actu.t29.p": { fr: "Le président du Conseil, Faure Gnassingbé, a inauguré le 1er décembre 2026 l'université de Datcha, dans la région des Plateaux : la troisième université publique du pays, après celles de Lomé et de Kara. Elle s'organise en trois instituts (sciences agronomiques et environnementales, sciences et ingénieries biomédicales, intelligences et stratégies territoriales), qui proposeront à terme douze filières. Pour la rentrée 2026-2027, seules cinq filières agronomiques et environnementales sont ouvertes : aucune formation en informatique ou dans le numérique n'est annoncée. Les cours ont commencé le 16 novembre et les inscriptions définitives de première année se poursuivent jusqu'au 18 décembre, selon <a href=\"https://beninwebtv.bj/togo-universite-datcha-inauguration-troisieme-universite-publique/\" target=\"_blank\" rel=\"noopener\">Bénin Web TV</a>. Pour l'informatique dans le public, vois les universités de Lomé et de Kara dans le <a href=\"ecoles.html\">comparateur des écoles</a>.", en: "The President of the Council, Faure Gnassingbé, opened the University of Datcha on December 1, 2026, in the Plateaux region: the country's third public university, after those of Lomé and Kara. It is organized into three institutes (agronomic and environmental sciences, biomedical sciences and engineering, territorial intelligence and strategy), which will eventually offer twelve programs. For the 2026-2027 academic year, only five agronomy and environment programs are open: no computer science or digital program has been announced. Classes started on November 16 and final first-year registration continues until December 18, according to <a href=\"https://beninwebtv.bj/togo-universite-datcha-inauguration-troisieme-universite-publique/\" target=\"_blank\" rel=\"noopener\">Bénin Web TV</a>. For computer science in the public sector, see the universities of Lomé and Kara in the <a href=\"ecoles.html\">school comparison</a>." },
    "actu.t29.cat": { fr: "Éducation", en: "Education" },
    "actu.t28.date": { fr: "Samedi 5 décembre 2026, à partir de 11h, Djanta Tech Hub, Lomé (terminé)", en: "Saturday, December 5, 2026, from 11am, Djanta Tech Hub, Lomé (ended)" },
    "actu.t28.h3": { fr: "Forum Femmes et Intelligence Artificielle : panel, atelier et Awards le 5 décembre au Djanta Tech Hub", en: "Women and Artificial Intelligence Forum: panel, workshop and awards on December 5 at Djanta Tech Hub" },
    "actu.t28.p": { fr: "L'Association des Jeunes Nocodeurs a organisé à Lomé le Forum Femmes et Intelligence Artificielle (FIA), consacré à l'intelligence artificielle, à la cybersécurité et à la place des femmes dans le numérique. Le programme comprenait : un panel sur la création à l'ère de l'IA et les nouveaux enjeux de cybersécurité, un atelier pratique, des rencontres, et la remise des Femmes & IA Awards. Inscription en ligne avec quatre formules : un pass gratuit qui donnait accès aux panels (sans les ateliers), un pass étudiant à 2 500 FCFA (panels, ateliers et attestation de participation), un pass standard à 5 000 FCFA et un pass VIP à 10 000 FCFA. Le pass était envoyé par e-mail, avec un code QR.", en: "The Young No-Coders Association (Association des Jeunes Nocodeurs) held the Women and Artificial Intelligence Forum (Forum Femmes et Intelligence Artificielle, FIA) in Lomé, focused on artificial intelligence, cybersecurity and the place of women in digital technology. The programme included: a panel on creating in the age of AI and new cybersecurity challenges, a hands-on workshop, networking, and the Women & AI Awards (Femmes & IA Awards) ceremony. Online registration with four options: a free pass that gave access to the panels (workshops not included), a student pass at 2,500 FCFA (panels, workshops and certificate of attendance), a standard pass at 5,000 FCFA and a VIP pass at 10,000 FCFA. The pass was sent by email, with a QR code." },
    "actu.t28.cat": { fr: "Événement", en: "Event" },
    "actu.t27.date": { fr: "Samedi 5 décembre 2026, 9h-13h, Institut Français du Togo (Quartier administratif, avenue de Gaulle), Lomé (terminé)", en: "Saturday, December 5, 2026, 9am-1pm, French Institute of Togo (Administrative District, Avenue de Gaulle), Lomé (ended)" },
    "actu.t27.h3": { fr: "Atelier Grok Bot à l'Institut Français : faire travailler un assistant IA avec ses outils, le 5 décembre", en: "Grok Bot workshop at the French Institute: putting an AI assistant to work with your tools, December 5" },
    "actu.t27.p": { fr: "La communauté Cursor Togo a organisé un atelier pour apprendre à brancher l'assistant IA Grok Bot sur ses outils de tous les jours : le connecter à Gmail, Notion, Google Drive, Slack et à son agenda, trier ses e-mails et préparer des réponses, créer des pages et des documents à partir de ses notes, et mettre en place des routines automatiques, comme un résumé chaque matin. Démonstrations en direct, puis mise en pratique. Il était ouvert à tous (étudiants, développeurs, entrepreneurs, professionnels), sans compétence technique requise : il suffisait d'apporter un ordinateur portable. Gratuit, il était complet depuis le 3 décembre 2026.", en: "The Cursor Togo community held a workshop on plugging the Grok Bot AI assistant into everyday tools: connecting it to Gmail, Notion, Google Drive, Slack and your calendar, sorting emails and drafting replies, creating pages and documents from notes, and setting up automatic routines, such as a summary every morning. Live demos, then hands-on practice. It was open to all (students, developers, entrepreneurs, professionals), no technical skills required: participants just had to bring a laptop. Free, and full since December 3, 2026." },
    "actu.t27.cat": { fr: "Événement", en: "Event" },
    "actu.t25.date": { fr: "Candidatures du 1ᵉʳ octobre au 15 décembre 2026 (closes)", en: "Applications from October 1 to December 15, 2026 (closed)" },
    "actu.t25.h3": { fr: "Études en France 2027-2028 : candidatures en licence 1 closes le 15 décembre 2026", en: "Studying in France in 2027-2028: first-year bachelor's applications closed December 15, 2026" },
    "actu.t25.p": { fr: "Pour entrer en première année de licence dans une université française à la rentrée 2027, il faut passer par la procédure « Études en France » de Campus France Togo, ouverte du 1ᵉʳ octobre au 15 décembre 2026, date limite de candidature désormais passée. Elle s'adresse aux élèves de terminale, qui candidatent avant d'avoir les résultats du bac. Le calendrier complet de la procédure 2027-2028 est publié sur le site de Campus France Togo. Ce n'est pas une bourse, mais la procédure d'admission.", en: "To enter the first year of a bachelor's degree at a French university in fall 2027, you must go through Campus France Togo's “Études en France” procedure, open from October 1 to December 15, 2026, the application deadline having now passed. It is aimed at final-year high-school students, who apply before getting their Bac results. The full 2027-2028 procedure calendar is published on the Campus France Togo website. This is not a scholarship but the admission procedure." },
    "actu.t25.cat": { fr: "Éducation", en: "Education" },
    "actu.t23.date": { fr: "Samedi 12 décembre 2026 à BlueZone (8h30-16h30) et dimanche 13 à l'hôtel Sarakawa, Lomé (terminé)", en: "Saturday, December 12, 2026 at BlueZone (8:30am-4:30pm) and Sunday, December 13 at Hôtel Sarakawa, Lomé (ended)" },
    "actu.t23.h3": { fr: "DevFest Lomé 2026 : l'IA et l'agritech étaient au programme, les 12 et 13 décembre, à BlueZone puis à l'hôtel Sarakawa", en: "DevFest Lomé 2026: AI and agritech were on the agenda, December 12 and 13, at BlueZone then Hôtel Sarakawa" },
    "actu.t23.p": { fr: "GDG Lomé, la communauté locale des Google Developer Groups, a tenu sa conférence annuelle les 12 et 13 décembre 2026 à Lomé, sur le thème « Bâtir l'avenir de l'Agritech » : conférences et démonstrations sur l'intelligence artificielle et l'agritech, ateliers pratiques avec les outils Google (cloud, Android, Flutter, Firebase, web), projets de la communauté et pistes de carrière. Elle était ouverte aux étudiants comme aux développeurs, entrepreneurs et curieux. L'inscription était gratuite mais obligatoire. Le samedi 12 (8h30-16h30), « jour 1 » à BlueZone (ancien Canal Olympia Midé), était la journée d'apprentissage : conférences, partages d'expériences et échanges autour de la tech et de l'agritech. Le dimanche 13, « jour 2 » à l'hôtel Sarakawa, était consacré aux panels, au réseautage et aux rencontres avec l'écosystème tech (horaires non publiés avant l'événement). Le même samedi, le PMI Togo tenait sa conférence annuelle à l'hôtel Sarakawa (vois sa carte plus haut). Lieux et dates annoncés par GDG Lomé sur <a href=\"https://www.linkedin.com/posts/devfestlome2026-gdglome-agritech-share-7529092659253116928-LxsA\" target=\"_blank\" rel=\"noopener\">LinkedIn</a> le 19 novembre 2026.", en: "GDG Lomé, the local Google Developer Groups community, held its annual conference on December 12 and 13, 2026 in Lomé, themed “Bâtir l'avenir de l'Agritech” (Building the future of agritech): talks and demos on artificial intelligence and agritech, hands-on workshops with Google tools (cloud, Android, Flutter, Firebase, web), community projects and career opportunities. It was open to students as well as developers, entrepreneurs and anyone curious. Registration was free but required. Saturday the 12th (8:30am-4:30pm), “day 1” at BlueZone (the former Canal Olympia Midé), was the learning day: talks, shared experiences and practical exchanges about tech and agritech. Sunday the 13th, “day 2” at Hôtel Sarakawa, was devoted to panels, networking and meeting the tech ecosystem (hours not published before the event). The same Saturday, PMI Togo held its annual conference at Hôtel Sarakawa (see its card above). Venues and dates announced by GDG Lomé on <a href=\"https://www.linkedin.com/posts/devfestlome2026-gdglome-agritech-share-7529092659253116928-LxsA\" target=\"_blank\" rel=\"noopener\">LinkedIn</a> on November 19, 2026." },
    "actu.t23.cat": { fr: "Événement", en: "Event" },
    "actu.t22.date": { fr: "Du 5 au 7 novembre 2026, Lomé", en: "November 5-7, 2026, Lomé" },
    "actu.t22.h3": { fr: "Afric'innov fête ses dix ans à Lomé, du 5 au 7 novembre 2026", en: "Afric'innov celebrates its tenth anniversary in Lomé, November 5-7, 2026" },
    "actu.t22.p": {
      fr: "Le réseau Afric'innov, né en 2016 avec le soutien de l'Agence française de développement (AFD), fédère plus de 130 structures d'accompagnement des entrepreneurs (incubateurs, accélérateurs) dans 26 pays africains. Son sommet des dix ans a réuni environ 200 participants du Togo et de 17 autres pays à Lomé, autour d'une question : comment accompagner les entrepreneurs à l'ère de l'intelligence artificielle ? Les travaux devaient aboutir le 7 novembre à un « Manifeste de Lomé », suivi d'une feuille de route (expérimentations, initiative AIready, label qualité) et d'un livre blanc.",
      en: "Afric'innov, a network founded in 2016 with support from the French Development Agency (AFD), brings together more than 130 entrepreneur support organizations (incubators, accelerators) in 26 African countries. Its tenth-anniversary summit gathered about 200 participants from Togo and 17 other countries in Lomé, around one question: how to support entrepreneurs in the age of artificial intelligence? The work was to result on November 7 in a \"Lomé Manifesto\", followed by a roadmap (pilots, the AIready initiative, a quality label) and a white paper.",
    },
    "actu.t22.cat": { fr: "Événement", en: "Event" },
    "actu.t24.date": { fr: "Présenté le 3 novembre 2026, inscriptions ouvertes", en: "Presented on November 3, 2026, registration open" },
    "actu.t24.h3": { fr: "SIFA : une formation gratuite aux métiers du numérique pour les 18-35 ans", en: "SIFA: free training in digital careers for 18-35-year-olds" },
    "actu.t24.p": { fr: "Le ministère de l'Éducation nationale présente le programme SIFA (Skills Initiative for Africa), porté par l'Union africaine (AUDA-NEPAD), financé par l'Allemagne (KfW) et opéré au Togo par SAYNA. Il est gratuit et ouvert aux jeunes Togolais de 18 à 35 ans, en trois étapes : une formation en ligne sur la plateforme SAYNA, avec un accompagnement en présentiel dans une quinzaine de hubs (Lomé, Kpalimé, Atakpamé, Sokodé, Kara, Dapaong), dans 10 métiers du numérique (marketing digital, design UX/UI, développement web, WordPress, annotation de données, assistanat virtuel…) ; une certification par un portfolio de projets ; puis une mise en relation avec des entreprises (stages, missions freelance, emplois). Objectif : 1 000 jeunes insérés avant fin 2027. Inscription sur app.sayna.io ou dans un hub partenaire.", en: "The Ministry of National Education presents the SIFA program (Skills Initiative for Africa), led by the African Union (AUDA-NEPAD), funded by Germany (KfW) and run in Togo by SAYNA. It is free and open to young Togolese aged 18 to 35, in three steps: online training on the SAYNA platform, with in-person support in about fifteen hubs (Lomé, Kpalimé, Atakpamé, Sokodé, Kara, Dapaong), in 10 digital careers (digital marketing, UX/UI design, web development, WordPress, data annotation, virtual assistance…); certification through a project portfolio; then connections with companies (internships, freelance missions, jobs). Goal: 1,000 young people in work by the end of 2027. Sign up at app.sayna.io or at a partner hub." },
    "actu.t24.cat": { fr: "Formation", en: "Training" },
    "actu.t21.date": { fr: "Vendredi 30 octobre 2026, UniPod (Université de Lomé)", en: "Friday, October 30, 2026, UniPod (University of Lomé)" },
    "actu.t21.h3": { fr: "D-CLIC : 501 jeunes terminent la 3ᵉ cohorte de formation au numérique", en: "D-CLIC: 501 young people complete the 3rd digital training cohort" },
    "actu.t21.p": {
      fr: "Le 30 octobre 2026, à l'UniPod de l'Université de Lomé, 501 bénéficiaires de la 3ᵉ cohorte du programme « D-CLIC, formez-vous au numérique avec l'OIF » et d'une cohorte spéciale formée dans les centres CLAC ont reçu leur attestation, après environ quatre mois de formation. Six domaines : développement web et mobile, intelligence artificielle, analyse et protection des données, design graphique et fabrication numérique, communication et marketing digital, animation de communautés. Le programme est financé par l'Organisation internationale de la Francophonie et mené par l'incubateur CUBE, qui vise d'abord l'insertion professionnelle (emploi ou création d'entreprise). La prochaine cohorte n'est pas encore annoncée.",
      en: "On October 30, 2026, at the UniPod of the University of Lomé, 501 participants of the 3rd cohort of the program \"D-CLIC, train in digital skills with the OIF\" and of a special cohort trained in the CLAC centers received their certificates, after about four months of training. Six fields: web and mobile development, artificial intelligence, data analysis and protection, graphic design and digital fabrication, digital communication and marketing, community management. The program is funded by the International Organisation of La Francophonie and run by the CUBE incubator, whose main goal is getting people into work (a job or starting a business). The next cohort has not been announced yet.",
    },
    "actu.t21.cat": { fr: "Formation", en: "Training" },
    "actu.t20.date": { fr: "Phase pilote annoncée le 6 octobre 2026", en: "Pilot phase announced on October 6, 2026" },
    "actu.t20.h3": { fr: "Voix du Togo : une plateforme pour apprendre les langues nationales à l'IA", en: "Voice of Togo (Voix du Togo): a platform to teach national languages to AI" },
    "actu.t20.p": {
      fr: "Le ministère de l'Efficacité du Service Public et de la Transformation Numérique, avec l'appui du PNUD, a lancé la phase pilote de « Voix du Togo » : collecter des enregistrements, transcriptions et traductions pour entraîner des modèles d'IA qui comprennent et parlent les langues togolaises, afin que chacun puisse accéder aux services publics, à la santé ou à la justice dans sa langue. Le pilote porte sur le kabyè, l'éwé et le moba ; l'objectif à terme est une cinquantaine de langues. Pour participer : crée un compte avec ton numéro de téléphone sur voixdutogo.gouv.tg, indique les langues que tu parles, lis ou écris, puis lis des textes à voix haute, transcris, traduis ou vérifie les contributions des autres. Les contributions sont rémunérées, selon le portail officiel du gouvernement. Un atelier de présentation du challenge est annoncé sur LinkedIn pour le samedi 5 décembre 2026 à 16h, au CETEF Togo 2000 (pavillon Oti, à l'étage, zone institutionnelle), à Lomé : objectifs du challenge, collecte des données dans les langues locales et façons de les valoriser. L'annonce ne précise ni l'organisateur ni les conditions d'entrée.",
      en: "The Ministry of Public Service Efficiency and Digital Transformation, with support from UNDP, has launched the pilot phase of \"Voice of Togo\" (Voix du Togo): collecting recordings, transcriptions and translations to train AI models that understand and speak Togolese languages, so that everyone can access public services, health care or justice in their own language. The pilot covers Kabiye, Ewe and Moba; the long-term goal is about fifty languages. To take part: create an account with your phone number on voixdutogo.gouv.tg, list the languages you speak, read or write, then read texts aloud, transcribe, translate or check other people's contributions. Contributions are paid, according to the government's official portal. A workshop presenting the challenge is announced on LinkedIn for Saturday, December 5, 2026 at 4pm, at CETEF Togo 2000 (Oti pavilion, upstairs, institutional zone) in Lomé: the challenge's goals, collecting data in local languages and ways to promote them. The announcement names neither the organizer nor the entry conditions.",
    },
    "actu.t20.cat": { fr: "Gouvernement", en: "Government" },
    "actu.t19.date": { fr: "Rentrée le 26 octobre 2026", en: "Intake on October 26, 2026" },
    "actu.t19.h3": { fr: "ESIG Global Success : rentrée de la formation modulaire le 26 octobre 2026", en: "ESIG Global Success: modular training starts October 26, 2026" },
    "actu.t19.p": {
      fr: "Le centre de formation modulaire de l'ESIG Global Success (Lomé) avait ouvert les inscriptions pour sa rentrée du 26 octobre 2026, annoncée sur l'affiche officielle de l'école. Ce sont des parcours courts et qualifiants, organisés en modules, pour se former vite, monter en compétences ou se reconvertir. Côté numérique : développement web et création de sites avec les outils IA, initiation à la data et à l'IA, maintenance informatique, réseaux et cybersécurité, marketing digital, infographie. Admission sur dossier et entretien, tarif sur devis. À ne pas confondre avec les cursus diplômants BTS, Licence et Master de l'école, dont la rentrée a eu lieu le 15 septembre. Contact : +228 79 77 36 36 ou formation@esig.tg.",
      en: "The modular training center of ESIG Global Success (Lomé) had opened registration for its October 26, 2026 intake, announced on the school's official poster. These are short, qualifying tracks organized in modules, to train quickly, upskill or change careers. On the digital side: web development and website creation with AI tools, introduction to data and AI, IT maintenance, networks and cybersecurity, digital marketing, graphic design. Admission based on application and interview, price on quote. Not to be confused with the school's BTS, Bachelor's and Master's degree programs, which started on September 15. Contact: +228 79 77 36 36 or formation@esig.tg.",
    },
    "actu.t19.cat": { fr: "Formation", en: "Training" },
    "actu.t18.date": {
      fr: "Samedi 24 octobre 2026, 9h-12h, Institute Polytechnic Defitech (Lomé)",
      en: "Saturday, October 24, 2026, 9am-12pm, Institute Polytechnic Defitech (Lomé)",
    },
    "actu.t18.h3": { fr: "GitHub Dev Days Lomé : atelier pratique GitHub Copilot", en: "GitHub Dev Days Lomé: hands-on GitHub Copilot workshop" },
    "actu.t18.p": {
      fr: "Atelier gratuit consacré à GitHub Copilot (développement assisté par l'IA), organisé dans le cadre de la série mondiale communautaire GitHub Dev Days (1ᵉʳ septembre - 31 octobre 2026), aujourd'hui terminée. Il était ouvert à tous les niveaux : étudiants, développeurs en poste, simples curieux. Seul prérequis : un ordinateur portable et un compte GitHub (gratuit à créer).",
      en: "Free workshop on GitHub Copilot (AI-assisted development), held as part of the global community-led GitHub Dev Days series (September 1 - October 31, 2026), which is now over. It was open to all levels: students, working developers, the simply curious. Only requirement: a laptop and a free GitHub account.",
    },
    "actu.t18.cat": { fr: "Formation", en: "Training" },
    "actu.t15.date": { fr: "5-8 octobre 2026", en: "October 5-8, 2026" },
    "actu.t15.h3": { fr: "Nana Tech : formation à l'IA pour chercheuses, enseignantes-chercheuses et doctorantes", en: "Nana Tech: AI training for women researchers, professors and PhD students" },
    "actu.t15.p": {
      fr: "Programme national Nana Tech pour accompagner la montée en compétences des femmes chercheuses\n             togolaises en intelligence artificielle, du 5 au 8 octobre 2026 à l'UniPod (Université de Lomé).\n             Deux parcours : IT (notions de code requises, Python conseillé) et non-IT (ouvert sans prérequis\n             technique, tous domaines dont santé, droit, lettres, SHS, éducation). Au programme : fondements\n             et éthique de l'IA, recherche augmentée avec des outils d'IA générative, analyse de données,\n             projets pratiques. Formation ouverte aux femmes en situation de handicap. Candidatures closes le 29 septembre 2026.",
      en: "National Nana Tech program to support the upskilling of Togolese women researchers in artificial intelligence, October 5-8, 2026 at UniPod (University of Lomé). Two tracks: IT (coding basics required, Python recommended) and non-IT (open with no technical prerequisites, any field including health, law, humanities, social sciences, education). Program: foundations and ethics of AI, AI-augmented research with generative AI tools, data analysis, hands-on projects. Open to women with disabilities. Applications closed on September 29, 2026.",
    },
    "actu.t15.cat": { fr: "Formation", en: "Training" },
    "actu.t16.date": { fr: "Inscriptions du 1ᵉʳ au 30 septembre 2026 (closes)", en: "Registration September 1-30, 2026 (closed)" },
    "actu.t16.h3": { fr: "Fata recrute ses ambassadeurs togolais pour la cohorte 2027", en: "Fata recruits its Togolese ambassadors for the 2027 cohort" },
    "actu.t16.p": {
      fr: "L'école de programmation en ligne et gratuite Fata (fondée en Guinée, communauté panafricaine) a ouvert son programme d'ambassadeurs au Togo, pour faire grandir la communauté togolaise autour de son application mobile d'apprentissage du développement web : les candidatures étaient ouvertes à tous les étudiants du 1ᵉʳ au 30 septembre 2026.",
      en: "Fata, a free online programming school founded in Guinea with a pan-African community, opened its ambassador program in Togo to grow the Togolese community around its mobile web-development learning app: applications were open to all students from September 1 to 30, 2026.",
    },
    "actu.t16.cat": { fr: "Écosystème", en: "Ecosystem" },

    "temoignages.hero.title": {
      fr: 'Convaincs tes <span class="hero-accent">parents</span>',
      en: 'Convince your <span class="hero-accent">parents</span>',
    },
    "share.calendrier.btn": { fr: "Partager sur WhatsApp", en: "Share on WhatsApp" },
    "share.calendrier.text": { fr: "Tu viens d'avoir ton bac ? Résultats, inscriptions, concours et rentrée : les étapes dans l'ordre, et les dates école par école, sur WIYAO :", en: "Just got your Bac? Results, registrations, entrance exams and start of classes: the steps in order, plus the dates school by school, on WIYAO:" },
    "share.temoignages.btn": { fr: "Partager avec tes parents sur WhatsApp", en: "Share with your parents on WhatsApp" },
    "share.temoignages.text": { fr: "La tech, un vrai métier au Togo ? Chiffres sourcés, secteurs qui recrutent et parcours vérifiés de Togolais·es qui y ont fait carrière, sur WIYAO :", en: "Is tech a real career in Togo? Sourced figures, sectors that are hiring and verified stories of Togolese people who built a career in it, on WIYAO:" },
    "temoignages.hero.subtitle": { fr: "Les chiffres du numérique togolais et le parcours de Togolais qui t'ont précédé : de quoi répondre, arguments à l'appui, à l'éternel « et si tu faisais plutôt… ».", en: "The figures behind Togo's digital sector and the journeys of Togolese people who came before you: everything you need to answer, with evidence, the familiar \"why not do something else instead…\"." },

    "faq.hero.title": {
      fr: 'Questions <span class="hero-accent">fréquentes</span>',
      en: 'Frequently asked <span class="hero-accent">questions</span>',
    },
    "faq.hero.subtitle": { fr: "Les questions les plus fréquentes sur WIYAO, et leurs réponses, réunies en un seul endroit.", en: "The most frequently asked questions about WIYAO, and their answers, gathered in one place." },
    "faq.badge": { fr: "Aide &amp; réponses", en: "Help &amp; answers" },
    "contact.hero.title": {
      fr: 'Contacte-<span class="hero-accent">nous</span>',
      en: 'Contact <span class="hero-accent">us</span>',
    },
    "contact.hero.subtitle": { fr: "Une question, une remarque ou une correction à signaler ? Écris-nous. Pour suggérer une école, une entreprise ou un événement, rends-toi plutôt sur la page <a href=\"proposer.html\">Proposer un contenu</a>.", en: "A question, a comment or a correction to report? Write to us. To suggest a school, a company or an event, please use the <a href=\"proposer.html\">Suggest content</a> page instead." },
    "proposer.hero.title": {
      fr: 'Proposer <span class="hero-accent">un contenu</span>',
      en: 'Suggest <span class="hero-accent">content</span>',
    },
    "proposer.hero.subtitle": { fr: "Une école, une entreprise, une communauté ou un événement tech togolais manque sur WIYAO ? Propose-le : chaque suggestion est vérifiée à partir de sources fiables avant d'être publiée.", en: "Is a Togolese school, company, community or tech event missing from WIYAO? Suggest it: every suggestion is checked against reliable sources before it is published." },


    "recherche.hero.title": {
      fr: 'Cherche <span class="hero-accent">n\'importe quoi</span> sur WIYAO',
      en: 'Search for <span class="hero-accent">anything</span> on WIYAO',
    },
    "recherche.hero.subtitle": { fr: "Une seule recherche pour l'ensemble du site, en français comme en anglais : roadmaps, écoles, écosystème togolais, bourses, stages et emploi, actualités, témoignages et FAQ.", en: "A single search across the entire site, in English or French: roadmaps, schools, the Togolese ecosystem, scholarships, internships and jobs, news, testimonials and FAQ." },
    "recherche.suggestions.label": {
      fr: "Essaie par exemple",
      en: "Try for example",
    },
    "recherche.categories.label": {
      fr: "Parcourir par catégorie",
      en: "Browse by category",
    },

    "error404.title": { fr: "Page introuvable", en: "Page not found" },
    "error404.subtitle": { fr: "Cette page n'existe pas ou n'existe plus, à moins que son adresse ne comporte une faute de frappe.", en: "This page does not exist or no longer exists, unless its address contains a typo." },
    "error404.cta.home": { fr: "Retour à l'accueil", en: "Back to home" },
    "error404.cta.search": { fr: "Rechercher sur WIYAO", en: "Search WIYAO" },
    "error404.note": { fr: "Si tu penses qu'un lien est rompu, signale-le-nous depuis la page <a href=\"contact.html\">Contact</a>.", en: "If you believe a link is broken, please report it via the <a href=\"contact.html\">Contact</a> page." },

    "about.hero.title": {
      fr: 'À propos &amp; <span class="hero-accent">méthodologie</span>',
      en: 'About &amp; <span class="hero-accent">methodology</span>',
    },
    "about.hero.subtitle": { fr: "Comment le contenu de WIYAO est conçu, vérifié et tenu à jour : la méthode, les sources et les principes qui fondent sa fiabilité.", en: "How WIYAO's content is designed, verified and kept up to date: the method, the sources and the principles behind its reliability." },

    "mentions.hero.title": {
      fr: 'Mentions <span class="hero-accent">légales</span>',
      en: 'Legal <span class="hero-accent">notice</span>',
    },
    "mentions.hero.subtitle": { fr: "L'éditeur de WIYAO, l'hébergement du site et les conditions dans lesquelles son contenu peut être réutilisé.", en: "WIYAO's publisher, the site's hosting, and the conditions under which its content may be reused." },
    "mentions.hero.updated": {
      fr: "Dernière mise à jour : septembre 2026",
      en: "Last updated: September 2026",
    },

    "confidentialite.hero.title": {
      fr: 'Politique de <span class="hero-accent">confidentialité</span>',
      en: 'Privacy <span class="hero-accent">policy</span>',
    },
    "confidentialite.hero.subtitle": { fr: "Ce que WIYAO fait, et surtout ce qu'il ne fait pas, des informations liées à ton utilisation du site.", en: "What WIYAO does, and above all what it does not do, with information related to your use of the site." },
    "confidentialite.hero.updated": {
      fr: "Dernière mise à jour : octobre 2026",
      en: "Last updated: October 2026",
    },

    "cgu.hero.title": {
      fr: 'Conditions <span class="hero-accent">d\'utilisation</span>',
      en: 'Terms of <span class="hero-accent">use</span>',
    },
    "cgu.hero.subtitle": { fr: "Les règles qui encadrent l'utilisation de WIYAO, à lire avant de parcourir le site.", en: "The rules governing the use of WIYAO, to be read before browsing the site." },
    "cgu.hero.updated": {
      fr: "Dernière mise à jour : septembre 2026",
      en: "Last updated: September 2026",
    },

    "about.s1.h2": { fr: "Le projet", en: "The project" },
    "about.s1.p1": {
      fr: 'WIYAO est un projet communautaire indépendant, sans statut commercial, créé et maintenu à titre personnel par Crédo Ahiafor. L\'idée vient de son propre parcours de bachelier en 2017 : intéressé par le numérique depuis le lycée, il a dû batailler contre sa mère (qui le voyait en pharmacie) et son père (qui le voyait en architecture) pour choisir l\'informatique. Direction l\'UCAO sur les conseils d\'une tante, puis trois spécialisations différentes avant un transfert vers l\'ESGIS suggéré par un ami — en partie parce que son master y durait deux ans au lieu de trois. À chaque étape, il n\'avait pas les bonnes informations pour décider lui-même ; ce sont la famille et les proches qui choisissaient à sa place. WIYAO existe pour que le prochain bachelier togolais ait, dès le départ, les informations comparables qui lui ont manqué. Ce n\'est pas une startup : pas de compte à créer, pas d\'abonnement, pas de publicité, rien à vendre.',
      en: 'WIYAO is an independent community project, with no commercial status, created and maintained personally by Crédo Ahiafor. The idea comes from his own path as a high-school graduate in 2017: interested in digital technology since secondary school, he had to push back against his mother (who saw him in pharmacy) and his father (who saw him in architecture) to choose computer science. He headed to UCAO on his aunt\'s advice, then went through three different specializations before transferring to ESGIS on a friend\'s suggestion — partly because its master\'s program took two years instead of three. At every step, he lacked the right information to decide for himself; it was family and people around him who chose instead. WIYAO exists so the next Togolese high-school graduate has, from the start, the comparable information he didn\'t have. It\'s not a startup: no account to create, no subscription, no ads, nothing to sell.',
    },
    "about.s1.p2.intro": {
      fr: "C'est un guide qui accompagne le bachelier togolais à chaque étape de son parcours tech :",
      en: "It's a guide that walks the Togolese bachelier through every step of their tech journey:",
    },
    "about.s1.p2.list": {
      fr: "<li>Orientation</li><li>Choix de domaine, de filière et d'université</li><li>Roadmaps de carrière et de compétences</li><li>Bourses, stages et emploi</li><li>Écosystème local à connaître</li>",
      en: "<li>Orientation</li><li>Choosing a domain, a track and a university</li><li>Career and skill roadmaps</li><li>Scholarships, internships and jobs</li><li>The local ecosystem worth knowing</li>",
    },
    "about.s1.p2.outro": {
      fr: 'Le site est gratuit, utilisable sans inscription, et hébergé par Cloudflare : détails complets dans les <a href="mentions-legales.html">mentions légales</a> et la <a href="politique-confidentialite.html">politique de confidentialité</a>.',
      en: 'The site is free, usable without registration, and hosted by Cloudflare: full details in the <a href="mentions-legales.html">legal notice</a> and the <a href="politique-confidentialite.html">privacy policy</a>.',
    },
    "about.s2.h2": { fr: "Roadmaps par métier", en: "Role-based roadmaps" },
    "about.s2.p.intro": {
      fr: "Les 60 roadmaps par métier s'appuient sur une recherche des offres d'emploi et fiches de poste réellement publiées sur des plateformes togolaises, afin d'identifier les compétences concrètement demandées par les employeurs locaux :",
      en: "The 60 role-based roadmaps are built from research into job postings and role descriptions actually published on Togolese platforms, to identify the skills local employers actually ask for:",
    },
    "about.s2.p.list": {
      fr: '<li><a href="https://emploi.tg" target="_blank" rel="noopener">emploi.tg</a></li><li><a href="https://novojob.com" target="_blank" rel="noopener">novojob.com</a></li><li><a href="https://www.jobrelais.com" target="_blank" rel="noopener">JobRelais</a></li><li>l\'<a href="https://digital.gouv.tg/recrutements" target="_blank" rel="noopener">Agence Togo Digital</a></li><li>et d\'autres sites d\'offres d\'emploi togolais</li>',
      en: '<li><a href="https://emploi.tg" target="_blank" rel="noopener">emploi.tg</a></li><li><a href="https://novojob.com" target="_blank" rel="noopener">novojob.com</a></li><li><a href="https://www.jobrelais.com" target="_blank" rel="noopener">JobRelais (Job Relay)</a></li><li><a href="https://digital.gouv.tg/recrutements" target="_blank" rel="noopener">Togo Digital Agency</a></li><li>and other Togolese job sites</li>',
    },
    "about.s2.p.outro": {
      fr: "Ce contenu est complété par des ressources d'apprentissage reconnues (documentation officielle, cours en ligne francophones et internationaux).",
      en: "This content is complemented by well-established learning resources (official documentation, French and international online courses).",
    },
    "about.s3.h2": { fr: "Roadmaps par compétence", en: "Skill-based roadmaps" },
    "about.s3.p": {
      fr: 'Les 29 roadmaps par compétence suivent une taxonomie standard de l\'industrie (langages, frameworks, outils, pratiques), cohérente avec les référentiels internationaux du secteur, pour rester alignées avec les attentes du marché au-delà du seul contexte togolais.',
      en: 'The 29 skill-based roadmaps follow a standard industry taxonomy (languages, frameworks, tools, practices), consistent with international references in the field, to stay aligned with market expectations beyond the Togolese context alone.',
    },
    "about.test.h2": {
      fr: "Le test d'orientation : méthode et limites",
      en: "The orientation test: method and limits",
    },
    "about.test.p1": {
      fr: "Le test pose 15 questions. Les 8 premières décrivent des goûts ou des situations : chaque réponse donne un point à l'un des 7 domaines de la tech, et « Aucune de ces réponses ne me ressemble » n'en donne à aucun. Le domaine qui a le plus de points devient ton résultat ; si un autre domaine le suit à un point près, le résultat le signale. Si tu ne te reconnais dans aucune réponse, le test s'arrête là et t'invite à découvrir les 7 domaines.",
      en: "The test asks 15 questions. The first 8 describe interests or situations: each answer gives one point to one of the 7 tech fields, and \"None of these sounds like me\" gives a point to none. The field with the most points becomes your result; if another field is just one point behind, the result says so. If none of the answers sounds like you, the test stops there and invites you to discover the 7 fields.",
    },
    "about.test.p2": {
      fr: "Viennent ensuite 2 questions propres à ton domaine, qui classent ses métiers, puis 5 questions pratiques : série du bac, niveau d'études visé, ville, public ou privé, priorité. Elles ne changent pas ton domaine : elles servent à le relier aux écoles du comparateur, avec pour chaque école la liste des critères remplis (✓), non remplis (✗) ou inconnus (?).",
      en: "Then come 2 questions specific to your field, which rank its roles, and 5 practical questions: bac series, target level of study, city, public or private, priority. They don't change your field: they link it to the schools in the comparison, showing for each school the criteria that are met (✓), not met (✗) or unknown (?).",
    },
    "about.test.p3": {
      fr: "La série du bac sert seulement à écarter : une école qui publie les séries qu'elle accepte, sans la tienne, passe en fin de liste. Les autres gardent leur rang, que ta série y soit confirmée (✓) ou non publiée (?, « à demander ») : la plupart des écoles ne publient pas cette liste, et elles ne doivent pas être désavantagées pour autant. Ces séries viennent de ce que les écoles publient (pages d'admission, appels à candidatures).",
      en: "The bac series is only used to rule out: a school that publishes the series it accepts, without yours, moves to the end of the list. The others keep their rank, whether your series is confirmed there (✓) or not published (?, \"ask\"): most schools don't publish this list, and they shouldn't be penalized for it. These series come from what the schools publish (admission pages, calls for applications).",
    },
    "about.test.p4": {
      fr: "Ce que le test ne fait pas : ce n'est pas un test psychologique validé scientifiquement. Il n'a pas été étalonné sur des élèves togolais et ne mesure ni tes aptitudes ni tes notes. Une série acceptée ne garantit pas l'admission (notes, concours, places disponibles). Il ne remplace ni un conseiller d'orientation, ni un échange avec quelqu'un qui exerce le métier : prends-le comme un point de départ, puis vérifie auprès des écoles.",
      en: "What the test doesn't do: it is not a scientifically validated psychological test. It hasn't been calibrated on Togolese students and measures neither your abilities nor your grades. An accepted series doesn't guarantee admission (grades, entrance exams, available places). It doesn't replace a guidance counselor or a conversation with someone who does the job: take it as a starting point, then check with the schools.",
    },
    "about.test.p5": {
      fr: "Tes réponses restent dans ton navigateur : rien n'est enregistré ni envoyé, et elles disparaissent quand tu quittes la page.",
      en: "Your answers stay in your browser: nothing is saved or sent, and they disappear when you leave the page.",
    },
    "about.s4.h2": { fr: "Limites et mises à jour", en: "Limitations and updates" },
    "about.s4.p1": {
      fr: 'Le marché de l\'emploi et l\'écosystème tech togolais évoluent vite : certaines informations (contacts, programmes de formation, structures citées dans l\'<a href="ecosysteme.html">écosystème togolais</a>) peuvent changer. Vérifie toujours directement auprès des établissements et organismes concernés avant de t\'engager.',
      en: 'The job market and the Togolese tech ecosystem evolve quickly: some information (contacts, training programs, organizations listed in the <a href="ecosysteme.html">Togolese ecosystem</a>) may change. Always check directly with the relevant institutions and organizations before committing.',
    },
    "about.s4.p2": {
      fr: "Contenu vérifié pour la dernière fois en septembre 2026 (60 métiers, 29 compétences).",
      en: "Content last verified in September 2026 (60 roles, 29 skills).",
    },
    "mentions.s1.h2": { fr: "Éditeur du site", en: "Site publisher" },
    "mentions.s1.p1": {
      fr: 'WIYAO fait partie d\'<a href="https://ouragrove.io/" target="_blank" rel="noopener">OuraGrove</a>, une initiative indépendante qui conçoit des outils éducatifs gratuits, fondée par Koffi Jean-Marie Amedjonekou. Il est édité et maintenu par <a href="https://www.linkedin.com/in/credoahiafor/" target="_blank" rel="noopener">Crédo Ahiafor</a>. Il n\'est affilié à aucune administration ni institution togolaise citée sur le site.',
      en: 'WIYAO is part of <a href="https://ouragrove.io/" target="_blank" rel="noopener">OuraGrove</a>, an independent initiative that designs free educational tools, founded by Koffi Jean-Marie Amedjonekou. It is published and maintained by <a href="https://www.linkedin.com/in/credoahiafor/" target="_blank" rel="noopener">Crédo Ahiafor</a>. It is not affiliated with any Togolese administration or institution mentioned on the site.',
    },
    "mentions.s1.p2": {
      fr: "Crédo Ahiafor en est également le directeur de la publication, au sens du Code de la presse et de la communication (loi n°2020-001).",
      en: "Crédo Ahiafor is also the publication director, within the meaning of the Press and Communication Code (law n°2020-001).",
    },
    "mentions.s1.p3.list": {
      fr: '<li><strong>Email :</strong> <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a></li><li><strong>Téléphone :</strong> <a href="tel:+22892236379">+228 92 23 63 79</a> · <a href="tel:+22899113199">+228 99 11 31 99</a></li><li><strong>Adresse :</strong> Lomé, Togo</li>',
      en: '<li><strong>Email:</strong> <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a></li><li><strong>Phone:</strong> <a href="tel:+22892236379">+228 92 23 63 79</a> · <a href="tel:+22899113199">+228 99 11 31 99</a></li><li><strong>Address:</strong> Lomé, Togo</li>',
    },
    "mentions.s2.h2": { fr: "Hébergement", en: "Hosting" },
    "mentions.s2.p": {
      fr: 'Le site est hébergé par Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis : <a href="https://www.cloudflare.com" target="_blank" rel="noopener">cloudflare.com</a>.',
      en: 'The site is hosted by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, United States: <a href="https://www.cloudflare.com" target="_blank" rel="noopener">cloudflare.com</a>.',
    },
    "mentions.s3.h2": { fr: "Propriété intellectuelle", en: "Intellectual property" },
    "mentions.s3.p": {
      fr: 'Le code du site appartient à son éditeur : tous droits réservés. Les contenus rédigés par WIYAO (roadmaps, fiches écoles, guides, textes du site) sont proposés à titre informatif et peuvent être réutilisés à titre non commercial en citant la source.',
      en: 'The site\'s code belongs to its publisher: all rights reserved. Content written by WIYAO (roadmaps, school profiles, guides, site text) is provided for informational purposes and may be reused for non-commercial purposes with attribution.',
    },
    "mentions.s4.h2": { fr: "Transactions électroniques", en: "Electronic transactions" },
    "mentions.s4.p": {
      fr: "WIYAO ne réalise aucune transaction électronique : pas de vente, pas de paiement, pas de contrat conclu en ligne. La loi n°2017-007 relative aux transactions électroniques, qui encadre notamment le commerce électronique togolais, ne s'applique donc pas aux activités du site.",
      en: "WIYAO carries out no electronic transaction: no sale, no payment, no contract concluded online. Law n°2017-007 on electronic transactions, which notably governs Togolese e-commerce, therefore does not apply to the site's activities.",
    },
    "mentions.s5.h2": { fr: "Responsabilité", en: "Liability" },
    "mentions.s5.p": {
      fr: 'Les informations publiées (dates d\'admission, filières, coordonnées d\'écoles ou d\'employeurs) proviennent de sources publiques vérifiées au moment de la rédaction, mais peuvent évoluer. Vérifie toujours les informations sensibles directement auprès des établissements concernés avant de t\'engager : voir aussi la page <a href="about.html">À propos &amp; méthodologie</a>.',
      en: 'The information published (admission dates, programs, contact details for schools or employers) comes from public sources verified at the time of writing, but may change. Always check sensitive information directly with the relevant institutions before committing: see also the <a href="about.html">About &amp; methodology</a> page.',
    },
    "mentions.s6.h2": { fr: "Droit applicable", en: "Governing law" },
    "mentions.s6.p": {
      fr: 'Ces mentions légales sont régies par le droit togolais. Pour les modalités de résolution des litiges, voir les <a href="conditions-utilisation.html">Conditions d\'utilisation</a>.',
      en: 'This legal notice is governed by Togolese law. For dispute resolution details, see the <a href="conditions-utilisation.html">Terms of Use</a>.',
    },
    "mentions.s7.h2": { fr: "Mise à jour de ces mentions légales", en: "Updates to this legal notice" },
    "mentions.s7.p": {
      fr: "Ces mentions légales peuvent être mises à jour à tout moment, notamment pour refléter un changement dans le fonctionnement du site ou dans la réglementation applicable.",
      en: "This legal notice may be updated at any time, in particular to reflect a change in how the site works or in applicable regulations.",
    },

    "conf.s1.h2": { fr: "1. Généralités", en: "1. General" },
    "conf.s1.p1": {
      fr: "La présente politique de confidentialité tient compte de la loi n°2019-014 du 29 octobre 2019 relative à la protection des données à caractère personnel, applicable au Togo.",
      en: "This privacy policy takes into account law n°2019-014 of October 29, 2019 on the protection of personal data, applicable in Togo.",
    },
    "conf.s1.p2": {
      fr: 'WIYAO est un projet communautaire indépendant, édité et maintenu à titre personnel par <a href="https://www.linkedin.com/in/credoahiafor/" target="_blank" rel="noopener">Crédo Ahiafor</a> : voir les <a href="mentions-legales.html">mentions légales</a>. L\'accès et la navigation sur WIYAO sont volontaires et gratuits et confèrent automatiquement à la personne intéressée le statut de « Visiteur » (ci-après, « Visiteur », « vous »).',
      en: 'WIYAO is an independent community project, published and maintained personally by <a href="https://www.linkedin.com/in/credoahiafor/" target="_blank" rel="noopener">Crédo Ahiafor</a>: see the <a href="mentions-legales.html">legal notice</a>. Access to and browsing of WIYAO are voluntary and free, and automatically grant the person concerned the status of "Visitor" (hereinafter, "Visitor", "you").',
    },
    "conf.s1.p3": {
      fr: "Le site ne proposant ni compte, ni inscription, ni candidature en ligne, il n'existe pas de statut « Utilisateur » distinct : tout le monde navigue sur WIYAO en tant que Visiteur, y compris pour utiliser le test d'orientation ou suivre sa progression sur les roadmaps.",
      en: 'Since the site offers no account, no registration and no online application, there is no separate "User" status: everyone browses WIYAO as a Visitor, including to use the orientation test or track progress on roadmaps.',
    },
    "conf.s2.h2": { fr: "2. Collecte de données personnelles", en: "2. Personal data collection" },
    // Pied de page (identique sur les 20 pages).
    // Formulaires Contact / Proposer, recherche (UX copy, 2026-10-09).
    "form.required": { fr: "Tous les champs avec un <span class=\"required-mark\">*</span> sont obligatoires.", en: "All fields marked <span class=\"required-mark\">*</span> are required." },
    "form.name": { fr: "Nom et prénom(s)", en: "Full name" },
    "form.name.ph": { fr: "Ex : Afi Mensah", en: "e.g. Afi Mensah" },
    "form.email": { fr: "E-mail", en: "Email" },
    "form.email.ph": { fr: "ton@email.com", en: "you@email.com" },
    "form.submit": { fr: "Envoyer le message", en: "Send message" },
    "form.status.sending": { fr: "Envoi en cours…", en: "Sending…" },
    "form.status.sent.contact": { fr: "Merci, ton message est bien parti : on te répond à l'adresse e-mail que tu as indiquée.", en: "Thanks, your message has been sent: we'll reply to the email address you entered." },
    "form.status.sent.proposer": { fr: "Merci, ta proposition est bien partie : on la vérifie avant de l'ajouter, et on te répond à l'adresse e-mail que tu as indiquée.", en: "Thanks, your suggestion has been sent: we'll check it before adding it, and reply to the email address you entered." },
    "form.status.rate": { fr: "Tu as envoyé plusieurs messages en peu de temps : réessaie dans quelques minutes.", en: "You sent several messages in a short time: try again in a few minutes." },
    "form.status.error": { fr: "L'envoi n'a pas abouti. Réessaie dans un instant, ou", en: "Sending failed. Try again in a moment, or" },
    "form.status.mailto": { fr: "ouvre ta messagerie avec ce message", en: "open your email app with this message" },
    "form.trap": { fr: "Ne remplis pas ce champ", en: "Leave this field empty" },
    "form.note": { fr: "Ton message arrive directement dans la boîte e-mail de WIYAO, et on te répond à l'adresse que tu as indiquée. Ce qu'il devient est expliqué dans la <a href=\"politique-confidentialite.html\">politique de confidentialité</a>.", en: "Your message goes straight to WIYAO's inbox, and we reply to the email address you entered. What happens to it is explained in the <a href=\"politique-confidentialite.html\">privacy policy</a>." },
    "contact.intro.title": { fr: "Nous laisser<br>un message", en: "Leave us<br>a message" },
    "contact.intro.desc": { fr: "Une question ou une correction à signaler : écris-nous, on répond directement par email.", en: "A question or a correction to report? Write to us: we reply directly by email." },
    "contact.detail.email": { fr: "E-mail", en: "Email" },
    "contact.detail.phone": { fr: "Téléphone", en: "Phone" },
    "contact.detail.address": { fr: "Adresse", en: "Address" },
    "recherche.categories.aria": { fr: "Catégories du site", en: "Site sections" },
    "backtotop": { fr: "Retour en haut de page", en: "Back to top" },
    "backtotop.sommaire": { fr: "Remonter au sommaire", en: "Back to the table of contents" },
    "backtotop.contenu": { fr: "Remonter au début du contenu", en: "Back to the start of the content" },
    "contact.form.subject": { fr: "Ton sujet", en: "Subject" },
    "contact.form.subject.ph": { fr: "Ex : une erreur sur la fiche d'une école", en: "e.g. A mistake on a school's page" },
    "contact.form.message": { fr: "Ton message", en: "Your message" },
    "contact.form.message.ph": { fr: "Dis-nous ce que tu as remarqué ou ce que tu cherches.", en: "Tell us what you noticed or what you're looking for." },
    "proposer.form.type": { fr: "Type de contenu", en: "Type of content" },
    "proposer.form.type.choose": { fr: "Choisis un type", en: "Pick a type" },
    "proposer.form.type.event": { fr: "Événement (meetup, conférence, hackathon...)", en: "Event (meetup, conference, hackathon...)" },
    "proposer.form.type.community": { fr: "Communauté (groupe, association, collectif...)", en: "Community (group, association, collective...)" },
    "proposer.form.type.school": { fr: "Établissement (école, université, centre de formation)", en: "Institution (school, university, training center)" },
    "proposer.form.type.company": { fr: "Entreprise (employeur, offre de stage ou d'emploi)", en: "Company (employer, internship or job offer)" },
    "proposer.form.type.project": { fr: "Réalisation (application, site, outil publié)", en: "Project (published app, website or tool)" },
    "proposer.form.type.other": { fr: "Autre ressource", en: "Other resource" },
    "proposer.form.city": { fr: "Ville", en: "City" },
    "proposer.form.city.ph": { fr: "Ex : Lomé, Kara...", en: "e.g. Lomé, Kara..." },
    "proposer.form.name": { fr: "Nom", en: "Name" },
    "proposer.form.name.ph": { fr: "Ex : DevFest Lomé, GDG Lomé, ESGIS, Semoa...", en: "e.g. DevFest Lomé, GDG Lomé, ESGIS, Semoa..." },
    "proposer.form.link": { fr: "Lien ou source de vérification", en: "Link or source to verify it" },
    "proposer.form.link.ph": { fr: "Site web, page Facebook, groupe WhatsApp public...", en: "Website, Facebook page, public WhatsApp group..." },
    "proposer.form.date": { fr: "Date (si applicable)", en: "Date (if relevant)" },
    "proposer.form.date.ph": { fr: "Ex : 15 novembre 2026, ou récurrent", en: "e.g. November 15, 2026, or recurring" },
    "proposer.form.desc": { fr: "Description courte", en: "Short description" },
    "proposer.form.desc.ph": { fr: "En quelques phrases : quoi, pour qui, pourquoi ça a sa place sur WIYAO", en: "In a few sentences: what it is, who it's for, why it belongs on WIYAO" },
    "search.input.ph": { fr: "Ex : cybersécurité, Kara, bourse, Gozem, IAI-Togo...", en: "e.g. Kara, Gozem, IAI-Togo, data, DevOps..." },
    "search.input.aria": { fr: "Rechercher sur tout WIYAO", en: "Search all of WIYAO" },
    "hero.reassure.free": { fr: "Gratuit", en: "Free" },
    "legal.title": { fr: "Informations légales", en: "Legal information" },
    "legal.close": { fr: "Fermer", en: "Close" },
    "legal.tab.mentions": { fr: "Mentions légales", en: "Legal notice" },
    "legal.tab.privacy": { fr: "Confidentialité", en: "Privacy" },
    "legal.tab.terms": { fr: "Conditions d'utilisation", en: "Terms of use" },
    "legal.tab.about": { fr: "À propos", en: "About" },
    "hero.reassure.account": { fr: "Sans compte", en: "No account" },
    "hero.stat.roadmaps": { fr: "roadmaps", en: "roadmaps" },
    "hero.stat.ecoles": { fr: "écoles comparées", en: "schools compared" },
    "hero.reassure.questions": { fr: "15 questions", en: "15 questions" },
    "ecoles.list.h2": { fr: "Liste des écoles", en: "List of schools" },
    "ecoles.filter.domaine": { fr: "Domaine", en: "Field" },
    "ecoles.filter.ville": { fr: "Ville", en: "City" },
    "ecoles.filter.statut": { fr: "Statut", en: "Status" },
    "ecoles.filter.all": { fr: "Tous", en: "All" },
    "ecoles.filter.allCities": { fr: "Toutes", en: "All" },
    "ecoles.filter.public": { fr: "Publique", en: "Public" },
    "ecoles.filter.prive": { fr: "Privée", en: "Private" },
    "ecoles.filter.interetats": { fr: "Inter-États", en: "Inter-state" },
    "ecoles.card.niveaux": { fr: "Niveaux :", en: "Levels:" },
    "ecoles.card.duree": { fr: "Durée :", en: "Duration:" },
    "ecoles.card.admission": { fr: "Admission :", en: "Admission:" },
    "ecoles.card.frais": { fr: "Frais :", en: "Fees:" },
    "ecoles.card.filieres": { fr: "Filières :", en: "Programs:" },
    "ecoles.card.details": { fr: "Admission, durée et frais", en: "Admission, duration and fees" },
    "ecoles.card.site": { fr: "Voir le site officiel", en: "See official site" },
    "ecoles.badge.agree": { fr: "Agréé État", en: "State-accredited" },
    "ecoles.noResults": { fr: "Aucune école ne correspond à ces filtres. Essaie « Tous » dans l'un d'eux, ou une autre ville.", en: "No school matches these filters. Try “All” in one of them, or another city." },
    // Noms des 7 domaines (mêmes traductions que DOMAINS[…].nameEn dans data.js).
    "domain.dev": { fr: "Développement", en: "Development" },
    "domain.data": { fr: "Data &amp; IA", en: "Data &amp; AI" },
    "domain.secu": { fr: "Sécurité", en: "Security" },
    "domain.design": { fr: "Produit &amp; Design", en: "Product &amp; Design" },
    "domain.infra": { fr: "Infrastructure &amp; DevOps", en: "Infrastructure &amp; DevOps" },
    "domain.marketing": { fr: "Marketing digital", en: "Digital Marketing" },
    "domain.gestion": { fr: "Gestion &amp; Management", en: "Management" },
    "actu.list.h2": { fr: "Toutes les actualités", en: "All news" },
    "footer.h.contact": { fr: "Contact", en: "Contact" },
    "footer.h.parcours": { fr: "Parcours", en: "Journey" },
    "footer.h.opportunites": { fr: "Opportunités", en: "Opportunities" },
    "footer.h.communaute": { fr: "Communauté", en: "Community" },
    "header.cta": { fr: "Faire le test d'orientation", en: "Take the orientation test" },
    "footer.copyright": { fr: "© 2026 WIYAO. Tous droits réservés.", en: "© 2026 WIYAO. All rights reserved." },
    "conf.s2.p1": {
      fr: "Aucune information personnelle n'est collectée pour naviguer sur WIYAO, répondre au test d'orientation, comparer des écoles ou consulter le calendrier : ces usages ne demandent ni nom, ni email, ni aucune autre donnée. Deux actions volontaires font exception, décrites ci-dessous.",
      en: "No personal information is collected to browse WIYAO, take the orientation test, compare schools or check the calendar: these uses ask for no name, no email, and no other data. Two voluntary actions are the exception, described below.",
    },
    "conf.s2.p2": {
      fr: 'Ta progression sur les roadmaps est enregistrée dans le stockage local (localStorage) de ton navigateur. Cette donnée reste uniquement sur ton appareil, n\'est jamais transmise à un serveur ni à WIYAO, et tu peux l\'effacer à tout moment via le bouton « Réinitialiser la progression » sur une roadmap, ou en vidant les données de ton navigateur.',
      en: 'Your progress on roadmaps is saved in your browser\'s local storage (localStorage). This data stays only on your device, is never sent to a server or to WIYAO, and you can erase it at any time via the "Reset progress" button on a roadmap, or by clearing your browser data.',
    },
    "conf.s2.p4": {
      fr: "Si tu écris à WIYAO avec le formulaire de la page <a href=\"contact.html\">Contact</a> ou de la page <a href=\"proposer.html\">Proposer un contenu</a>, les informations que tu y saisis (nom, email, message ou proposition) sont envoyées par email à l'éditeur du site (voir les <a href=\"mentions-legales.html\">mentions légales</a>). Elles passent par une fonction d'envoi hébergée chez Cloudflare, l'hébergeur du site, puis par Resend, le service qui achemine l'email. WIYAO ne les enregistre dans aucune base de données et ne s'en sert que pour te répondre ou vérifier ta proposition.",
      en: "If you write to WIYAO with the form on the <a href=\"contact.html\">Contact</a> page or the <a href=\"proposer.html\">Suggest content</a> page, the information you enter there (name, email, message or suggestion) is sent by email to the site's publisher (see the <a href=\"mentions-legales.html\">legal notice</a>). It goes through a sending function hosted by Cloudflare, the site's host, then through Resend, the service that delivers the email. WIYAO does not save it in any database and only uses it to reply to you or check your suggestion.",
    },
    "conf.s3.h2": { fr: "3. Base légale du traitement", en: "3. Legal basis for processing" },
    "conf.s3.p": {
      fr: "Les seules données personnelles que WIYAO reçoit sont celles que tu envoies toi-même par les formulaires Contact et Proposer : ce traitement repose sur ton consentement, puisque c'est toi qui choisis d'envoyer le formulaire, et il se limite à te répondre ou à vérifier ta proposition. Ta progression sur les roadmaps, elle, reste sur ton appareil.",
      en: "The only personal data WIYAO receives is what you send yourself through the Contact and Suggest forms: this processing is based on your consent, since you choose to send the form, and is limited to replying to you or checking your suggestion. Your progress on roadmaps stays on your device.",
    },
    "conf.s4.h2": { fr: "4. Droits de la personne dont les données font l'objet d'un traitement", en: "4. Rights of the person whose data is processed" },
    "conf.s4.p1": {
      fr: "La loi togolaise n°2019-014 garantit à toute personne dont les données sont traitées un droit à l'information (art. 35), un droit d'accès (art. 39), un droit d'opposition, un droit de rectification et de suppression, ainsi qu'un droit à l'effacement lorsque les données ont été rendues publiques.",
      en: "Togolese law n°2019-014 guarantees anyone whose data is processed a right to information (art. 35), a right of access (art. 39), a right to object, a right of rectification and deletion, as well as a right to erasure when the data has been made public.",
    },
    "conf.s4.p2": {
      fr: "Pour un message envoyé par les formulaires, tu peux à tout moment demander à y accéder, à le faire rectifier ou à le faire supprimer en écrivant à wiya.info@gmail.com. Ta progression sur les roadmaps reste sur ton appareil et sous ton contrôle exclusif : tu peux la consulter, la modifier ou la supprimer toi-même directement dans le navigateur, sans avoir à nous solliciter.",
      en: "For a message sent through the forms, you can ask at any time to access it, correct it or have it deleted by writing to wiya.info@gmail.com. Your progress on roadmaps stays on your device under your exclusive control: you can view, edit or delete it yourself directly in the browser, without needing to contact us.",
    },
    "conf.s4.p3": {
      fr: 'Pour toute question sur ces droits, contacte-nous via la page <a href="contact.html">Contact</a> ou par email à <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>.',
      en: 'For any question about these rights, contact us via the <a href="contact.html">Contact</a> page or by email at <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>.',
    },
    "conf.s5.h2": { fr: "5. Conservation des données", en: "5. Data retention" },
    "conf.s5.p": {
      fr: "Les messages envoyés par les formulaires sont conservés dans la boîte email de l'éditeur du site ; tu peux demander leur suppression à tout moment. Ta progression sur les roadmaps reste dans le stockage local de ton navigateur tant que tu ne la supprimes pas toi-même : WIYAO n'a aucun moyen de la supprimer à distance, puisqu'elle ne lui est jamais transmise. WIYAO ne conserve aucune autre donnée.",
      en: "Messages sent through the forms are kept in the site publisher's inbox; you can ask for them to be deleted at any time. Your progress on roadmaps stays in your browser's local storage until you delete it yourself: WIYAO has no way to remove it remotely, since it is never sent to WIYAO. WIYAO keeps no other data.",
    },
    "conf.s6.h2": { fr: "6. Sécurité", en: "6. Security" },
    "conf.s6.p": {
      fr: "WIYAO n'a pas de base de données : les messages des formulaires ne sont enregistrés nulle part sur le site, et leur contenu n'apparaît pas dans les journaux techniques de la fonction d'envoi. La connexion au site et l'envoi du formulaire sont chiffrés (HTTPS), via l'hébergeur Cloudflare.",
      en: "WIYAO has no database: messages from the forms are not saved anywhere on the site, and their content does not appear in the technical logs of the sending function. The connection to the site and the sending of the form are encrypted (HTTPS), via the host Cloudflare.",
    },
    "conf.s7.h2": { fr: "7. Mineurs", en: "7. Minors" },
    "conf.s7.p": {
      fr: "WIYAO s'adresse en priorité aux bacheliers togolais, dont une partie est mineure. Le site ne demande jamais d'informations sur l'âge, l'identité, ni aucune autre donnée personnelle pour naviguer, faire le test d'orientation ou comparer les écoles.",
      en: "WIYAO is aimed primarily at Togolese high-school graduates, some of whom are minors. The site never asks for age, identity, or any other personal data to browse, take the orientation test or compare schools.",
    },
    "conf.s8.h2": { fr: "8. Cookies et suivi", en: "8. Cookies and tracking" },
    "conf.s8.p": {
      fr: "WIYAO n'utilise aucun cookie, aucun outil de suivi ou d'analyse tierce (Google Analytics ou équivalent), et n'affiche aucune publicité. Le site utilise uniquement le stockage local (localStorage) de ton navigateur, décrit à la section 2 : ta progression sur les roadmaps et ta langue y sont enregistrées, uniquement sur ton appareil, sans jamais être transmises à un serveur.",
      en: "WIYAO uses no cookies, no third-party tracking or analytics tool (Google Analytics or equivalent), and displays no advertising. The site only uses your browser's local storage (localStorage), described in section 2: your progress on roadmaps and your language are saved there, only on your device, never sent to a server.",
    },
    "conf.s9.h2": { fr: "9. Liens externes", en: "9. External links" },
    "conf.s9.p": {
      fr: "WIYAO renvoie vers des sites tiers (écoles, plateformes d'emploi, réseaux communautaires...). Ces sites ont leurs propres règles de confidentialité, indépendantes de celles de WIYAO.",
      en: "WIYAO links to third-party sites (schools, job platforms, community networks...). These sites have their own privacy rules, independent of WIYAO's.",
    },
    "conf.s10.h2": { fr: "10. Déclaration auprès de l'autorité togolaise (IPDCP)", en: "10. Declaration to the Togolese authority (IPDCP)" },
    "conf.s10.p": {
      fr: 'La loi n°2019-014 soumet en principe tout traitement de données à caractère personnel à une déclaration préalable auprès de l\'Instance de Protection des Données à Caractère Personnel (IPDCP), l\'autorité togolaise compétente (art. 6), qui délivre un récépissé sous un mois. Elle prévoit aussi que l\'IPDCP peut publier des normes simplifiant ou exonérant cette obligation pour les catégories de traitement les plus courantes et à faible risque (art. 7). Pour toute question sur l\'application de cette règle à un cas précis, l\'IPDCP reste l\'autorité de référence : <a href="mailto:contact@ipdcp.tg">contact@ipdcp.tg</a>, (+228) 22 25 13 34, <a href="https://ipdcp.tg" target="_blank" rel="noopener">ipdcp.tg</a>.',
      en: 'Law n°2019-014 in principle requires any processing of personal data to be declared beforehand to the Personal Data Protection Authority (IPDCP), the competent Togolese authority (art. 6), which issues a receipt within one month. It also provides that the IPDCP may publish rules simplifying or exempting this requirement for the most common, low-risk categories of processing (art. 7). For any question about how this applies to a specific case, the IPDCP is the reference authority: <a href="mailto:contact@ipdcp.tg">contact@ipdcp.tg</a>, (+228) 22 25 13 34, <a href="https://ipdcp.tg" target="_blank" rel="noopener">ipdcp.tg</a>.',
    },
    "conf.s11.h2": { fr: "11. Modifications de cette politique", en: "11. Changes to this policy" },
    "conf.s11.p": {
      fr: "Cette politique peut être mise à jour pour refléter un changement dans le fonctionnement du site ou dans la réglementation applicable.",
      en: "This policy may be updated to reflect a change in how the site works or in applicable regulations.",
    },
    "conf.s12.h2": { fr: "12. Contact", en: "12. Contact" },
    "conf.s12.p": {
      fr: 'Pour toute question sur cette politique, écris-nous via la page <a href="contact.html">Contact</a> ou par email à <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>.',
      en: 'For any question about this policy, write to us via the <a href="contact.html">Contact</a> page or by email at <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>.',
    },

    "cgu.s1.h2": { fr: "1. Généralités", en: "1. General" },
    "cgu.s1.p1": {
      fr: 'WIYAO est un projet communautaire indépendant, édité et maintenu à titre personnel par <a href="https://www.linkedin.com/in/credoahiafor/" target="_blank" rel="noopener">Crédo Ahiafor</a> : voir les <a href="mentions-legales.html">mentions légales</a> pour le détail sur l\'éditeur du site.',
      en: 'WIYAO is an independent community project, published and maintained personally by <a href="https://www.linkedin.com/in/credoahiafor/" target="_blank" rel="noopener">Crédo Ahiafor</a>: see the <a href="mentions-legales.html">legal notice</a> for details on the site publisher.',
    },
    "cgu.s1.p2": {
      fr: "L'accès et la navigation sur WIYAO sont volontaires, libres et gratuits, et confèrent automatiquement à la personne intéressée le statut de « Visiteur » (ci-après, « Visiteur », « vous »).",
      en: 'Access to and browsing of WIYAO are voluntary, free and unrestricted, and automatically grant the person concerned the status of "Visitor" (hereinafter, "Visitor", "you").',
    },
    "cgu.s1.p3": {
      fr: "Le statut de Visiteur implique l'acceptation pleine et entière des présentes Conditions Générales d'Utilisation (CGU). Nous te recommandons de les lire attentivement avant d'utiliser le site. Si tu n'acceptes pas d'être lié par ces CGU, tu ne dois pas utiliser WIYAO.",
      en: "Visitor status implies full and complete acceptance of these Terms of Use. We recommend you read them carefully before using the site. If you do not accept to be bound by these Terms of Use, you must not use WIYAO.",
    },
    "cgu.s1.p4": {
      fr: "Le Visiteur s'engage à utiliser et naviguer sur WIYAO dans le respect des lois et réglementations applicables ainsi que des présentes CGU.",
      en: "The Visitor agrees to use and browse WIYAO in compliance with applicable laws and regulations as well as these Terms of Use.",
    },
    "cgu.s1.p5": {
      fr: "Si une clause des présentes CGU est déclarée nulle et non avenue par une décision de justice, les autres clauses restent valables.",
      en: "If a clause of these Terms of Use is declared null and void by a court decision, the other clauses remain valid.",
    },
    "cgu.s2.h2": { fr: "2. Informations et services fournis", en: "2. Information and services provided" },
    "cgu.s2.p1": {
      fr: 'WIYAO donne accès gratuitement, sans création de compte, à des roadmaps d\'orientation tech, un <a href="test-orientation.html">test d\'orientation</a>, un annuaire d\'<a href="ecoles.html">écoles et universités togolaises</a>, un <a href="calendrier.html">calendrier des dates clés</a>, des ressources sur les <a href="bourses-financement.html">bourses et le financement</a>, des offres de <a href="stages-emploi.html">stages et d\'emploi</a>, ainsi qu\'un panorama de l\'<a href="ecosysteme.html">écosystème tech togolais</a>.',
      en: 'WIYAO gives free access, with no account required, to tech orientation roadmaps, an <a href="test-orientation.html">orientation test</a>, a directory of <a href="ecoles.html">Togolese schools and universities</a>, a <a href="calendrier.html">calendar of key dates</a>, resources on <a href="bourses-financement.html">scholarships and funding</a>, <a href="stages-emploi.html">internship and job</a> listings, as well as an overview of the <a href="ecosysteme.html">Togolese tech ecosystem</a>.',
    },
    "cgu.s2.p2": {
      fr: 'Le site étant accessible sans inscription ni collecte de données personnelles (voir la <a href="politique-confidentialite.html">politique de confidentialité</a>), aucune vérification d\'âge ou de capacité juridique n\'est requise pour le consulter. Les parents ou tuteurs de mineurs restent libres d\'encadrer l\'utilisation d\'Internet par les enfants dont ils ont la charge.',
      en: 'As the site is accessible without registration or personal data collection (see the <a href="politique-confidentialite.html">privacy policy</a>), no age or legal capacity verification is required to consult it. Parents or guardians of minors remain free to oversee their children\'s use of the Internet.',
    },
    "cgu.s3.h2": { fr: "3. Règles de conduite", en: "3. Rules of conduct" },
    "cgu.s3.p1": {
      fr: "De manière générale, le Visiteur doit utiliser WIYAO, son contenu et ses fonctionnalités conformément aux présentes CGU, aux lois et réglementations en vigueur, aux bonnes mœurs et à l'ordre public, et ce à tout moment.",
      en: "In general, the Visitor must use WIYAO, its content and its features in accordance with these Terms of Use, applicable laws and regulations, good morals and public order, at all times.",
    },
    "cgu.s3.p2": {
      fr: "Plus spécifiquement, et sans limitation aux points ci-après énumérés, le Visiteur ne doit pas :",
      en: "More specifically, and without limitation to the points listed below, the Visitor must not:",
    },
    "cgu.s3.li1": {
      fr: "faire un usage inapproprié ou illicite du contenu de WIYAO, ni l'utiliser pour se livrer à des activités illégales ou préjudiciables aux intérêts ou aux droits de tiers ;",
      en: "make inappropriate or unlawful use of WIYAO's content, or use it to engage in activities that are illegal or harmful to the interests or rights of third parties;",
    },
    "cgu.s3.li2": {
      fr: "faire usage du contenu de WIYAO à des fins illégales ou pour porter atteinte à des tiers ;",
      en: "use WIYAO's content for illegal purposes or to harm third parties;",
    },
    "cgu.s3.li3": {
      fr: "restreindre ou empêcher un autre Visiteur d'utiliser et de profiter du site ;",
      en: "restrict or prevent another Visitor from using and enjoying the site;",
    },
    "cgu.s3.li4": {
      fr: "copier, distribuer ou modifier le contenu du site à des fins commerciales, en dehors des conditions prévues à la section « Propriété intellectuelle » ci-dessous ;",
      en: 'copy, distribute or modify the site\'s content for commercial purposes, outside the conditions set out in the "Intellectual property" section below;',
    },
    "cgu.s3.li5": {
      fr: "contourner, désactiver ou perturber de quelque manière que ce soit les fonctionnalités liées à la sécurité du site ;",
      en: "circumvent, disable or disrupt in any way the security-related features of the site;",
    },
    "cgu.s3.li6": {
      fr: "envoyer ou diffuser des informations, codes ou contenus susceptibles de nuire, perturber ou endommager le site, son infrastructure, ou les équipements d'autres Visiteurs : logiciels malveillants, virus et autres codes de cette nature inclus, sans s'y limiter.",
      en: "send or distribute information, code or content likely to harm, disrupt or damage the site, its infrastructure, or other Visitors' equipment: including but not limited to malware, viruses and other code of this nature.",
    },
    "cgu.s3.p3": {
      fr: "Le Visiteur qui ne respecte pas les présentes CGU peut voir son accès à WIYAO restreint, afin de préserver la sécurité et la disponibilité du site pour les autres.",
      en: "A Visitor who does not comply with these Terms of Use may have their access to WIYAO restricted, in order to preserve the security and availability of the site for others.",
    },
    "cgu.s4.h2": { fr: "4. Limitation des garanties et de la responsabilité", en: "4. Limitation of warranties and liability" },
    "cgu.s4.p1": {
      fr: 'L\'utilisation de WIYAO se fait sous la responsabilité du Visiteur. WIYAO fait ses meilleurs efforts, à titre bénévole, pour assurer la disponibilité du site et la fiabilité des informations publiées (voir la méthodologie de vérification détaillée sur la page <a href="about.html">À propos &amp; méthodologie</a>), mais ne peut garantir une disponibilité continue ni l\'absence totale d\'erreur.',
      en: 'Use of WIYAO is at the Visitor\'s own responsibility. WIYAO makes its best efforts, on a volunteer basis, to ensure the site\'s availability and the reliability of published information (see the detailed verification methodology on the <a href="about.html">About &amp; methodology</a> page), but cannot guarantee continuous availability or the total absence of errors.',
    },
    "cgu.s4.p2": {
      fr: 'Si tu repères une inexactitude, merci de nous le signaler via la page <a href="contact.html">Contact</a>.',
      en: 'If you spot an inaccuracy, please let us know via the <a href="contact.html">Contact</a> page.',
    },
    "cgu.s4.p3": {
      fr: "WIYAO ne peut être tenu responsable d'un usage de son contenu par un Visiteur ou un tiers à des fins illégales ou pour porter atteinte à des tiers, ni des dommages pouvant résulter d'une intrusion illégitime indépendante de sa volonté.",
      en: "WIYAO cannot be held liable for the use of its content by a Visitor or a third party for illegal purposes or to harm third parties, nor for damages that may result from an illegitimate intrusion beyond its control.",
    },
    "cgu.s4.p4": {
      fr: "WIYAO est exonéré de toute responsabilité pouvant découler de la violation des présentes CGU par le Visiteur.",
      en: "WIYAO is released from any liability that may arise from a Visitor's violation of these Terms of Use.",
    },
    "cgu.s5.h2": { fr: "5. Propriété intellectuelle", en: "5. Intellectual property" },
    "cgu.s5.p1": {
      fr: 'Le code de WIYAO appartient à son éditeur : tous droits réservés. Les contenus rédigés par WIYAO (roadmaps, fiches écoles, guides, textes du site) sont proposés à titre informatif et peuvent être réutilisés à titre non commercial en citant la source.',
      en: 'WIYAO\'s code belongs to its publisher: all rights reserved. Content written by WIYAO (roadmaps, school profiles, guides, site text) is provided for informational purposes and may be reused for non-commercial purposes with attribution.',
    },
    "cgu.s5.p2": {
      fr: "Les informations et documents tiers cités sur WIYAO (textes officiels, sites d'écoles, articles de presse, données d'organismes publics) restent la propriété de leurs auteurs ou éditeurs respectifs ; WIYAO n'en revendique aucun droit.",
      en: "Third-party information and documents cited on WIYAO (official texts, school websites, press articles, public organization data) remain the property of their respective authors or publishers; WIYAO claims no rights over them.",
    },
    "cgu.s5.p3": {
      fr: "L'accès et l'utilisation de WIYAO ne transfèrent en aucun cas au Visiteur les droits de propriété intellectuelle sur des éléments qui ne lui appartiennent pas déjà.",
      en: "Access to and use of WIYAO does not, under any circumstances, transfer to the Visitor any intellectual property rights over elements that do not already belong to them.",
    },
    "cgu.s6.h2": { fr: "6. Liens et contenus tiers", en: "6. Third-party links and content" },
    "cgu.s6.p": {
      fr: "WIYAO renvoie vers de nombreux sites tiers (écoles, plateformes d'emploi, communautés, organismes publics togolais). Ces liens sont fournis à titre informatif : WIYAO ne contrôle pas le contenu de ces sites, n'en garantit ni l'exactitude ni la disponibilité, et n'est pas responsable des candidatures, transactions ou échanges que le Visiteur effectuerait directement avec eux.",
      en: "WIYAO links to many third-party sites (schools, job platforms, communities, Togolese public bodies). These links are provided for information purposes: WIYAO does not control the content of these sites, does not guarantee their accuracy or availability, and is not responsible for applications, transactions or exchanges the Visitor carries out directly with them.",
    },
    "cgu.s7.h2": { fr: "7. Droit applicable et règlement des litiges", en: "7. Governing law and dispute resolution" },
    "cgu.s7.p": {
      fr: 'Les présentes CGU sont régies par le droit togolais. En cas de litige lié à l\'utilisation de WIYAO, contacte-nous d\'abord via la page <a href="contact.html">Contact</a> pour une résolution à l\'amiable. À défaut d\'accord amiable, les tribunaux togolais sont seuls compétents.',
      en: 'These Terms of Use are governed by Togolese law. In the event of a dispute related to the use of WIYAO, please contact us first via the <a href="contact.html">Contact</a> page for an amicable resolution. Failing an amicable agreement, the Togolese courts have sole jurisdiction.',
    },
    "cgu.s8.h2": { fr: "8. Modifications des CGU", en: "8. Changes to these Terms" },
    "cgu.s8.p": {
      fr: "Les présentes CGU peuvent être mises à jour à tout moment, notamment pour suivre l'évolution des fonctionnalités du site. Les nouvelles CGU sont applicables dès leur publication sur cette page ; il est de la responsabilité du Visiteur de les consulter périodiquement.",
      en: "These Terms of Use may be updated at any time, in particular to keep up with the evolution of the site's features. The new Terms of Use apply as soon as they are published on this page; it is the Visitor's responsibility to review them periodically.",
    },
    "cgu.s9.h2": { fr: "9. Contact", en: "9. Contact" },
    "cgu.s9.p": {
      fr: 'Pour toute question sur ces CGU, écris-nous via la page <a href="contact.html">Contact</a> ou par email à <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>.',
      en: 'For any question about these Terms of Use, write to us via the <a href="contact.html">Contact</a> page or by email at <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>.',
    },

    "faq.cat1.h2": { fr: "Sur WIYAO", en: "About WIYAO" },
    "faq.c1.q1": { fr: "C'est gratuit ?", en: "Is it free?" },
    "faq.c1.a1": { fr: "Oui, entièrement. Pas de compte à créer, pas d'abonnement, pas de publicité.", en: "Yes, entirely. No account to create, no subscription, no ads." },
    "faq.c1.q2": { fr: "Il faut créer un compte pour utiliser le site ?", en: "Do I need to create an account to use the site?" },
    "faq.c1.a2": { fr: "Non. Tout le site (roadmaps, test d'orientation, comparateur d'écoles, calendrier) s'utilise sans compte ni inscription.", en: "No. The whole site (roadmaps, orientation test, school comparison, calendar) works without an account or registration." },
    "faq.c1.q3": { fr: "Comment ma progression sur les roadmaps est-elle sauvegardée ?", en: "How is my progress on roadmaps saved?" },
    "faq.c1.a3": { fr: "Uniquement dans le stockage local (localStorage) de ton navigateur, jamais envoyée à un serveur. Si tu changes d'appareil ou de navigateur, ou si tu vides les données de ton navigateur, ta progression est perdue.", en: "Only in your browser's local storage (localStorage), never sent to a server. If you switch device or browser, or clear your browser data, your progress is lost." },
    "faq.c1.q4": { fr: "Est-ce que WIYAO collecte mes données personnelles ?", en: "Does WIYAO collect my personal data?" },
    "faq.c1.a4": {
      fr: "Non pour l'usage courant : aucun outil de suivi (analytics), aucune publicité, et rien n'est demandé pour naviguer, faire le test ou comparer des écoles. Seuls les formulaires Contact et Proposer envoient à WIYAO ce que tu y écris (nom, email, message), par email, pour te répondre. Détails dans la <a href=\"politique-confidentialite.html\">politique de confidentialité</a>.",
      en: "Not for everyday use: no tracking tools (analytics), no advertising, and nothing is asked to browse, take the test or compare schools. Only the Contact and Suggest forms send WIYAO what you write in them (name, email, message), by email, so we can reply. Details in the <a href=\"politique-confidentialite.html\">privacy policy</a>.",
    },
    "faq.c1.q5": { fr: "Qui a créé WIYAO ?", en: "Who created WIYAO?" },
    "faq.c1.a5": {
      fr: 'Un projet communautaire indépendant, sans statut commercial, créé et maintenu à titre personnel par <a href="https://www.linkedin.com/in/credoahiafor/" target="_blank" rel="noopener">Crédo Ahiafor</a>, né de son propre parcours de bachelier en 2017. Détails dans <a href="about.html">À propos &amp; méthodologie</a> et les <a href="mentions-legales.html">mentions légales</a>.',
      en: 'An independent community project, with no commercial status, created and maintained personally by <a href="https://www.linkedin.com/in/credoahiafor/" target="_blank" rel="noopener">Crédo Ahiafor</a>, born from his own path as a Togolese high-school graduate in 2017. Details in <a href="about.html">About &amp; methodology</a> and the <a href="mentions-legales.html">legal notice</a>.',
    },
    "faq.c1.q6": { fr: "Les informations du site sont-elles vérifiées ?", en: "Is the site's information verified?" },
    "faq.c1.a6": {
      fr: "Oui : sourcées activement (sites officiels, presse togolaise, documents signés). Quand une information ne peut pas être confirmée (par exemple des frais de scolarité), le site l'indique clairement plutôt que d'inventer un chiffre. Le marché évolue vite : vérifie toujours en direct auprès de l'établissement ou l'organisme concerné avant de t'engager.",
      en: "Yes: actively sourced (official sites, Togolese press, signed documents). When something can't be confirmed (for example, tuition fees), the site says so clearly rather than making up a number. The market moves fast: always check directly with the relevant institution or organization before committing.",
    },
    "faq.c1.q7": { fr: "Comment signaler une erreur ou proposer un ajout ?", en: "How do I report an error or suggest an addition?" },
    "faq.c1.a7": {
      fr: 'Via la page <a href="contact.html">Contact</a> pour une erreur, la page <a href="proposer.html">Proposer un contenu</a> pour un ajout, ou par email à <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>.',
      en: 'Via the <a href="contact.html">Contact</a> page for an error, the <a href="proposer.html">Suggest content</a> page for an addition, or by email at <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>.',
    },
    "faq.c1.q8": { fr: "WIYAO fonctionne hors connexion ?", en: "Does WIYAO work offline?" },
    "faq.c1.a8": {
      fr: "Oui. WIYAO est une application web installable (PWA) : une fois une page visitée, elle reste accessible même sans connexion Internet.",
      en: "Yes. WIYAO is an installable web app (PWA): once a page has been visited, it stays accessible even without an internet connection.",
    },
    "faq.c1.q9": { fr: "Comment installer WIYAO comme application sur mon téléphone ?", en: "How do I install WIYAO as an app on my phone?" },
    "faq.c1.a9": {
      fr: "Sur Android (Chrome) : menu ⋮ → « Ajouter à l'écran d'accueil » ou « Installer l'application ». Sur iPhone (Safari) : bouton de partage (icône carrée avec une flèche vers le haut) → « Sur l'écran d'accueil ». Une icône WIYAO apparaît alors comme une application classique, avec accès hors connexion aux pages déjà visitées.",
      en: 'On Android (Chrome): ⋮ menu → "Add to Home screen" or "Install app". On iPhone (Safari): Share button (square icon with an upward arrow) → "Add to Home Screen". A WIYAO icon then appears like a regular app, with offline access to pages already visited.',
    },
    "faq.c1.q10": { fr: "WIYAO est-il accessible si j'ai un handicap (visuel, auditif, moteur) ?", en: "Is WIYAO accessible if I have a disability (visual, hearing, motor)?" },
    "faq.c1.a10": {
      fr: 'Le site applique les bases : navigation au clavier, structure HTML lisible par un lecteur d\'écran, lien d\'évitement vers le contenu, et contrastes de couleur vérifiés. Ce n\'est pas (encore) un site audité pour l\'accessibilité (RGAA/WCAG) : certaines pages peuvent donc rester imparfaites avec un lecteur d\'écran ou un autre outil d\'assistance. Si tu rencontres un blocage, dis-le nous par email à <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a> : on corrige en priorité ce qui empêche réellement d\'utiliser le site.',
      en: 'The site covers the basics: keyboard navigation, screen-reader-friendly HTML structure, a skip link to the main content, and checked color contrast. It hasn\'t (yet) been audited for accessibility (WCAG), so some pages may still work imperfectly with a screen reader or other assistive tool. If you hit a blocker, let us know at <a href="mailto:wiya.info@gmail.com">wiya.info@gmail.com</a>: we\'ll prioritize fixing whatever actually prevents you from using the site.',
    },

    "faq.cat2.h2": { fr: "Sur l'orientation et les roadmaps", en: "About orientation and roadmaps" },
    "faq.c2.q1": { fr: "Je ne sais pas du tout quoi choisir, par où je commence ?", en: "I have no idea what to choose, where do I start?" },
    "faq.c2.a1": {
      fr: 'Par le <a href="test-orientation.html">test d\'orientation</a> : 15 questions pour identifier le domaine tech qui te correspond, puis le métier précis et les écoles adaptés.',
      en: 'With the <a href="test-orientation.html">orientation test</a>: 15 questions to identify the tech field that suits you, then the specific role and matching schools.',
    },
    "faq.c2.q2": { fr: "Quelle est la différence entre roadmap « par métier » et « par compétence » ?", en: 'What\'s the difference between a "role" roadmap and a "skill" roadmap?' },
    "faq.c2.a2": {
      fr: "Une roadmap par métier (ex : Développeur Web) est le chemin complet à suivre pour viser un rôle donné. Une roadmap par compétence (ex : Git &amp; GitHub) couvre un sujet précis, indépendant du métier : utile en complément d'une roadmap métier.",
      en: "A role-based roadmap (e.g. Web Developer) is the complete path to follow to aim for a given role. A skill-based roadmap (e.g. Git &amp; GitHub) covers a specific topic, independent of any role: useful alongside a role roadmap.",
    },
    "faq.c2.q3": { fr: "Je dois suivre toute la roadmap dans l'ordre ?", en: "Do I have to follow the whole roadmap in order?" },
    "faq.c2.a3": {
      fr: "Les étapes marquées comme essentielles sont recommandées dans l'ordre. Les étapes optionnelles peuvent être sautées ou reportées selon ton niveau et ton objectif.",
      en: "Steps marked as essential are recommended in order. Optional steps can be skipped or postponed depending on your level and goal.",
    },
    "faq.c2.q4": { fr: "Le test d'orientation est-il fiable à 100 % ?", en: "Is the orientation test 100% reliable?" },
    "faq.c2.a4": {
      fr: 'Non, et c\'est assumé : 15 questions ne peuvent pas connaître quelqu\'un parfaitement. Le résultat est un point de départ, pas un verdict définitif : sa méthode et ses limites sont expliquées sur la page <a href="about.html#methode-test">À propos</a>. Confronte-le à un <a href="temoignages.html">témoignage réel</a> de quelqu\'un du métier et explore la roadmap correspondante avant de t\'engager dans une école.',
      en: 'No, and that\'s by design: 15 questions can\'t know someone perfectly. The result is a starting point, not a final verdict: its method and limits are explained on the <a href="about.html#methode-test">About</a> page. Cross-check it against a <a href="temoignages.html">real testimonial</a> from someone in the field and explore the matching roadmap before committing to a school.',
    },
    "faq.c2.q5": { fr: "Le métier suggéré par le test ne me plaît pas, que faire ?", en: "I don't like the role the test suggested, what should I do?" },
    "faq.c2.a5": {
      fr: 'Refais le test avec des réponses différentes, ou explore directement les <a href="roadmaps.html">roadmaps</a> des autres domaines qui t\'intéressent : rien n\'empêche de comparer plusieurs métiers avant de choisir. Le test aide à démarrer, il ne t\'enferme pas dans un seul chemin.',
      en: 'Retake the test with different answers, or explore the <a href="roadmaps.html">roadmaps</a> of other fields that interest you directly: nothing stops you from comparing several roles before choosing. The test helps you get started; it doesn\'t lock you into a single path.',
    },
    "faq.c2.q6": { fr: "Faut-il un Bac scientifique (série C, D) pour faire de l'informatique ?", en: "Do I need a science-track Baccalauréat (series C, D) to study IT?" },
    "faq.c2.a6": {
      fr: 'Non, mais ça aide selon le métier visé. Les séries C, D et E sont les plus courantes en développement, cybersécurité et infrastructure, en particulier pour les concours publics. Les séries littéraires ou économiques (A, B, G) restent accessibles pour le marketing digital, le product management ou l\'UX writing, parfois avec une remise à niveau en logique. Détails dans le guide <a href="ecoles.html#bac">« Quelle série de bac pour quelle filière »</a>.',
      en: 'No, but it helps depending on the target role. Series C, D and E are the most common for development, cybersecurity and infrastructure, especially for public entrance exams. Literary or economics tracks (A, B, G) remain accessible for digital marketing, product management or UX writing, sometimes with a logic refresher. Details in the <a href="ecoles.html#bac">"Which Bac series for which field"</a> guide.',
    },
    "faq.c2.q7": { fr: "Que signifie le badge « Vérifié Togo » sur une roadmap ?", en: 'What does the "Togo-verified" badge on a roadmap mean?' },
    "faq.c2.a7": {
      fr: "Il indique que ce métier a des offres d'emploi confirmées sur le marché togolais actuel. Son absence ne veut pas dire que le métier est inutile : seulement qu'aucune donnée fiable sur le marché local n'a encore été trouvée : les compétences restent transférables et recherchées à l'international.",
      en: "It indicates this role has confirmed job openings on the current Togolese market. Its absence doesn't mean the role is useless: only that no reliable local market data has been found yet: the skills remain transferable and in demand internationally.",
    },
    "faq.c2.q8": { fr: "Je n'ai pas d'ordinateur à la maison, puis-je quand même me former ?", en: "I don't have a computer at home, can I still learn?" },
    "faq.c2.a8": {
      fr: 'Oui, en t\'organisant : cybercafés, salles informatiques des <a href="ecoles.html">écoles</a>, ou des lieux ouverts aux jeunes comme les <a href="ecosysteme.html#hubs">hubs et incubateurs</a> (WoeLab, Djanta Tech Hub…) et l\'école de code gratuite Campus 42 Lomé. Beaucoup de bases (algorithmique, HTML/CSS) peuvent même s\'apprendre sur smartphone avant de passer à la pratique sur ordinateur.',
      en: 'Yes, by organizing around it: cybercafés, <a href="ecoles.html">school</a> computer labs, or places open to young people like <a href="ecosysteme.html#hubs">hubs and incubators</a> (WoeLab, Djanta Tech Hub…) and the free coding school Campus 42 Lomé. Many fundamentals (algorithms, HTML/CSS) can even be learned on a smartphone before moving to hands-on practice on a computer.',
    },
    "faq.c2.q9": { fr: "Peut-on apprendre l'informatique seul, sans passer par une école ?", en: "Can you learn IT alone, without going through a school?" },
    "faq.c2.a9": {
      fr: 'Oui pour beaucoup de métiers du développement, de la data ou du design : les roadmaps WIYAO sont justement conçues pour l\'auto-formation, avec des ressources gratuites à chaque étape. D\'autres métiers (réseaux, cybersécurité avancée, gestion) bénéficient davantage d\'un encadrement académique ou de certifications reconnues. Dans tous les cas, un <a href="ecosysteme.html">réseau</a> et des projets concrets comptent autant que le diplôme aux yeux des recruteurs tech.',
      en: 'Yes, for many roles in development, data or design: WIYAO\'s roadmaps are precisely designed for self-study, with free resources at every step. Other roles (networking, advanced cybersecurity, management) benefit more from academic training or recognized certifications. Either way, a <a href="ecosysteme.html">network</a> and concrete projects matter as much as a diploma to tech recruiters.',
    },

    "faq.c2.q10": { fr: "Comment convaincre mes parents que la tech est un vrai métier ?", en: "How do I convince my parents that tech is a real career?" },
    "faq.c2.a10": {
      fr: 'Les chiffres et les parcours réels convainquent souvent mieux que les arguments abstraits : la page <a href="temoignages.html">Témoignages</a> réunit les statistiques du numérique togolais (croissance du secteur, salaires) et des portraits sourcés de professionnels togolais qui en vivent, justement pour appuyer la conversation en famille.',
      en: 'Real numbers and real paths often convince better than abstract arguments: the <a href="temoignages.html">Testimonials</a> page gathers statistics about Togolese digital tech (sector growth, salaries) and sourced portraits of Togolese professionals living off it, precisely to support the conversation with your family.',
    },
    "faq.c2.q11": { fr: "Combien gagne-t-on dans la tech au Togo ?", en: "How much do tech jobs pay in Togo?" },
    "faq.c2.a11": {
      fr: "Ça varie selon le métier, l'expérience et l'employeur. La page <a href=\"temoignages.html\">Témoignages</a> donne un repère sourcé (WageIndicator, 2026&nbsp;: 106 000 à 325 000 FCFA par mois pour un concepteur de sites internet), mais aucune grille officielle par métier n'est publiée au Togo&nbsp;: compare avec les offres réelles des plateformes de la page <a href=\"stages-emploi.html\">Stages &amp; emploi</a>.",
      en: "It varies by role, experience and employer. The <a href=\"temoignages.html\">Testimonials</a> page gives one sourced benchmark (WageIndicator, 2026: 106,000 to 325,000 FCFA per month for a web designer), but no official grid by role is published in Togo: compare with real offers on the platforms listed on the <a href=\"stages-emploi.html\">Internships &amp; jobs</a> page.",
    },
    "faq.c2.q12": { fr: "Je suis déjà en cours d'études et je pense m'être trompé de filière, je fais quoi ?", en: "I'm already studying and I think I picked the wrong track, what do I do?" },
    "faq.c2.a12": {
      fr: 'Ça arrive, et ce n\'est pas une catastrophe : plusieurs professionnels togolais de la tech ont changé de voie en cours de route (voir les <a href="temoignages.html">Témoignages</a>). Deux cas différents : si c\'est le domaine qui ne te convient plus, refais le <a href="test-orientation.html">test d\'orientation</a> avec un regard neuf : un changement proche (développement vers data, par exemple) réutilise souvent une bonne partie de ce que tu as déjà appris. Si c\'est plutôt l\'école qui pose problème alors que le domaine te plaît toujours, renseigne-toi sur un transfert vers une autre école pour la même filière plutôt que de tout recommencer. Dans les deux cas, parle-en au service scolarité de ton école actuelle et à quelqu\'un du métier visé avant de décider seul·e : tu sauras concrètement ce que tu perds et gagnes à changer.',
      en: 'It happens, and it\'s not a disaster: several Togolese tech professionals changed direction along the way (see <a href="temoignages.html">Testimonials</a>). Two different cases: if it\'s the field itself that no longer suits you, retake the <a href="test-orientation.html">orientation test</a> with fresh eyes: a nearby switch (development to data, for example) often reuses a lot of what you\'ve already learned. If it\'s the school that\'s the problem while the field still suits you, look into transferring to another school for the same track rather than starting over completely. Either way, talk to your current school\'s academic office and to someone already in the role you\'re aiming for before deciding alone: you\'ll know concretely what you lose and gain by switching.',
    },

    "faq.cat3.h2": { fr: "Sur les écoles et les frais", en: "About schools and fees" },
    "faq.c3.q1": { fr: "Toutes les écoles listées sont-elles reconnues par l'État ?", en: "Are all the listed schools recognized by the State?" },
    "faq.c3.a1": {
      fr: "Le badge « Agréé État » indique une présence sur la liste officielle du Ministère togolais de l'Enseignement Supérieur et de la Recherche (liste des établissements accrédités pour l'année académique 2026-2027, publiée le 24 juillet 2026, 111 établissements dont 13 publics).",
      en: 'The "State-accredited" badge indicates presence on the official list from the Togolese Ministry of Higher Education and Research (list of accredited institutions for the 2026-2027 academic year, published July 24, 2026, 111 institutions including 13 public ones).',
    },
    "faq.c3.q2": { fr: "Comment sont trouvés les frais de scolarité affichés ?", en: "How are the displayed tuition fees found?" },
    "faq.c3.a2": {
      fr: "Par une recherche active sur les sites officiels des écoles, des documents PDF signés et la presse togolaise. Chaque montant publié est sourcé.",
      en: "Through active research on schools' official websites, signed PDF documents and the Togolese press. Every published amount is sourced.",
    },
    "faq.c3.q3": { fr: "Pourquoi certaines écoles n'ont pas leurs frais affichés ?", en: "Why don't some schools have their fees displayed?" },
    "faq.c3.a3": {
      fr: "Parce que l'information n'a pas été trouvée quelque part de fiable et public. Plutôt que d'inventer un montant, WIYAO l'indique « non communiqué publiquement » : il faut alors contacter l'école directement.",
      en: 'Because the information wasn\'t found anywhere reliable and public. Rather than making up a figure, WIYAO marks it "not publicly disclosed": you\'ll need to contact the school directly.',
    },
    "faq.c3.q4": { fr: "WIYAO couvre quelles villes du Togo ?", en: "Which Togolese cities does WIYAO cover?" },
    "faq.c3.a4": {
      fr: "Majoritairement Lomé et Kara, avec des écoles également référencées à Sokodé, Bassar et Atakpamé.",
      en: "Mainly Lomé and Kara, with schools also listed in Sokodé, Bassar and Atakpamé.",
    },
    "faq.c3.q5": { fr: "Quelle est la différence entre BTS, Licence et Master ?", en: "What's the difference between BTS, Licence and Master?" },
    "faq.c3.a5": {
      fr: 'Le BTS (Bac+2) est un diplôme professionnalisant court. La Licence (Bac+3) peut être académique ou professionnelle. Le Master (Bac+5, souvent en 2 ans après la Licence) approfondit une spécialisation. Le <a href="ecoles.html#lexique">lexique des écoles</a> détaille aussi les autres sigles courants (LMD, CAMES, cursus ingénieur...).',
      en: 'The BTS (Bac+2) is a short, career-focused diploma. The Licence (Bac+3) can be academic or professional. The Master (Bac+5, often 2 years after the Licence) deepens a specialization. The <a href="ecoles.html#lexique">schools glossary</a> also explains other common acronyms (LMD, CAMES, engineering track...).',
    },
    "faq.c3.q6": { fr: "Puis-je étudier dans une école togolaise puis continuer mes études à l'étranger ?", en: "Can I study at a Togolese school and then continue abroad?" },
    "faq.c3.a6": {
      fr: 'Oui, c\'est un parcours courant. Un diplôme accrédité CAMES (Conseil Africain et Malgache pour l\'Enseignement Supérieur) ou reconnu par une université partenaire facilite la poursuite d\'études à l\'étranger. Vérifie ce point directement auprès de l\'école visée, et regarde aussi les <a href="bourses-financement.html#international">bourses internationales</a> pour financer une mobilité après une Licence.',
      en: 'Yes, this is a common path. A degree accredited by CAMES (the African and Malagasy Council for Higher Education) or recognized by a partner university makes it easier to continue studying abroad. Check this directly with the school in question, and also look at <a href="bourses-financement.html#international">international scholarships</a> to fund a move abroad after a Licence.',
    },

    "faq.c3.q7": { fr: "Que faire si je rate un concours d'entrée ?", en: "What if I fail an entrance exam?" },
    "faq.c3.a7": {
      fr: 'Ce n\'est pas une impasse : plusieurs écoles togolaises, en particulier privées, admettent en continu sur dossier et entretien, sans concours à date fixe. Le <a href="calendrier.html">calendrier</a> précise, école par école, lesquelles fonctionnent ainsi et à quel moment candidater.',
      en: 'It\'s not a dead end: several Togolese schools, especially private ones, admit on a rolling basis through application review and interview, with no fixed-date entrance exam. The <a href="calendrier.html">calendar</a> shows, school by school, which ones work this way and when to apply.',
    },
    "faq.c3.q8": { fr: "Où trouver les dates d'ouverture des candidatures et des concours ?", en: "Where can I find application and entrance exam dates?" },
    "faq.c3.a8": {
      fr: 'Sur la page <a href="calendrier.html">Calendrier</a> : le calendrier type d\'une candidature au Togo, puis les dates connues école par école (clôture, concours, rentrée), avec la source et l\'année de référence pour chacune.',
      en: 'On the <a href="calendrier.html">Calendar</a> page: the typical application timeline in Togo, then the known dates school by school (deadline, exam, start of term), with the source and reference year for each.',
    },
    "faq.c3.q9": { fr: "Un BTS ou une Licence suffit pour trouver un emploi, ou faut-il un Master ?", en: "Is a BTS or a Licence enough to find a job, or do I need a Master's?" },
    "faq.c3.a9": {
      fr: 'Pour beaucoup de métiers du développement, le niveau de diplôme compte moins qu\'on ne le pense : un portfolio de projets concrets pèse souvent plus qu\'un BTS ou une Licence seule aux yeux d\'un recruteur tech togolais (voir le guide de la page <a href="stages-emploi.html#guide">Stages &amp; emploi</a>). Un Master reste utile pour se spécialiser ou viser des postes à responsabilité, mais n\'est pas un prérequis pour démarrer.',
      en: 'For many development roles, the diploma level matters less than you\'d think: a portfolio of concrete projects often weighs more than a BTS or a Licence alone in the eyes of a Togolese tech recruiter (see the guide on the <a href="stages-emploi.html#guide">Internships &amp; jobs</a> page). A Master\'s remains useful to specialize or aim for senior positions, but isn\'t a prerequisite to get started.',
    },
    "faq.c3.q10": { fr: "Où faire les démarches du bac (diplôme, duplicata, authentification) ?", en: "Where do I handle bac paperwork (diploma, duplicate, authentication)?" },
    "faq.c3.a10": {
      fr: "Sur la plateforme en ligne de l'Office du Baccalauréat, <a href=\"https://officedubactogo.net/\" target=\"_blank\" rel=\"noopener\">officedubactogo.net</a>. Elle propose six démarches : authentification (vérifier que ton relevé et ton attestation sont authentiques), retrait du diplôme, duplicata en cas de perte, inscription au bac II en candidat libre, réclamation si tu penses qu'il y a une erreur dans tes résultats, et rectification d'erreurs sur le relevé ou l'attestation. Tu crées un compte, tu choisis la démarche, tu charges les pièces demandées (ton acte de naissance, par exemple) et tu paies en ligne. Les tarifs et la liste des pièces sont affichés pour chaque démarche sur la plateforme : vérifie-les là-bas au moment de ta demande. Les résultats du bac s'y consultent aussi. Pour les nouveautés annoncées (signature électronique, livraison des documents), vois les <a href=\"actualites.html\">Actualités</a>.",
      en: "On the Baccalaureate Office's online platform, <a href=\"https://officedubactogo.net/\" target=\"_blank\" rel=\"noopener\">officedubactogo.net</a> (in French). It offers six procedures: authentication (checking that your transcript and certificate are genuine), collecting your diploma, a duplicate after a loss, registering for the bac II as an external candidate, a complaint if you think there's an error in your results, and correction of errors on your transcript or certificate. You create an account, choose the procedure, upload the required documents (your birth certificate, for example) and pay online. Fees and required documents are listed for each procedure on the platform: check them there when you apply. Bac results can be looked up there too. For the announced new features (electronic signature, document delivery), see the <a href=\"actualites.html\">News</a> page."
    },

    "faq.cat5.h2": { fr: "Sur les bourses et le financement", en: "About scholarships and funding" },
    "faq.c5.q1": { fr: "Existe-t-il des bourses pour financer mes études d'informatique au Togo ?", en: "Are there scholarships to fund IT studies in Togo?" },
    "faq.c5.a1": {
      fr: 'Oui, plusieurs types : bourses propres à certaines écoles privées, bourse d\'État togolaise pour les universités publiques, bourses internationales (AUF, coopération bilatérale) et solutions bancaires comme le crédit scolaire. Tout est centralisé sur la page <a href="bourses-financement.html">Bourses &amp; financement</a>.',
      en: 'Yes, several kinds: scholarships specific to some private schools, the Togolese State scholarship for public universities, international scholarships (AUF, bilateral cooperation) and banking options like school loans. Everything is centralized on the <a href="bourses-financement.html">Scholarships &amp; funding</a> page.',
    },
    "faq.c5.q2": { fr: "Qui peut bénéficier de la bourse d'État togolaise ?", en: "Who can get the Togolese State scholarship?" },
    "faq.c5.a2": {
      fr: 'Elle est réservée aux étudiants de nationalité togolaise déjà inscrits dans une université publique (Université de Lomé ou Université de Kara), avec une moyenne « assez-bien » ou plus. Elle ne concerne pas les écoles privées. Le dossier se dépose physiquement auprès de la Direction des Bourses et Stages (DBS), selon un calendrier fixé chaque année : détails dans la section <a href="bourses-financement.html#etat">Bourse d\'État togolaise</a>.',
      en: 'It\'s reserved for Togolese nationals already enrolled in a public university (University of Lomé or University of Kara), with a "assez-bien" average or better. It doesn\'t apply to private schools. The application is filed in person with the Directorate of Scholarships and Internships (DBS), on a calendar set each year: details in the <a href="bourses-financement.html#etat">Togolese State scholarship</a> section.',
    },

    "faq.cat4.h2": { fr: "Après le choix", en: "After you've chosen" },
    "faq.c4.q1": { fr: "Comment trouver un stage ou un emploi ?", en: "How do I find an internship or a job?" },
    "faq.c4.a1": {
      fr: 'Direction la page <a href="stages-emploi.html">Stages &amp; emploi</a> : plateformes togolaises et employeurs numériques qui recrutent régulièrement.',
      en: 'Head to the <a href="stages-emploi.html">Internships &amp; jobs</a> page: Togolese platforms and digital employers that hire regularly.',
    },
    "faq.c4.q2": { fr: "Comment rencontrer d'autres personnes dans la tech togolaise, trouver un mentor ?", en: "How do I meet other people in Togolese tech, find a mentor?" },
    "faq.c4.a2": {
      fr: 'Rejoins une communauté active dans ton domaine : par exemple <a href="https://gdg.community.dev/gdg-lome/" target="_blank" rel="noopener">GDG Lomé</a> ou <a href="https://www.linkedin.com/company/tdevorg/" target="_blank" rel="noopener">TDEV</a> en développement, <a href="https://cotia.tg/" target="_blank" rel="noopener">CoTIA</a> en IA. Chaque <a href="roadmaps.html">roadmap</a> te propose maintenant celles qui correspondent à ton métier. La page <a href="ecosysteme.html#communautes">Écosystème togolais</a> liste toutes les communautés, événements, hubs et incubateurs : le moyen le plus concret de rencontrer des professionnels et un mentor informel, mieux qu\'un contact anonyme sur le site.',
      en: 'Join an active community in your field: for example <a href="https://gdg.community.dev/gdg-lome/" target="_blank" rel="noopener">GDG Lomé</a> or <a href="https://www.linkedin.com/company/tdevorg/" target="_blank" rel="noopener">TDEV</a> for development, <a href="https://cotia.tg/" target="_blank" rel="noopener">CoTIA</a> for AI. Every <a href="roadmaps.html">roadmap</a> now suggests the ones matching your role. The <a href="ecosysteme.html#communautes">Togolese ecosystem</a> page lists every community, event, hub and incubator: the most concrete way to meet professionals and an informal mentor, better than an anonymous contact on the site.',
    },
    "faq.c4.q3": { fr: "Puis-je travailler pour des entreprises étrangères depuis le Togo ?", en: "Can I work for foreign companies from Togo?" },
    "faq.c4.a3": {
      fr: 'Oui, le travail à distance (freelance ou salarié) est une vraie option pour un développeur togolais, via des plateformes comme Upwork, Contra ou Turing. C\'est exigeant (anglais, portfolio solide) mais ça élargit beaucoup le marché au-delà des employeurs locaux : détails dans le guide de la page <a href="stages-emploi.html#guide">Stages &amp; emploi</a>.',
      en: 'Yes, remote work (freelance or salaried) is a real option for a Togolese developer, through platforms like Upwork, Contra or Turing. It\'s demanding (English, a solid portfolio) but it widens the market well beyond local employers: details in the guide on the <a href="stages-emploi.html#guide">Internships &amp; jobs</a> page.',
    },

    "temoin.s1.h2": { fr: "C'est un vrai métier", en: "It's a real career" },
    "temoin.s1.desc": {
      fr: "Le numérique togolais n'est plus une niche : c'est un secteur suivi par le gouvernement, financé par des bailleurs internationaux, et qui recrute réellement.",
      en: "Togolese digital tech is no longer a niche: it's a sector tracked by the government, funded by international donors, and genuinely hiring.",
    },
    "temoin.s1.i1.h4": { fr: "Environ 4 % du PIB", en: "About 4% of GDP" },
    "temoin.s1.i1.p": {
      fr: "Part du numérique dans l'économie togolaise en 2022, selon WeAreTech Africa (mai 2025)&nbsp;: un chiffre en progression, avec un objectif affiché de 10&nbsp;% dans les prochaines années.",
      en: "Digital tech's share of the Togolese economy in 2022, according to WeAreTech Africa (May 2025): a growing figure, with a stated target of 10% in the coming years.",
    },
    "temoin.s1.i3.h4": { fr: "100 millions $ de la Banque mondiale", en: "$100 million from the World Bank" },
    "temoin.s1.i3.p": {
      fr: "Environ 62 milliards de FCFA approuvés en décembre 2024 pour la transformation numérique du Togo&nbsp;: connecter 8 000 institutions publiques au haut débit et plus d'un million de personnes à Internet.",
      en: "About 62 billion FCFA approved in December 2024 for Togo's digital transformation: connecting 8,000 public institutions to broadband and more than a million people to the Internet.",
    },
    "temoin.s1.i4.h4": { fr: "106 000 à 325 000 FCFA/mois", en: "106,000 to 325,000 FCFA/month" },
    "temoin.s1.i4.p": {
      fr: "Fourchette indicative 2026 pour un concepteur de sites internet et multimédia au Togo, selon WageIndicator. C'est une estimation&nbsp;: aucune grille officielle par métier n'est publiée, compare toujours avec les offres réelles.",
      en: "Indicative 2026 range for a web and multimedia designer in Togo, according to WageIndicator. It's an estimate: no official grid by role is published, so always compare with real job offers.",
    },
    "temoin.s1.i5.h4": { fr: "2 milliards+ FCFA de revenus cumulés", en: "2 billion+ FCFA in combined revenue" },
    "temoin.s1.i5.p": { fr: "Revenus cumulés revendiqués par les startups numériques réunies dans le collectif TogoTech (santé, finance, éducation, logistique, cybersécurité) lors de son lancement à Lomé, en octobre 2025, avec une centaine d'emplois directs créés.", en: "Combined revenue claimed by the digital startups brought together in the TogoTech collective (health, finance, education, logistics, cybersecurity) at its launch in Lomé in October 2025, with around a hundred direct jobs created." },
    "temoin.s1.i6.h4": { fr: "Des recruteurs togolais réels", en: "Real Togolese employers" },
    "temoin.s1.i6.p": { fr: 'Banques (BOA, Orabank, Coris), cybersécurité (ANCy, Cyber Defense Africa), fintech (Semoa, Gozem) et éditeurs de logiciels (CAGECFI) recrutent des profils informatiques à Lomé : la liste vérifiée, avec leurs offres récentes, est sur la page <a href="stages-emploi.html">Stages &amp; emploi</a>.', en: 'Banks (BOA, Orabank, Coris), cybersecurity (ANCy, Cyber Defense Africa), fintech (Semoa, Gozem) and software publishers (CAGECFI) hire IT profiles in Lomé: the verified list, with their recent openings, is on the <a href="stages-emploi.html">Internships &amp; jobs</a> page.' },
    "temoin.s2.h2": { fr: "Les secteurs qui recrutent", en: "Sectors that are hiring" },
    "temoin.s2.desc": {
      fr: "Le numérique togolais ne se limite pas au développement web : ces secteurs embauchent activement.",
      en: "Togolese digital tech isn't limited to web development: these sectors are actively hiring.",
    },
    "temoin.s2.i1.p": { fr: "Paiement mobile, inclusion financière : l'un des secteurs les plus dynamiques du numérique togolais.", en: "Mobile payments, financial inclusion: one of the most dynamic sectors in Togolese digital tech." },
    "temoin.s2.i2.p": { fr: "Solutions numériques pour l'agriculture, secteur clé de l'économie togolaise.", en: "Digital solutions for agriculture, a key sector of the Togolese economy." },
    "temoin.s2.i3.p": { fr: "Plateformes de vente en ligne et logistique associée, en forte croissance.", en: "Online sales platforms and associated logistics, growing fast." },
    "temoin.s2.i4.p": { fr: "Applications et services numériques pour la santé.", en: "Digital applications and services for healthcare." },
    "temoin.s2.i5.p": { fr: "Technologies éducatives : comme WIYAO.", en: "Educational technology: like WIYAO." },

    "temoin.s4.h2": { fr: "Fait au Togo", en: "Made in Togo" },
    "temoin.s4.intro": { fr: "Des applications, des sites et des outils publiés par des développeurs basés au Togo. Chacun s'apprend : la roadmap WIYAO qui y mène est indiquée. Tu as publié le tien ? <a href=\"proposer.html\">Propose-le</a>. Une réalisation est retirée sur simple demande de son auteur.", en: "Apps, websites and tools published by developers based in Togo. Each one can be learned: the WIYAO roadmap that leads there is shown. Published yours? <a href=\"proposer.html\">Suggest it</a>. Any project is removed at its author's request." },
    "temoin.s4.learn": { fr: "Ça s'apprend :", en: "Learn it:" },
    "temoin.s4.r1.p": { fr: "Affiche en direct l'écran d'un téléphone sur un ordinateur, sans câble ni compte.", en: "Shows a phone's screen live on a computer, with no cable and no account." },
    "temoin.s4.r1.meta": { fr: "Application Android · PTOKE Studio, Lomé", en: "Android app · PTOKE Studio, Lomé" },
    "temoin.s4.r1.learn": { fr: "roadmap Développement Mobile", en: "Mobile Development roadmap" },
    "temoin.s4.r1.source": { fr: "Fiche Google Play", en: "Google Play listing" },
    "temoin.s3.h2": { fr: "Ils l'ont fait", en: "They did it" },
    "temoin.s3.desc": {
      fr: "Des Togolais·es qui ont gagné un concours national, construit une carrière ou créé une entreprise dans la tech : parcours vérifiés et sourcés, pas des exemples inventés.",
      en: "Togolese people who won a national contest, built a career or started a company in tech: verified, sourced stories, not made-up examples.",
    },
    "temoin.s3.p9.name": { fr: "Équipe Z3n_", en: "Team Z3n_" },
    "temoin.s3.p9.role": { fr: "Étudiants, vainqueurs du CTF national 2026", en: "Students, winners of the 2026 national CTF" },
    "temoin.s3.p9.p": {
      fr: "Quatre étudiants, dont une étudiante en master 1 de cybersécurité à IPNET, l'école du capitaine. En novembre 2026, ils remportent à Lomé le CTF national, le concours de cybersécurité de l'ANCy, après une finale de 24 heures sans pause contre neuf autres équipes. Le concours est présenté sur la page <a href=\"ecosysteme.html#communautes\">Écosystème</a>, et ce métier s'apprend : <a href=\"roadmap.html?id=pentester\">roadmap Pentester / Ethical Hacker</a>.",
      en: "Four students, including a woman in the first year of a master's in cybersecurity at IPNET, the captain's school. In November 2026, in Lomé, they won the national CTF, ANCy's cybersecurity contest, after a 24-hour non-stop final against nine other teams. The contest is described on the <a href=\"ecosysteme.html#communautes\">Ecosystem</a> page, and you can learn this job: <a href=\"roadmap.html?id=pentester\">Pentester / Ethical Hacker roadmap</a>.",
    },
    "temoin.s3.p1.role": { fr: "Fondateur de WoeLab", en: "Founder of WoeLab" },
    "temoin.s3.p1.p": {
      fr: "Architecte et anthropologue, il fonde WoeLab, premier espace « africain de démocratie technologique » du Togo, où il défend le concept #LowHighTech : associer les plus modestes à l'innovation technologique. Il compte la W.Afate, première imprimante 3D africaine construite en déchets informatiques, parmi les meilleurs ambassadeurs de cette vision. Ashoka Fellow depuis 2017.",
      en: "An architect and anthropologist, he founded WoeLab, Togo's first \"African technological democracy\" space, where he champions the #LowHighTech concept: involving the most modest communities in technological innovation. He counts the W.Afate, the first African 3D printer built from computer waste, among the best ambassadors of this vision. Ashoka Fellow since 2017.",
    },
    "temoin.s3.p2.role": { fr: "Inventeur d'une imprimante 3D en déchets électroniques", en: "Inventor of a 3D printer made from e-waste" },
    "temoin.s3.p2.p": {
      fr: "Géographe de formation, sans bagage en informatique : il a fait des études de lettres. Avec le soutien de l'incubateur WoeLab, il met six mois à construire le premier prototype de la première imprimante 3D fabriquée en Afrique à partir de déchets électroniques, récupérés dans les décharges de Lomé. En 2013, le projet « W.AFATE to Mars », mené avec l'équipe de WoeLab et le FacLab (France), remporte la première place sur le site de Paris du NASA International Space Apps Challenge. Récompensé en 2014 à FAB10, à Barcelone.",
      en: "A trained geographer with no computer-science background: he studied literature. With support from the WoeLab incubator, he spent six months building the first prototype of the first 3D printer made in Africa from electronic waste, salvaged from Lomé's landfills. In 2013, the \"W.AFATE to Mars\" project, carried out with the WoeLab team and FacLab (France), took first place at the Paris site of the NASA International Space Apps Challenge. Awarded a prize in 2014 at FAB10 in Barcelona.",
    },
    "temoin.s3.p3.role": { fr: "CEO et cofondateur de Semoa Group", en: "CEO and co-founder of Semoa Group" },
    "temoin.s3.p3.p": {
      fr: "Ingénieur en Business Intelligence diplômé de Polytech Nantes (France), il débute dans le conseil en systèmes d'information pour de grands groupes en Europe, puis revient au Togo fonder Semoa Group, pour concevoir des solutions de paiement adaptées aux habitudes locales. En 2026, Semoa devient la toute première fintech togolaise agréée par la BCEAO comme établissement de paiement full service (PSP).",
      en: "A Business Intelligence engineer who graduated from Polytech Nantes (France), he began in information-systems consulting for large groups in Europe, then returned to Togo to found Semoa Group and design payment solutions suited to local habits. In 2026, Semoa became the very first Togolese fintech licensed by the BCEAO as a full-service payment institution (PSP).",
    },
    "temoin.s3.p4.role": { fr: "Ingénieure logicielle &amp; cofondatrice de GDG Lomé", en: "Software engineer &amp; co-founder of GDG Lomé" },
    "temoin.s3.p4.p": {
      fr: "Ingénieure logicielle et data scientist, cofondatrice de Women Techmakers Lomé et de GDG (Google Developer Group) Lomé. A fondé AFRI TECH HUB, à l'origine d'un kit informatique low-cost pour enseigner la programmation. Mandela Washington Fellow (YALI).",
      en: "Software engineer and data scientist, co-founder of Women Techmakers Lomé and GDG (Google Developer Group) Lomé. Founded AFRI TECH HUB, behind a low-cost computing kit for teaching programming. Mandela Washington Fellow (YALI).",
    },
    "temoin.s3.p5.role": { fr: "Consultante en cybersécurité", en: "Cybersecurity consultant" },
    "temoin.s3.p5.p": {
      fr: "Licence en ingénierie informatique, télécommunication et système, puis masters en administration et sécurité réseau (Université de Reims, France) et en assurance de l'information et cybersécurité (Florida Institute of Technology, États-Unis). De 2014 à 2019, elle gère les incidents informatiques à l'Office Togolais des Recettes, avant de devenir consultante indépendante, notamment pour l'audit sécurité de l'OIF à Paris.",
      en: "Bachelor's in computer engineering, telecommunications and systems, then master's degrees in network administration and security (University of Reims, France) and in information assurance and cybersecurity (Florida Institute of Technology, USA). From 2014 to 2019 she handled IT incidents at the Togolese Revenue Office (OTR), before becoming an independent consultant, notably for the OIF's security audit in Paris.",
    },
    "temoin.s3.p6.role": { fr: "Développeuse web et mobile", en: "Web and mobile developer" },
    "temoin.s3.p6.p": {
      fr: "Développeuse web et mobile originaire de Niamtougou, dans le nord du Togo. Sélectionnée en 2021, à 22 ans, pour l'Anzisha Prize Fellowship avec RBK Pearls, l'entreprise d'accessoires en perles qu'elle a fondée à Lomé en 2019.",
      en: "Web and mobile developer from Niamtougou, in northern Togo. Selected in 2021, at 22, for the Anzisha Prize Fellowship with RBK Pearls, the beaded-accessories business she founded in Lomé in 2019.",
    },
    "temoin.s3.p7.role": { fr: "Cofondateur de Karaba", en: "Co-founder of Karaba" },
    "temoin.s3.p7.p": {
      fr: "Licence en sciences et technologies (Université de Lomé, 2022), puis licence en transformation numérique et certificat en data intelligence (Institut Mines-Télécom Business School, France). Cofondateur et directeur général de Karaba, une IA conversationnelle qui connecte recruteurs et talents dans plus de 20 pays africains ; les candidats y construisent leur profil directement sur WhatsApp.",
      en: "Bachelor's in science and technology (University of Lomé, 2022), then a bachelor's in digital transformation and a certificate in data intelligence (Institut Mines-Télécom Business School, France). Co-founder and CEO of Karaba, a conversational AI that connects recruiters and talent in more than 20 African countries; candidates build their profile directly on WhatsApp.",
    },
    "temoin.s3.p8.role": { fr: "Ingénieure logicielle, à l'origine de SOLIMI", en: "Software engineer behind SOLIMI" },
    "temoin.s3.p8.p": {
      fr: "Ingénieure logicielle, elle crée avec son équipe SOLIMI, une carte prépayée adossée à Visa qu'on peut acheter sans compte bancaire, pour améliorer l'inclusion financière. Finaliste 2022 de l'Africa Prize for Engineering Innovation (Royal Academy of Engineering, Royaume-Uni). « Nous pensons que Solimi peut avoir un impact énorme, à la fois sur les communautés non bancarisées et sur celles à faibles revenus. »",
      en: "A software engineer, she and her team created SOLIMI, a Visa-backed prepaid card that can be bought without a bank account, to improve financial inclusion. 2022 finalist of the Africa Prize for Engineering Innovation (Royal Academy of Engineering, UK). \"We believe Solimi can have an enormous impact on both unbanked and low-income communities.\"",
    },
    "actu.t11.date": { fr: "3 septembre 2026", en: "September 3, 2026" },
    "actu.t11.h3": { fr: "L'ANCy lance un appel à talents en cybersécurité", en: "ANCy launches a call for cybersecurity talent" },
    "actu.t11.p": {
      fr: "L'Agence Nationale de Cybersécurité (ANCy) a ouvert un appel à manifestation d'intérêt pour constituer un vivier national d'experts togolais (audits, tests d'intrusion, réponse à incident, formation) : les candidatures étaient reçues jusqu'au 30 octobre 2026 à 17h30 et sont aujourd'hui closes. S'inscrit dans la Stratégie nationale de cybersécurité 2024-2028 ; le Togo est classé dans le top 10 africain de l'indice mondial de cybersécurité 2024 de l'UIT (88,8 points).",
      en: "Togo's National Cybersecurity Agency (ANCy) opened a call for expressions of interest to build a national pool of Togolese experts (audits, penetration testing, incident response, training): applications were accepted until October 30, 2026, 5:30 PM, and are now closed. Part of the 2024-2028 national cybersecurity strategy; Togo ranks in Africa's top 10 on the ITU's 2024 Global Cybersecurity Index (88.8 points).",
    },
    "actu.t11.cat": { fr: "Cybersécurité", en: "Cybersecurity" },
    "actu.t12.date": { fr: "24-29 août 2026", en: "August 24-29, 2026" },
    "actu.t12.h3": { fr: "1ʳᵉ édition de la Togo AI Summer School (TAISS)", en: "1st edition of the Togo AI Summer School (TAISS)" },
    "actu.t12.p": {
      fr: "100 participants sélectionnés parmi plus de 300 candidatures (Togo, Bénin, Niger) pour une semaine de\n             formation intensive à l'UniPod (Université de Lomé) : data science &amp; machine learning, analyse de\n             données &amp; business intelligence, data engineering &amp; MLOps, géo-intelligence &amp; SIG. Portée\n             par Togo AI Lab, soutenue par la coopération allemande (GIZ, ProDigiT).",
      en: "100 participants selected from over 300 applications (Togo, Benin, Niger) for a week of intensive training at UniPod (University of Lomé): data science & machine learning, data analysis & business intelligence, data engineering & MLOps, geo-intelligence & GIS. Run by Togo AI Lab, backed by German cooperation (GIZ, ProDigiT).",
    },
    "actu.t12.cat": { fr: "Formation", en: "Training" },
    "actu.t1.date": { fr: "12-13 août 2026", en: "August 12-13, 2026" },
    "actu.t1.h3": { fr: "Togo IT Days, 2ᵉ édition", en: "Togo IT Days, 2nd edition" },
    "actu.t1.p": {
      fr: "Conférence numérique tenue à l'Hôtel 2 Février (Lomé) : entrepreneuriat numérique, IA, cybersécurité,\n             développement des compétences des jeunes, numérique responsable et inclusion des femmes dans la tech,\n             avec hackathon et espace d'exposition de startups.",
      en: "Digital conference held at the February 2 Hotel (Hôtel 2 Février, Lomé): digital entrepreneurship, AI, cybersecurity, youth skills development, responsible digital practices and women's inclusion in tech, with a hackathon and startup exhibition space.",
    },
    "actu.t1.cat": { fr: "Événement", en: "Event" },
    "actu.t2.date": { fr: "Début août 2026", en: "Early August 2026" },
    "actu.t2.h3": { fr: "1ʳᵉ édition du Kara Digital Summit", en: "1st edition of the Kara Digital Summit" },
    "actu.t2.p": {
      fr: "Événement numérique tenu à Kara pour rapprocher la formation numérique des jeunes en dehors de Lomé,\n             avec un programme de mentorat personnalisé : extension prévue vers Dapaong, Sokodé, Atakpamé et Notsè\n             pour démocratiser l'usage pratique du numérique et de l'IA sur tout le territoire.",
      en: "Digital event held in Kara to bring digital training closer to young people outside Lomé, with a personalized mentoring program: expansion planned to Dapaong, Sokodé, Atakpamé and Notsè to spread practical use of digital tools and AI nationwide.",
    },
    "actu.t2.cat": { fr: "Événement", en: "Event" },
    "actu.t3.date": { fr: "24 juillet 2026", en: "July 24, 2026" },
    "actu.t3.h3": { fr: "Nouvelle liste des établissements accrédités pour 2026-2027", en: "New list of accredited institutions for 2026-2027" },
    "actu.t3.p": {
      fr: 'Le ministère de l\'Enseignement Supérieur publie la liste actualisée : 111 établissements reconnus\n             (13 publics, 98 privés), contre 97 l\'année précédente. Le ministère rappelle : « avant toute\n             inscription, vérifiez que l\'établissement choisi y figure ». WIYAO a mis à jour son comparateur\n             d\'écoles en conséquence (ajout d\'ISBIC-ALG, renommage de Collège de Paris Togo en Ascencia · Keyce,\n             retrait du badge Agréé État de DEFITECH).',
      en: 'The Ministry of Higher Education publishes the updated list: 111 recognized institutions (13 public, 98 private), up from 97 the previous year. The ministry reminds applicants: "before enrolling anywhere, check that the chosen institution is on the list." WIYAO updated its school comparison accordingly (added ISBIC-ALG, renamed Paris College Togo (Collège de Paris Togo) to Ascencia · Keyce, removed the State-accredited badge from DEFITECH).',
    },
    "actu.t3.cat": { fr: "Éducation", en: "Education" },
    "actu.t4.date": { fr: "18-29 mai 2026", en: "May 18-29, 2026" },
    "actu.t4.h3": { fr: "9 startups edtech togolaises accompagnées vers l'international", en: "9 Togolese edtech startups supported toward international markets" },
    "actu.t4.p": {
      fr: "Programme accéléré porté par l'Agence Togo Digital (ATD) avec le soutien de la GIZ (ProDigiT) :\n             9 startups sélectionnées sur 39 candidatures (dont 2 dirigées par des femmes) : MainBridge, Edumiaa,\n             Eforma Africa, ENOVSKY, Edufast, SKULLVI, Deezpro, Nufia et Mon Choix Ma Carrière. Elles participent\n             ensuite à eLearning Africa (Accra) ; les projets les plus avancés reçoivent un accompagnement\n             supplémentaire du Djanta Tech Hub.",
      en: "Accelerator program run by the Togo Digital Agency (ATD) with support from GIZ (ProDigiT): 9 startups selected out of 39 applications (2 of them women-led): MainBridge, Edumiaa, Eforma Africa, ENOVSKY, Edufast, SKULLVI, Deezpro, Nufia and My Choice My Career (Mon Choix Ma Carrière). They then took part in eLearning Africa (Accra); the most advanced projects receive additional support from Djanta Tech Hub.",
    },
    "actu.t4.cat": { fr: "Startups", en: "Startups" },
    "actu.t5.date": { fr: "7 mai 2026", en: "May 7, 2026" },
    "actu.t5.h3": { fr: "Inauguration officielle du Djanta Tech Hub", en: "Official opening of Djanta Tech Hub" },
    "actu.t5.p": {
      fr: "Lancement officiel à Lomé, le 7 mai 2026, de cet incubateur national financé par la Banque mondiale (projet d'accélération de la transformation numérique, PANT), en partenariat avec un incubateur panafricain : incubation, accélération et mentorat pour les startups à composante technologique, via deux programmes, Idée-Action (pré-incubation) et Innov'Action (startups existantes). Environ 72 startups togolaises doivent être accompagnées entre juin 2026 et juillet 2027, et le fonds « Start » doit soutenir une trentaine de jeunes entrepreneurs (15 000 € par projet en moyenne).",
      en: "Official launch in Lomé on May 7, 2026 of this national incubator funded by the World Bank (Digital Transformation Acceleration Project, PANT), in partnership with a pan-African incubator: incubation, acceleration and mentoring for startups with a technology component, through two programs, Idée-Action (pre-incubation) and Innov'Action (existing startups). Around 72 Togolese startups are to be supported between June 2026 and July 2027, and the \"Start\" fund is to back around thirty young entrepreneurs (€15,000 per project on average).",
    },
    "actu.t5.cat": { fr: "Écosystème", en: "Ecosystem" },
    "actu.t6.date": { fr: "26 avril 2026", en: "April 26, 2026" },
    "actu.t6.h3": { fr: "Six centres d'innovation tech annoncés en région", en: "Six regional tech innovation centers announced" },
    "actu.t6.p": {
      fr: 'Le Togo prépare six « Pods » technologiques (incubation, formation, accompagnement de projets) dans les\n             préfectures de Tône, Kozah, Tchaoudjo, Ogou, Kloto et Zio, financés par la Banque mondiale (IDA),\n             objectif : sortir les opportunités numériques de la seule concentration à Lomé. Projet encore en phase\n             préparatoire (appel à manifestation d\'intérêt lancé, aucune construction démarrée à cette date).',
      en: 'Togo is preparing six tech "Pods" (incubation, training, project support) in the Tône, Kozah, Tchaoudjo, Ogou, Kloto and Zio prefectures, funded by the World Bank (IDA), the goal: spread digital opportunities beyond Lomé alone. Project still in the preparatory phase (call for expressions of interest launched, no construction started as of this date).',
    },
    "actu.t6.cat": { fr: "Gouvernement", en: "Government" },
    "actu.t7.date": { fr: "16 avril 2026", en: "April 16, 2026" },
    "actu.t7.h3": { fr: "L'Université de Lomé part à la rencontre des futurs bacheliers", en: "University of Lomé reaches out to future high-school graduates" },
    "actu.t7.p": {
      fr: "Campagne nationale de sensibilisation dans une quarantaine de lycées des régions Maritime, Plateaux\n             Ouest et Centrale : système LMD, filières, conditions d'admission, bourses et vie étudiante, avec\n             temps d'échange dédié aux questions des élèves de première et terminale.",
      en: "National outreach campaign across about forty high schools in the Maritime, Plateaux Ouest and Centrale regions: the LMD system, programs, admission requirements, scholarships and student life, with dedicated Q&amp;A time for 11th and 12th grade students.",
    },
    "actu.t7.cat": { fr: "Éducation", en: "Education" },
    "stages.hero.cta": { fr: "Décrocher un stage : 6 conseils", en: "Landing an internship: 6 tips" },
    "stages.s1.i1.st": { fr: "Agence publique, liste les métiers porteurs et les écoles", en: "Public agency, lists high-demand careers and schools" },
    "stages.s1.i2.st": { fr: "Portail généraliste, pages Informatique et Développeur", en: "General portal with IT and Developer pages" },
    "stages.s1.i3.st": { fr: "Cabinet de Lomé : emplois, stages, concours, bourses", en: "Lomé agency: jobs, internships, exams, scholarships" },
    "stages.s1.i4.st": { fr: "Portail ouest-africain, catégorie Informatique pour le Togo", en: "West African portal with an IT category for Togo" },
    "stages.s1.i5.st": { fr: "Surtout utile pour les formations tech", en: "Mostly useful for tech training courses" },
    "stages.s1.i6.st": { fr: "Aucune offre au Togo le 30 décembre 2026", en: "No listing in Togo on December 30, 2026" },
    "stages.s1.i7.st": { fr: "Annuaire d'entreprises et offres d'emploi au Togo", en: "Company directory and job listings in Togo" },
    "stages.s1.i8.st": { fr: "Cabinet de recrutement régional, catégorie Informatique", en: "Regional recruitment agency with an IT category" },
    "stages.s1.i9.st": { fr: "Offres au Togo, conseils et outils de CV", en: "Listings in Togo, advice and CV tools" },
    "stages.s1.i10.st": { fr: "En complément, surtout pour les entreprises internationales", en: "A useful extra, mostly for international companies" },
    "stages.s1.i11.st": { fr: "Surtout marketing digital et community management", en: "Mostly digital marketing and community management" },
    "stages.s1.i13.st": { fr: "Placement et intérim, à Lomé et dans les autres villes", en: "Placement and temp work, in Lomé and other cities" },
    "stages.s1.i14.st": { fr: "Rassemble les offres des principales plateformes du pays", en: "Gathers listings from the country's main platforms" },
    "stages.s1.i15.st": { fr: "Candidature en un clic, inscription gratuite", en: "One-click applications, free sign-up" },
    "stages.s1.i16.st": { fr: "Recrutement panafricain, plutôt pour les cadres", en: "Pan-African recruitment, mostly for executives" },
    "stages.s1.i17.st": { fr: "Catégorie Informatique : stages et emplois", en: "IT category: internships and jobs" },
    "stages.s2.i1.st": { fr: "Agence publique, a recruté surtout des profils tech en juillet 2026", en: "Public agency, hired mostly tech profiles in July 2026" },
    "stages.s2.i2.st": { fr: "Cybersécurité : 3 postes affichés (31 décembre 2026)", en: "Cybersecurity: 3 positions shown (December 31, 2026)" },
    "stages.s2.i3.st": { fr: "Candidature spontanée seulement (31 décembre 2026)", en: "Unsolicited applications only (December 31, 2026)" },
    "stages.s2.i4.st": { fr: "2 postes à Lomé, dont 1 tech (31 décembre 2026)", en: "2 openings in Lomé, 1 of them in tech (December 31, 2026)" },
    "stages.s2.i5.st": { fr: "3 postes tech ouverts (31 décembre 2026)", en: "3 tech openings (December 31, 2026)" },
    "stages.s2.i6.st": { fr: "Stages annuels en informatique, candidatures 2026 closes", en: "Yearly IT internships, 2026 applications closed" },
    "stages.s2.i7.st": { fr: "Aucune offre informatique au Togo (31 décembre 2026)", en: "No IT opening in Togo (December 31, 2026)" },
    "stages.s2.i8.st": { fr: "Dernière offre informatique à Lomé close le 22 novembre 2026", en: "Latest IT opening in Lomé closed on November 22, 2026" },
    "stages.s2.i9.st": { fr: "2 postes informatiques, candidatures jusqu'au 31 décembre 2026", en: "2 IT positions, applications until December 31, 2026" },
    "stages.s2.i10.st": { fr: "Stages 2027 pour Master 2 : jusqu'au 31 décembre 2026, 13h00", en: "2027 internships for Master's students: until December 31, 2026, 1:00 pm" },
    "stages.s2.i11.st": { fr: "5 postes ouverts en octobre 2026, clos depuis", en: "5 positions opened in October 2026, now closed" },
    "stages.s2.i12.st": { fr: "Aucun poste ouvert (31 décembre 2026)", en: "No position open (December 31, 2026)" },
    "stages.s2.i13.st": { fr: "Développeurs et techniciens réseau, dernière offre en septembre 2026", en: "Developers and network technicians, latest opening in September 2026" },
    "stages.s2.i14.st": { fr: "Aucune offre au Togo (31 décembre 2026)", en: "No opening in Togo (December 31, 2026)" },
    "stages.s2.i15.st": { fr: "Recrute souvent, mais rarement en informatique", en: "Hires often, but rarely in IT" },
    "stages.s2.i18.st": { fr: "Conseil en économie numérique et en données", en: "Digital economy and data advice" },
    "stages.s3.i1.st": { fr: "Un premier stage pratique, par exemple chez WoeLab", en: "A first hands-on internship, for example at WoeLab" },
    "stages.s3.i2.st": { fr: "Là où les opportunités circulent en premier", en: "Where opportunities are shared first" },
    "stages.s1.h2": { fr: "Plateformes d'emploi et de stage", en: "Job and internship platforms" },
    "stages.s1.i1.p": {
      fr: 'Agence publique togolaise de l\'emploi. Sa page « métiers porteurs » classe les métiers informatiques parmi les secteurs prioritaires (ingénieur systèmes/réseau, télécom, développeur, administrateur système, gestionnaire de projet IT...) et référence les écoles qui y forment.',
      en: 'Togolese public employment agency. Its "high-demand careers" page ranks IT roles among priority sectors (systems/network engineer, telecom, developer, systems administrator, IT project manager...) and lists the schools that train for them.',
    },
    "stages.s1.i2.p": {
      fr: "Portail généraliste avec des pages dédiées Informatique et Développeur (offres Flutter, Java Spring, Angular, React Native déjà vues).",
      en: "General job portal with dedicated IT and Developer pages (Flutter, Java Spring, Angular, React Native listings already seen).",
    },
    "stages.s1.i3.p": {
      fr: "Cabinet de recrutement basé à Lomé, très actif (emplois, stages, concours, bourses). Pas de catégorie informatique dédiée, mais des offres tech y apparaissent régulièrement.",
      en: "Recruitment firm based in Lomé, very active (jobs, internships, exams, scholarships). No dedicated IT category, but tech listings appear there regularly.",
    },
    "stages.s1.i4.p": {
      fr: "Portail régional ouest-africain avec une catégorie Informatique dédiée pour le Togo : la structure existe, le volume d'offres varie selon les périodes.",
      en: "West African regional portal with a dedicated IT category for Togo: the structure exists, though listing volume varies over time.",
    },
    "stages.s1.i5.p": {
      fr: "Utile surtout pour les formations tech (Python, DevOps &amp; Cloud, IA, Power BI) plutôt que pour les offres d'emploi à proprement parler.",
      en: "Mostly useful for tech training listings (Python, DevOps &amp; Cloud, AI, Power BI) rather than job postings as such.",
    },
    "stages.s1.i6.p": {
      fr: "Portail généraliste avec une catégorie Informatique très détaillée (développeur, ingénieur systèmes, technicien support, responsable informatique...). Sa page Togo n'affichait aucune offre le 30 décembre 2026 : regarde d'abord les autres plateformes.",
      en: "General job portal with a very detailed IT category (developer, systems engineer, support technician, IT manager...). Its Togo page showed no listing on December 30, 2026: check the other platforms first.",
    },
    "stages.s1.i7.p": {
      fr: "Annuaire d'entreprises et portail d'offres d'emploi panafricain avec une section togolaise active ; profil professionnel gratuit et candidature en ligne.",
      en: "Pan-African business directory and job portal with an active Togolese section; free professional profile and online applications.",
    },
    "stages.s1.i8.p": {
      fr: "Cabinet de recrutement régional (Togo, Sénégal, Mali, Côte d'Ivoire, Burkina Faso) avec une catégorie Informatique dédiée dans son moteur de recherche d'offres.",
      en: "Regional recruitment firm (Togo, Senegal, Mali, Côte d'Ivoire, Burkina Faso) with a dedicated IT category in its job search engine.",
    },
    "stages.s1.i9.p": {
      fr: "Agrégateur d'offres pour le Togo avec conseils de recherche d'emploi et outils de CV, met en avant les secteurs porteurs locaux (numérique, banque, logistique portuaire).",
      en: "Job aggregator for Togo with job-search advice and CV tools, highlights local high-demand sectors (digital, banking, port logistics).",
    },
    "stages.s1.i10.p": {
      fr: "Les grands moteurs de recherche d'emploi mondiaux indexent aussi des offres basées à Lomé et au Togo : utile en complément des plateformes locales, surtout pour les entreprises internationales.",
      en: "The major global job search engines also index listings based in Lomé and Togo: useful alongside local platforms, especially for international companies.",
    },
    "stages.s1.i11.p": {
      fr: "Portail généraliste avec une section Togo active : particulièrement utile pour les profils marketing digital et community management, moins représentés sur les autres plateformes de cette liste.",
      en: "General-purpose portal with an active Togo section: particularly useful for digital marketing and community management profiles, which are less represented on the other platforms in this list.",
    },
    "stages.s1.i13.p": {
      fr: "Agence togolaise de placement et d'intérim, avec une catégorie Informatique dédiée dans son moteur de recherche d'offres et une couverture au-delà de Lomé (Kara, Sokodé, Atakpamé, Kpalimé, Dapaong...).",
      en: "Togolese staffing and interim placement agency, with a dedicated IT category in its job search engine and coverage beyond Lomé (Kara, Sokodé, Atakpamé, Kpalimé, Dapaong...).",
    },
    "stages.s1.i14.p": {
      fr: "Agrégateur togolais assisté par IA : rassemble en une seule recherche les offres des principales plateformes du pays, classées selon le profil du candidat, actualisées chaque jour.",
      en: "AI-assisted Togolese aggregator: gathers offers from the country's main platforms into a single search, ranked to match the candidate's profile, updated daily.",
    },
    "stages.s1.i15.p": {
      fr: "Plateforme togolaise de recrutement nouvelle génération : plus de 160 offres actives, plus de 100 entreprises partenaires, candidature en un clic, inscription gratuite.",
      en: "Next-generation Togolese recruitment platform: over 160 active listings, over 100 partner companies, one-click applications, free registration.",
    },
    "stages.s1.i16.p": {
      fr: "Cabinet de recrutement et chasse de têtes panafricain (37 pays), avec des pages dédiées par poste IT au Togo (ingénieur informatique industrielle, chef de projet informatique, responsable des systèmes d'information). Plutôt orienté cadres qu'offres en volume.",
      en: "Pan-African recruitment and executive search firm (37 countries), with dedicated pages per IT role in Togo (industrial IT engineer, IT project manager, information systems manager). Geared more toward senior/executive roles than high-volume listings.",
    },
    "stages.s1.i17.p": {
      fr: "Filiale togolaise du réseau international Option Carrière, avec une catégorie Informatique dédiée (offres déjà vues : stages Python/Django, administrateurs systèmes, développeurs Laravel/Vue.js).",
      en: "Togolese branch of the international Option Carrière (Career Option) network, with a dedicated IT category (listings already seen: Python/Django internships, systems administrators, Laravel/Vue.js developers).",
    },

    "stages.s2.h2": { fr: "Employeurs qui recrutent des profils tech", en: "Employers hiring tech profiles" },
    "stages.s2.i1.p": {
      fr: "Agence publique pilotant la digitalisation de l'État togolais. Sa dernière grande vague de recrutement, en juillet 2026 (candidatures jusqu'au 9 juillet), visait surtout des profils tech : développeurs full-stack, front-end, Rust et Odoo, architectes, intégrateurs systèmes, chefs de projet IT, Scrum Masters, UX/UI designer, responsables produit et stagiaires data analyst. Ses offres de novembre 2026 n'étaient pas techniques (community manager, formateur, vidéaste…), et sa page de recrutement n'en affichait aucune le 31 décembre 2026 (erreur du site) ; on peut aussi s'inscrire dans sa base de candidats, sur son site.",
      en: "Public agency leading the digitalization of the Togolese State. Its latest major hiring round, in July 2026 (applications until July 9), mostly targeted tech profiles: full-stack, front-end, Rust and Odoo developers, architects, systems integrators, IT project managers, Scrum Masters, a UX/UI designer, product managers and data analyst interns. Its November 2026 openings were not technical (community manager, trainer, videographer…), and its recruitment page showed none on December 31, 2026 (website error); you can also sign up to its candidate database on its website.",
    },
    "stages.s2.i2.p": {
      fr: "Coentreprise entre l'État togolais et Asseco Data Systems, opère le CERT national et un SOC. Trois postes affichés sur son site le 31 décembre 2026 (analyste SOC, consultant et formateur en cybersécurité), sans date limite : demande s'ils sont toujours ouverts avant de postuler. La candidature spontanée est possible.",
      en: "Joint venture between the Togolese State and Asseco Data Systems, operates the national CERT and a SOC. Three positions shown on its website on December 31, 2026 (SOC analyst, cybersecurity consultant and trainer), with no deadline: ask whether they are still open before applying. Unsolicited applications are accepted.",
    },
    "stages.s2.i3.p": {
      fr: "Deuxième opérateur télécom du pays. Sa page carrière est un simple formulaire de candidature spontanée (CV, lettre de motivation et poste visé), sans offre publiée (vérifié le 31 décembre 2026).",
      en: "The country's second telecom operator. Its careers page is a simple spontaneous application form (CV, cover letter and the position you are applying for), with no openings posted (checked December 31, 2026).",
    },
    "stages.s2.i4.p": {
      fr: "Opérateur télécom historique du Togo (fixe, mobile, Mobile Money), né de la fusion de Togo Telecom et Togocel en 2017, rebaptisé Yas Togo en novembre 2024 dans le cadre du rebranding panafricain du groupe Axian (le Mobile Money Tmoney devient Mixx by Yas). Sa page carrière renvoie au portail de recrutement du groupe Axian : le 31 décembre 2026, 2 postes affichés à Lomé, dont un poste tech, ingénieur MLOps et plateforme de données (publié le 26 mars 2026).",
      en: "Togo's historic telecom operator (fixed line, mobile, Mobile Money), born from the 2017 merger of Togo Telecom and Togocel, renamed Yas Togo in November 2024 as part of the Axian group's pan-African rebrand (its Tmoney mobile money service becomes Mixx by Yas). Its careers page leads to the Axian group's recruitment portal: on December 31, 2026, 2 openings shown in Lomé, including one tech role, MLOps and data platform engineer (posted March 26, 2026).",
    },
    "stages.s2.i5.p": {
      fr: "Application de mobilité et super-app (courses, livraison, paiement mobile) fondée et lancée à Lomé en 2018, aujourd'hui présente dans plusieurs pays d'Afrique francophone. Ses offres sont publiées sur sa page Breezy HR : le 31 décembre 2026, trois postes tech ouverts notamment à Lomé, Cybersecurity Manager (publié le 7 décembre, master ou expérience équivalente, au moins 4 ans d'expérience en sécurité), QA Engineer (au moins 3 ans d'expérience) et Senior Growth Analyst (analyse de données, SQL), à côté de postes commerciaux et de support. Des offres de développeur back-end et de data engineer y ont aussi été publiées par le passé ; la candidature spontanée est possible.",
      en: "Mobility super-app (rides, delivery, mobile payments) founded and launched in Lomé in 2018, now present in several French-speaking African countries. Its openings are posted on its Breezy HR page: on December 31, 2026, three tech roles open in Lomé, some in other cities too: Cybersecurity Manager (posted December 7, Master's degree or equivalent experience, at least 4 years of experience in security), QA Engineer (at least 3 years of experience) and Senior Growth Analyst (data analysis, SQL), alongside sales and support roles. Back-end developer and data engineer openings have also been posted there in the past; spontaneous applications are accepted.",
    },
    "stages.s2.i6.p": {
      fr: "Institution financière régionale dont le siège se trouve à Lomé. Programme de stages annuel au siège, avec une filière informatique et cybersécurité (réseaux, systèmes, développement, exploitation et gestion de projets IT) : en 2026, stages du 1er septembre au 30 novembre, candidatures en ligne jusqu'au 10 juillet, réservées aux étudiants ressortissants d'un pays de l'UEMOA. Le 31 décembre 2026, aucune offre sur son portail et pas encore d'appel pour les stages 2027.",
      en: "Regional financial institution headquartered in Lomé. Yearly internship program at headquarters, with an IT and cybersecurity track (networks, systems, development, IT operations and project management): in 2026, internships from September 1 to November 30, online applications until July 10, open to students who are nationals of a WAEMU country. On December 31, 2026, no opening on its portal and no call yet for 2027 internships.",
    },
    "stages.s2.i7.p": {
      fr: "Groupe bancaire panafricain dont le siège se trouve à Lomé, présent dans 35 pays d'Afrique subsaharienne. Ses offres, pour tous ses pays, paraissent sur son portail de recrutement (profils expérimentés et programmes pour jeunes diplômés), accessible depuis sa page Carrières : le 31 décembre 2026, trois offres en informatique (deux en cybersécurité au Ghana, une de développeur au Malawi) et aucune au Togo. En octobre 2026, le groupe cherchait un ingénieur logiciel principal au Togo (licence, 5 à 8 ans d'expérience ; clos le 30 octobre). Son centre logiciel, eProcess International, a aussi publié des offres d'ingénieur DevOps et de responsable technique virtualisation et stockage, closes en mai et juin 2026.",
      en: "Pan-African banking group headquartered in Lomé, present in 35 sub-Saharan African countries. Its openings, for all its countries, are posted on its recruitment portal (experienced professionals and graduate programmes), reachable from its Careers page: on December 31, 2026, three IT openings (two in cybersecurity in Ghana, one developer role in Malawi) and none in Togo. In October 2026, the group was looking for a lead software engineer in Togo (Bachelor's degree, 5 to 8 years of experience; closed October 30). Its software centre, eProcess International, also posted DevOps engineer and virtualization and storage technical lead openings, closed in May and June 2026.",
    },
    "stages.s2.i8.p": {
      fr: "Filiale togolaise du groupe bancaire panafricain Orabank (12 filiales en Afrique de l'Ouest et Centrale). Offres informatiques publiées en 2026 pour Lomé : directeur des systèmes d'information (Bac+4/5 et 10 ans d'expérience), responsable de la sécurité des systèmes d'information (Bac+5 et 10 ans d'expérience, clos le 20 septembre), administrateur de bases de données et systèmes (clos le 22 novembre). Les offres du groupe paraissent dans sa rubrique Carrière ; regarde la date limite, car les offres closes y restent affichées.",
      en: "Togolese subsidiary of the pan-African Orabank banking group (12 subsidiaries across West and Central Africa). IT openings posted in 2026 for Lomé: Chief Information Officer (Bac+4/5 and 10 years of experience), information security manager (Bac+5 and 10 years of experience, closed September 20), database and systems administrator (closed November 22). The group's openings appear in its Careers section; check the deadline, because closed openings stay listed there.",
    },
    "stages.s2.i9.p": {
      fr: "Filiale togolaise du groupe bancaire panafricain Bank of Africa. En décembre 2026, elle cherche un analyste cybersécurité et un informaticien systèmes et réseaux (Bac+4/5 et au moins 3 ans d'expérience pour l'informaticien) : candidatures par e-mail jusqu'au 31 décembre 2026. Ses offres paraissent sur la page « Offres d'emploi » de son site et sur les sites d'emploi.",
      en: "Togolese subsidiary of the pan-African Bank of Africa group. In December 2026, it is looking for a cybersecurity analyst and a systems and network IT specialist (Bac+4/5 and at least 3 years of experience for the IT specialist): applications by email until December 31, 2026. Its openings appear on the \"Job offers\" page of its website and on job sites.",
    },
    "stages.s2.i10.p": {
      fr: "Banque centrale des huit pays de l'UEMOA, avec une agence nationale à Lomé. Programme de stages 2027 : 3 à 6 mois, à Dakar ou dans l'agence d'un des huit pays, dont le Togo, avec une indemnité mensuelle ; l'informatique fait partie des domaines ouverts. Pour les étudiants ressortissants de l'UMOA, de 26 ans au plus, inscrits en Master 2 (Bac+5) ; candidatures en ligne jusqu'au 31 décembre 2026 à 13h00 (heure de Lomé). Côté emploi, elle recrute régulièrement des profils informatiques, le plus souvent pour son siège à Dakar (en 2026 : administrateur de bases de données, analyste sécurité des systèmes d'information) : Bac+5 et au moins 2 ans d'expérience, candidats de 18 à 40 ans ressortissants de l'UMOA. Aucun poste informatique ouvert le 31 décembre 2026.",
      en: "Central bank of the eight WAEMU countries, with a national agency in Lomé. 2027 internship program: 3 to 6 months, in Dakar or at the agency of one of the eight countries, Togo included, with a monthly allowance; IT is one of the fields covered. For students who are WAMU nationals, aged 26 or under, enrolled in the second year of a Master's degree (Bac+5); online applications until December 31, 2026 at 1:00 pm (Lomé time). As for jobs, it regularly hires IT profiles, most often for its headquarters in Dakar (in 2026: database administrator, information systems security analyst): Bac+5 and at least 2 years of experience, applicants aged 18 to 40 who are WAMU nationals. No IT position open on December 31, 2026.",
    },
    "stages.s2.i11.p": {
      fr: "Agence publique togolaise de régulation et de réponse à incident en cybersécurité (CERT.tg). En octobre 2026, elle a ouvert cinq postes, dont un auditeur des systèmes d'information (3 ans d'expérience) et un administrateur systèmes et réseaux (5 ans d'expérience), clos le 30 octobre 2026. Son site n'affiche pas d'offres : cette annonce est parue sur un site d'emploi togolais. En septembre 2026, elle avait aussi lancé un appel national pour référencer les talents togolais en cybersécurité (audits, tests d'intrusion, réponse à incident, formation), clos le 30 octobre 2026.",
      en: "Togolese public cybersecurity regulation and incident-response agency (CERT.tg). In October 2026, it opened five positions, including an information systems auditor (3 years of experience) and a systems and network administrator (5 years of experience), closed on October 30, 2026. Its website shows no openings: this ad appeared on a Togolese job site. In September 2026, it had also launched a national call to register Togolese cybersecurity talent (audits, penetration testing, incident response, training), which closed on October 30, 2026.",
    },
    "stages.s2.i12.p": {
      fr: "Fintech togolaise fondée à Lomé en 2016, spécialisée dans le paiement digital et la digitalisation du cash (solution Cashpay), présente dans 14 pays d'Afrique. Ses offres sont publiées sur sa page JOIN : aucun poste ouvert le 31 décembre 2026 ; elle y a cherché un·e développeur·se fullstack Symfony en CDI à Lomé.",
      en: "Togolese fintech founded in Lomé in 2016, specializing in digital payments and cash digitization (Cashpay solution), present in 14 African countries. Its openings are posted on its JOIN page: no position open on December 31, 2026; it previously looked there for a full-stack Symfony developer on a permanent contract in Lomé.",
    },
    "stages.s2.i13.p": {
      fr: "Cabinet togolais d'expertise informatique et de management créé en 2001 à Lomé, présent dans 11 pays africains à travers ses filiales : éditeur de PERFECT (logiciel de gestion des institutions de microfinance), de solutions de finance digitale et de solutions pour l'État. Recrute régulièrement à Lomé : développeurs Java, Spring, Flutter ou Angular (novembre 2025, avril et septembre 2026) et technicien réseau et sécurité (avril 2026), au niveau Bac+3, le plus souvent avec de l'expérience ; aucune annonce tech repérée depuis (vérifié le 31 décembre 2026). Pas d'offres sur son site : les annonces paraissent sur les sites d'emploi togolais, et les candidatures se font par e-mail.",
      en: "Togolese IT and management consulting firm founded in 2001 in Lomé, present in 11 African countries through its subsidiaries: publisher of PERFECT (management software for microfinance institutions), digital finance solutions and government solutions. Hires regularly in Lomé: Java, Spring, Flutter or Angular developers (November 2025, April and September 2026) and a network and security technician (April 2026), at Bac+3 level, usually with experience; no tech ad found since then (checked December 31, 2026). No openings on its own website: ads appear on Togolese job sites, and applications go by email.",
    },
    "stages.s2.i14.p": {
      fr: "Filiale togolaise du groupe bancaire panafricain Coris Bank International. Les offres de tout le groupe paraissent sur son portail Carrière, qui a déjà publié des postes informatiques (support monétique, sécurité opérationnelle, infrastructures techniques) : le 31 décembre 2026, aucune offre au Togo et aucun poste informatique.",
      en: "Togolese subsidiary of the pan-African banking group Coris Bank International. Openings for the whole group appear on its Careers portal, which has already posted IT roles (monetics support, operational security, technical infrastructure): on December 31, 2026, no openings in Togo and no IT role.",
    },
    "stages.s2.i15.p": {
      fr: "Premier terminal à conteneurs d'Afrique de l'Ouest (filiale du groupe MSC), au Port autonome de Lomé. Recrute régulièrement (en 2026 : planificateurs des opérations, contrôleur de gestion, directeur des ressources humaines adjoint) ; ses dernières offres en informatique repérées datent de 2022 (administrateur d'applications et de bases de données, technicien IT). Ses offres paraissent maintenant sur la page « Offres d'emploi » de son site, et sur les sites d'emploi togolais ; aucune en informatique le 31 décembre 2026.",
      en: "West Africa's first container terminal (MSC group subsidiary), at the Port of Lomé. Hires regularly (in 2026: operations planners, management controller, deputy HR director); its latest IT openings we found date from 2022 (application and database administrator, IT technician). Its openings now appear on the \"Offres d'emploi\" (job openings) page of its website, and on Togolese job sites; none in IT on December 31, 2026.",
    },
    "stages.s2.i18.p": {
      fr: "Coopération allemande au Togo : le projet ProDigiT (transformation digitale de l'économie togolaise, de juillet 2022 à avril 2028) appuie l'Agence Togo Digital, les startups et la digitalisation des petites entreprises. Ses offres sont des postes de conseil en économie numérique plutôt que de développement : conseiller·ère junior en compétences digitales (Bac+5, juin 2024), stage de trois mois (Bac+3, février 2025). Dans la santé, un autre projet a ouvert en novembre 2026 trois postes de conseil en données (Bac+5, à Kara, Sokodé ou Dapaong, début en mars 2027), dont un en analyse statistique avec 3 ans d'expérience. Les avis de vacance de la GIZ au Togo paraissent sur les sites d'emploi togolais ; candidatures par e-mail.",
      en: "German development cooperation in Togo: the ProDigiT project (digital transformation of the Togolese economy, July 2022 to April 2028) supports the Togo Digital Agency (ATD), startups and the digitization of small businesses. Its openings are digital-economy consulting roles rather than development jobs: junior advisor in digital skills (Bac+5, June 2024), three-month internship (Bac+3, February 2025). In health, another project opened three data advisor positions in November 2026 (Bac+5, in Kara, Sokodé or Dapaong, starting in March 2027), including one in statistical analysis requiring 3 years of experience. GIZ Togo's vacancy notices appear on Togolese job sites; applications by email.",
    },
    "stages.s3.h2": { fr: "Ressources locales à ne pas négliger", en: "Local resources not to overlook" },
    "stages.s3.i1.h4": { fr: "Hubs et incubateurs", en: "Hubs and incubators" },
    "stages.s3.i1.p": {
      fr: "Djanta Tech Hub, Nunya-Lab, CUBE et les autres incubateurs togolais accompagnent aussi bien la création de projet que l'accès à un premier stage pratique.",
      en: "Djanta Tech Hub, Nunya-Lab, CUBE and other Togolese incubators support both starting a project and landing a first hands-on internship.",
    },
    "stages.s3.i1.woelab": {
      fr: "WoeLab, à HubCity (Baguida, Lomé), ouvre par exemple des stages par cohortes, de 6 mois renouvelables, pour les étudiants en fin de cycle et les jeunes diplômés : développement web et mobile, communication et création de contenus, graphisme et design, entre autres. Le dernier appel a fermé le 1er décembre 2026 ; la date du prochain n'est pas encore annoncée. Source : <a href=\"https://forms.gle/AhpAS45cqEQGo6BQA\" target=\"_blank\" rel=\"noopener\">appel à stagiaires de WoeLab (formulaire clos)</a>.",
      en: "WoeLab, at HubCity (Baguida, Lomé), for example offers internships in cohorts, lasting 6 months and renewable, for final-year students and recent graduates: web and mobile development, communication and content creation, graphic design, among others. The last call closed on December 1, 2026; the date of the next one has not been announced yet. Source: <a href=\"https://forms.gle/AhpAS45cqEQGo6BQA\" target=\"_blank\" rel=\"noopener\">WoeLab's call for interns (form now closed)</a>.",
    },
    "stages.s3.i1.link": { fr: "Voir les hubs et incubateurs", en: "See the hubs and incubators" },
    "stages.s3.i2.h4": { fr: "Communautés tech", en: "Tech communities" },
    "stages.s3.i2.p": {
      fr: "GDG Lomé, PyCon Togo, CoTIA... la majorité des opportunités locales circulent d'abord dans ces réseaux, avant même d'être publiées quelque part.",
      en: "GDG Lomé, PyCon Togo, CoTIA... most local opportunities circulate first within these networks, before ever being posted anywhere.",
    },
    "stages.s3.i2.link": { fr: "Voir les communautés", en: "See the communities" },

    "stages.guide.h2": { fr: "Comment décrocher un stage ou un emploi tech", en: "How to land a tech internship or job" },
    "stages.guide.s1.title": { fr: "Construis un portfolio concret.", en: "Build a concrete portfolio." },
    "stages.guide.s1.desc": {
      fr: "Un profil GitHub avec quelques projets terminés (même petits) pèse souvent plus qu'un diplôme seul aux yeux d'un recruteur tech. Termine les roadmaps qui t'intéressent et mets le résultat en ligne.",
      en: "A GitHub profile with a few finished projects (even small ones) often carries more weight than a degree alone in the eyes of a tech recruiter. Finish the roadmaps that interest you and put the result online.",
    },
    "stages.guide.s2.title": { fr: "Passe par le réseau avant les offres publiques.", en: "Go through your network before public listings." },
    "stages.guide.s2.desc": {
      fr: "Beaucoup de stages togolais se trouvent via le bouche-à-oreille dans les communautés (GDG Lomé, PyCon Togo, CoTIA...) avant d'être publiés ailleurs. Assiste aux meetups, pose des questions, propose ton aide sur des projets.",
      en: "Many Togolese internships are found through word of mouth in communities (GDG Lomé, PyCon Togo, CoTIA...) before being posted anywhere else. Attend meetups, ask questions, offer to help on projects.",
    },
    "stages.guide.s3.title": { fr: "Postule directement, même sans offre publiée.", en: "Apply directly, even without a posted opening." },
    "stages.guide.s3.desc": {
      fr: "Beaucoup de PME et d'agences togolaises n'ont pas de page carrière : un e-mail ciblé avec un lien vers ton portfolio a plus d'impact qu'une candidature générique sur un grand site.",
      en: "Many Togolese SMEs and agencies have no careers page: a targeted email with a link to your portfolio has more impact than a generic application on a big site.",
    },
    "stages.guide.s4.title": { fr: "Envisage aussi le travail à distance.", en: "Consider remote work too." },
    "stages.guide.s4.desc": {
      fr: "Des plateformes comme Upwork, Contra ou Turing permettent à un développeur togolais de travailler pour des clients internationaux sans quitter Lomé. C'est exigeant (anglais, portfolio solide) mais ça élargit beaucoup le marché.",
      en: "Platforms like Upwork, Contra or Turing let a Togolese developer work for international clients without leaving Lomé. It's demanding (English, a solid portfolio) but it greatly widens the market.",
    },
    "stages.guide.s5.title": { fr: "Prépare un CV court et concret.", en: "Prepare a short, concrete résumé." },
    "stages.guide.s5.desc": {
      fr: "Un recruteur tech togolais regarde d'abord ce que tu as construit, pas une liste de compétences vagues. Mets en avant 2-3 projets précis plutôt qu'une longue liste de technologies.",
      en: "A Togolese tech recruiter looks first at what you've built, not a vague list of skills. Highlight 2-3 specific projects rather than a long list of technologies.",
    },
    "stages.guide.s6.title": { fr: "Méfie-toi des offres qui demandent de l'argent.", en: "Beware of offers that ask for money." },
    "stages.guide.s6.desc": {
      fr: "Une candidature ne se paie pas : ne verse jamais d'argent pour obtenir un stage ou un emploi. Le CERT.tg, le centre national de réponse aux incidents de cybersécurité, a alerté en février 2025 sur de fausses offres d'emploi diffusées sur WhatsApp, Telegram, Facebook et TikTok, et demande de ne faire aucun transfert d'argent. Vérifie toujours l'offre sur le site de l'employeur. <a href=\"https://cert.tg/wp-content/uploads/2025/02/20250211-CERT-TG_Alerte-danarque_Fausses-offres-de-travail-en-ligne-v1.1.pdf\" target=\"_blank\" rel=\"noopener\">Lire l'alerte du CERT.tg (PDF)</a>",
      en: "Applying never costs money: never pay to get an internship or a job. CERT.tg, Togo's national cybersecurity incident response centre, warned in February 2025 about fake job offers spread on WhatsApp, Telegram, Facebook and TikTok, and asks people not to transfer any money. Always check the offer on the employer's own website. <a href=\"https://cert.tg/wp-content/uploads/2025/02/20250211-CERT-TG_Alerte-danarque_Fausses-offres-de-travail-en-ligne-v1.1.pdf\" target=\"_blank\" rel=\"noopener\">Read the CERT.tg alert (in French, PDF)</a>",
    },

    // Ligne visible de chaque fiche repliée de Bourses.
    "bourses.s1.i1.st": { fr: "Concours 2026 passé (4 septembre et 5 octobre)", en: "2026 exam over (September 4 and October 5)" },
    "bourses.s1.i2.st": { fr: "Pas de programme de bourses détaillé", en: "No detailed scholarship program" },
    "bourses.s1.i4.st": { fr: "200 000 FCFA par an pour les étudiantes en informatique", en: "200,000 FCFA a year for women in computer science" },
    "bourses.s1.i5.st": { fr: "Réduction sur concours, aucune date pour 2026-2027", en: "Discount by competition, no date for 2026-2027" },
    "bourses.s1.i6.st": { fr: "Aides de l'État, prix d'excellence, bourses de partenaires", en: "State aid, excellence awards, partner scholarships" },
    "bourses.s1.i7.st": { fr: "20 % sur l'inscription pour les 200 premiers inscrits", en: "20% off registration for the first 200 to enroll" },
    "bourses.s1.i8.st": { fr: "10 % pour les nouveaux bacheliers, jusqu'à 50 % pour les premiers inscrits", en: "10% for new high-school graduates, up to 50% for the first to enroll" },
    "bourses.s1.i9.st": { fr: "Jusqu'à 75 % de réduction, prochaine édition pas encore annoncée", en: "Up to 75% off, next edition not announced yet" },
    "bourses.s2.i1.st": { fr: "Pour les inscrits à l'université publique, « assez-bien » ou plus", en: "For public university students with a \"good\" average or above" },
    "bourses.s2.i2.st": { fr: "Maroc, UEMOA, Brésil : appels publiés au fil de l'année", en: "Morocco, WAEMU, Brazil: calls published throughout the year" },
    "bourses.s2.i3.st": { fr: "Université publique : aide annuelle aux non-boursiers dans le besoin", en: "Yearly aid for public university students in need" },
    "bourses.s3.i1.st": { fr: "Pour tes parents salariés : 2 000 000 FCFA au plus, sur 10 mois", en: "For your salaried parents: 2,000,000 FCFA at most, over 10 months" },
    "bourses.s3.i2.st": { fr: "Compte et carte pour gérer ton budget, pas un prêt", en: "Account and card to manage your budget, not a loan" },
    "bourses.s4.i1.st": { fr: "Appels publiés au fil de l'année, conditions variables", en: "Calls published throughout the year, conditions vary" },
    "bourses.s4.i2.st": { fr: "Cours en ligne pour les femmes, édition 2026 de juillet à novembre", en: "Online courses for women, 2026 edition from July to November" },
    "bourses.s4.i3.st": { fr: "Licence, master ou doctorat, appel 2026 fermé le 30 août", en: "Bachelor's, Master's or PhD, 2026 call closed on August 30" },
    "bourses.s4.i4.st": { fr: "Appel 2026-2027 pour doctorants, clos le 24 mai 2026", en: "2026-2027 call for PhD students, closed on May 24, 2026" },
    "bourses.s5.i1.st": { fr: "Événements gratuits, mais formations longues payantes", en: "Free events, but long courses are paid" },
    "bourses.s5.i2.st": { fr: "Programme gratuit du ministère pour les étudiants", en: "Free ministry program for students" },
    "bourses.s5.i3.st": { fr: "Formations gratuites : web, mobile, marketing, IA, data", en: "Free training: web, mobile, marketing, AI, data" },
    "bourses.s5.i42.st": { fr: "École de code gratuite, sans condition de diplôme", en: "Free coding school, no diploma required" },
    "bourses.s5.i4.st": { fr: "Documentation et cours en ligne pour apprendre sans frais", en: "Documentation and online courses to learn at no cost" },
    "bourses.s1.h2": { fr: "Bourses proposées directement par les écoles", en: "Scholarships offered directly by schools" },
    "bourses.s1.desc": {
      fr: 'La majorité des écoles privées togolaises proposent leurs propres réductions ou concours de bourses :\n      souvent la piste la plus accessible, mais la moins visible. Détails complets (filières, frais, contact) sur la page\n      <a href="ecoles.html">Écoles &amp; universités</a>.',
      en: 'Most Togolese private schools offer their own discounts or scholarship competitions: often the most accessible option, but the least visible. Full details (programs, fees, contact) on the <a href="ecoles.html">Schools &amp; universities</a> page.',
    },
    "bourses.s1.i1.p": { fr: "Concours d'entrée « doté de bourse » 2026, ouvert à tous les bacheliers (5 000 FCFA d'inscription), en deux sessions, toutes deux passées : le 4 septembre dans 5 centres (Lomé, Kara, Atakpamé, Sokodé, Dapaong) et le 5 octobre à Lomé. Il donnait accès à une bourse pour étudier dans l'une des 10 filières de l'école ; le montant n'était pas précisé. Pour une prochaine édition, demande à l'école (ipnetuniversity.com, page « Concours de bourse 2026 », consultée le 6 novembre 2026).", en: "2026 entrance exam “with scholarships”, open to all high-school graduates (5,000 FCFA registration fee), in two sessions, both now over: September 4 in 5 centers (Lomé, Kara, Atakpamé, Sokodé, Dapaong) and October 5 in Lomé. It gave access to a scholarship to study in one of the school's 10 programs; the amount was not specified. For a future edition, ask the school (ipnetuniversity.com, “Concours de bourse 2026” page, accessed November 6, 2026)." },
    "bourses.s1.i2.p": { fr: "Pas de programme de bourses détaillé sur le site officiel actuel : l'école met en avant la mobilité vers ses universités partenaires en France (dont Le Havre Normandie, l'UPEC et Sorbonne Paris Nord), au Canada (University of Alberta) et en Belgique (HELdB), avec une bourse dans certains cas d'après le témoignage d'un ancien étudiant (esig.tg, consulté le 6 novembre 2026). L'ancienne page FAQ, qui citait les bourses FONAP et au mérite, n'est plus en ligne.", en: "No detailed scholarship program on the current official website: the school highlights mobility to its partner universities in France (including Le Havre Normandie, UPEC and Sorbonne Paris Nord), Canada (University of Alberta) and Belgium (HELdB), with a scholarship in some cases according to a former student's testimonial (esig.tg, accessed November 6, 2026). The former FAQ page, which mentioned FONAP and merit scholarships, is no longer online." },
    "bourses.s1.i4.p": { fr: "Bourse « Étoile Scientifique » de 200 000 FCFA/an réservée aux étudiantes inscrites en informatique, et réduction de 50 000 FCFA/an pour les étudiants d'un même parent. En 2026-2027, la bourse n'est pas cumulable avec la remise du jubilé des 20 ans (ucao-uut.tg/admissions, consulté le 6 novembre 2026).", en: "“Scientific Star” (Étoile Scientifique) scholarship of 200,000 FCFA/year reserved for female students enrolled in computer science, and a 50,000 FCFA/year discount for siblings (students with the same parent). In 2026-2027, the scholarship cannot be combined with the 20th-anniversary discount (ucao-uut.tg/admissions, accessed November 6, 2026)." },
    "bourses.s1.i5.p": { fr: "Concours de bourses donnant droit à une réduction sur les frais de scolarité (montant non précisé). Dernière édition : 18 septembre 2025 ; aucune date annoncée pour 2026-2027 (ecoledescadres.com, consulté le 6 novembre 2026).", en: "Scholarship competition giving a discount on tuition fees (amount not specified). Last edition: September 18, 2025; no date announced for 2026-2027 (ecoledescadres.com, accessed November 6, 2026)." },
    "bourses.s1.i6.p": { fr: "Bourses d'études de l'État et allocations de secours (gérées par la Direction des Bourses et Stages), prix d'excellence du Président, bourses de partenaires privés, soutiens réservés aux filles en sciences (STEM) et bourses de mobilité internationale (Erasmus+, coopérations bilatérales) vers des universités partenaires (univkara.tg, page « Bourses et aides financières », consultée le 6 novembre 2026).", en: "State study grants and emergency allowances (managed by the Scholarships and Internships Directorate), President's excellence awards, private partner scholarships, support reserved for women in science (STEM) and international mobility scholarships (Erasmus+, bilateral cooperation) to partner universities (univkara.tg, \"Scholarships and financial aid\" page, accessed November 6, 2026)." },
    "bourses.s1.i7.p": { fr: "Pour 2026-2027, seule réduction détaillée par l'école : 20 % sur les frais d'inscription (50 000 FCFA) pour les 200 premiers inscrits (échéancier officiel du 8 juin 2026, esatogo.com). Les bannières du site qui annoncent des « bourses d'études » pour les premiers inscrits ne sont ni datées ni détaillées.", en: "For 2026-2027, the only discount the school details: 20% off the registration fee (50,000 FCFA) for the first 200 students to enroll (official payment schedule of June 8, 2026, esatogo.com). The site's banners advertising “study scholarships” for early enrollees are neither dated nor detailed." },
    "bourses.s1.i8.p": { fr: "Réductions 2026-2027 sur les frais de scolarité, non cumulables : demi-bourse (50 %) pour les 10 premiers inscrits, quart de bourse (25 %) pour les 10 suivants, 15 % pour toute inscription avant le 31 octobre 2026 (date passée) et 10 % pour les nouveaux bacheliers (hest-edu.net, page « Bourses », consultée le 8 novembre 2026).", en: "2026-2027 tuition discounts, not cumulative: half scholarship (50%) for the first 10 students to enroll, quarter scholarship (25%) for the next 10, 15% for any enrollment before October 31, 2026 (deadline passed), and 10% for new high-school graduates (hest-edu.net, \"Scholarships\" page, accessed November 8, 2026)." },
    "bourses.s1.i9.p": { fr: "Concours de bourses à l'entrée en Licence 1 et en Master : jusqu'à 75 % de réduction sur les frais de scolarité, épreuves de français, d'anglais et de culture générale (flyer officiel 2026). L'édition 2026 s'est tenue le samedi 3 octobre (esgis.org) ; la prochaine n'est pas encore annoncée.", en: "Scholarship competition for entry into Licence 1 and the Master's: up to 75% off tuition fees, with tests in French, English and general knowledge (official 2026 flyer). The 2026 edition took place on Saturday, October 3 (esgis.org); the next one has not been announced yet." },
    "bourses.s2.h2": { fr: "Bourse d'État togolaise", en: "Togolese State scholarship" },
    "bourses.s2.i1.h4": { fr: "Bourse nationale", en: "National scholarship" },
    "bourses.s2.i1.p": {
      fr: 'Réservée aux étudiants de nationalité togolaise <strong>déjà inscrits dans une université publique togolaise</strong>\n           (Université de Lomé, Université de Kara), avec une moyenne « assez-bien » ou plus. La procédure n\'est pas\n           numérisée : le dossier se dépose physiquement, selon un calendrier fixé chaque année.',
      en: 'Reserved for Togolese nationals <strong>already enrolled in a Togolese public university</strong> (University of Lomé, University of Kara), with a "good" grade average or above. The process is not digitized: applications are filed in person, on a schedule set each year.',
    },
    "bourses.s2.i2.h4": { fr: "Bourses de coopération (étudier à l'étranger)", en: "Cooperation scholarships (studying abroad)" },
    "bourses.s2.i2.p": {
      fr: "Bourses d'États et d'organismes partenaires, relayées par la DBS : AMCI (Maroc), bourse d'excellence de l'UEMOA, bourses vers le Brésil et d'autres pays partenaires. Chaque programme a ses propres critères et dates, publiés au fil de l'année : l'appel pour l'AMCI 2026-2027, par exemple, publié le 20 mai 2026, a fermé dès le 29 mai 2026 (dossiers déposés en personne à la DBS), et la liste des boursiers retenus est parue le 27 août 2026.",
      en: "Scholarships from partner states and bodies, relayed by the DBS: AMCI (Morocco), the WAEMU excellence scholarship, scholarships to Brazil and other partner countries. Each program has its own criteria and dates, published throughout the year: the AMCI 2026-2027 call, for instance, published on May 20, 2026, closed as early as May 29, 2026 (applications filed in person at the DBS), and the list of selected scholars came out on August 27, 2026.",
    },
    "bourses.s2.i3.h4": { fr: "Allocations de secours", en: "Emergency grants" },
    "bourses.s2.i3.p": {
      fr: "Aide financière annuelle de l'État pour les étudiants togolais non boursiers reconnus nécessiteux, inscrits dans une université publique togolaise : demande à adresser également à la DBS.",
      en: "Annual State financial aid for Togolese students without a scholarship who are recognized as being in need, enrolled in a Togolese public university: also requested through the DBS.",
    },
    "bourses.s3.h2": { fr: "Financement bancaire", en: "Bank financing" },
    "bourses.s3.i1.p": { fr: "Crédit à très court terme (10 mois) pour financer les dépenses de rentrée, destiné aux salariés : jusqu'à un mois de salaire net, dans la limite de 2 000 000 FCFA, au taux de 8,5 % hors taxe (TAF), mis en place en 72 heures, avec domiciliation du salaire. Une piste pour tes parents plutôt que pour toi.", en: "Very short-term loan (10 months) to cover back-to-school expenses, for salaried employees: up to one month's net salary, capped at 2,000,000 FCFA, at 8.5% excluding tax (TAF), set up within 72 hours, with salary domiciliation. An option for your parents rather than for you." },
    "bourses.s3.i2.p": { fr: "Offre bancaire pour élèves et étudiants inscrits dans une école publique ou privée (compte épargne rémunéré, carte Visa Classic, SMS Banking Oramobile, e-relevé et My KEAZ) : pas un prêt en soi, mais une base pour gérer ton budget d'études.", en: "Banking package for pupils and students enrolled in a public or private school (interest-bearing savings account, Visa Classic card, Oramobile SMS Banking, e-statement and My KEAZ): not a loan as such, but a base for managing your study budget." },

    "bourses.s4.h2": { fr: "Bourses internationales et régionales accessibles aux Togolais", en: "International and regional scholarships accessible to Togolese students" },
    "bourses.s4.desc": { fr: "Utiles surtout après une Licence, pour un Master ou une spécialisation : à garder en tête pour plus tard dans ton parcours.", en: "Mostly useful after a Bachelor's degree, for a Master's or a specialization: worth keeping in mind for later in your journey." },
    "bourses.s4.i1.p": { fr: "L'Agence universitaire de la Francophonie publie au fil de l'année des appels à candidatures, dont des bourses de mobilité et de recherche ; l'Université de Kara la cite parmi les bourses de ses partenaires. Les conditions changent à chaque appel : vérifie sur la page des appels de l'AUF que ton pays et ton établissement sont éligibles.", en: "The Francophone University Association (AUF) publishes calls for applications throughout the year, including mobility and research scholarships; the University of Kara lists it among its partners' scholarships. Conditions change with each call: check on the AUF calls page that your country and institution are eligible." },
    "bourses.s4.i2.p": {
      fr: "Programme de la Fondation Femmes pour l'Afrique (Fundación Mujeres por África) pour les étudiantes et diplômées de tout le continent africain : des cours en ligne donnés par des universités et instituts des Canaries (Espagne), suivis sans quitter son pays. L'édition 2026 offrait plus de 450 bourses (une formation spécialisée et un cours d'espagnol par candidate), pour des cours de juillet à novembre 2026. Relayé notamment par <a href=\"ecosysteme.html#communautes\">Togolaises In Science</a>.",
      en: "Program of the Women for Africa Foundation (Fundación Mujeres por África) for female students and graduates from across the African continent: online courses taught by universities and institutes in the Canary Islands (Spain), taken without leaving your country. The 2026 edition offered over 450 scholarships (one specialized course and one Spanish course per applicant), for courses from July to November 2026. Promoted notably by <a href=\"ecosysteme.html#communautes\">Togolese Women in Science (TIS)</a>.",
    },
    "bourses.s4.i3.p": { fr: "Bourses d'excellence de l'UEMOA pour des étudiants méritants de chaque État membre, dont le Togo : licence, master ou doctorat dans un établissement implanté dans l'Union (formations en ligne exclues), non cumulables avec une autre bourse. Candidature en ligne ; l'appel 2026 a fermé le 30 août 2026.", en: "WAEMU excellence scholarships for deserving students from each member state, including Togo: Bachelor's, Master's or PhD at an institution based in the Union (online programs excluded), not combinable with another scholarship. Online application; the 2026 call closed on August 30, 2026." },
    "bourses.s4.i4.p": { fr: "Bourses du gouvernement français, gérées par l'ambassade de France au Togo. L'appel 2026-2027 visait les doctorants, pas les bacheliers : nationalité togolaise, 35 ans au plus, Master 2 ou équivalent avec au moins 15/20 de moyenne, préadmission dans un établissement français, séjours en France de 12 mois au plus en alternance avec le Togo (thèses en cotutelle prioritaires ; numérique et IA parmi les filières prioritaires). Candidatures closes le 24 mai 2026.", en: "French government scholarships, managed by the French embassy in Togo. The 2026-2027 call targeted doctoral students, not high-school graduates: Togolese nationality, aged 35 or under, a Master 2 or equivalent with an average of at least 15/20, pre-admission to a French institution, stays in France of 12 months at most alternating with Togo (joint-supervision PhDs prioritized; digital and AI among the priority fields). Applications closed on May 24, 2026." },

    "bourses.s5.h2": { fr: "Se former sans payer de frais de scolarité", en: "Training without paying tuition fees" },
    "bourses.s5.desc": { fr: "Une alternative ou un complément à un cursus classique, surtout pour démarrer ou tester un domaine avant de s'engager financièrement.", en: "An alternative or complement to a traditional program, especially for getting started or testing out a field before committing financially." },
    "bourses.s5.i1.p": { fr: "Académie numérique installée à Adidogomé (Lomé). Ses formations longues sont payantes (design graphique : 150 000 FCFA pour 6 mois, session ouverte depuis le 12 octobre 2026), mais elle organise régulièrement des événements gratuits, en ligne ou à Lomé : webinaires, conférences, master classes.", en: "Digital academy based in Adidogomé (Lomé). Its long courses are paid (graphic design: 150,000 FCFA for 6 months, session running since October 12, 2026), but it regularly holds free events, online or in Lomé: webinars, conferences, master classes." },
    "bourses.s5.i2.p": {
      fr: "Programme gratuit du Ministère de la Transformation Numérique, destiné aux étudiants des universités et écoles togolaises : plateforme d'apprentissage avec IA, assistant pédagogique disponible 24h/24, contenus en français et en anglais, accompagnement par des tuteurs universitaires, format hybride en ligne et présentiel.",
      en: "Free program from the Ministry of Digital Transformation, for students of Togolese universities and schools: AI-powered learning platform, teaching assistant available 24/7, content in French and English, support from university tutors, hybrid online and in-person format.",
    },
    "bourses.s5.i3.p": {
      fr: 'Formations gratuites aux métiers du numérique (développement web/mobile, marketing digital, IA, data, et depuis juillet 2026 la fabrication numérique/FabLab) portées par l\'Organisation Internationale de la Francophonie : plus de 600 jeunes togolais formés depuis 2024. Détails dans l\'<a href="ecosysteme.html#hubs">écosystème togolais</a>.',
      en: 'Free training in digital careers (web/mobile development, digital marketing, AI, data, and since July 2026 digital fabrication/FabLab) run by the International Organisation of La Francophonie (OIF): over 600 young Togolese trained since 2024. Details in the <a href="ecosysteme.html#hubs">Togolese ecosystem</a>.',
    },
    "bourses.s5.i4.h4": { fr: "Ressources en ligne gratuites", en: "Free online resources" },
    "bourses.s5.i42.p": {
      fr: "École de code gratuite et sans condition de diplôme, où l'on entre par une sélection intensive de quatre semaines (la « Piscine ») : sa présentation est sur la page Écosystème.",
      en: "Free coding school with no diploma requirement, entered through an intensive four-week selection (the \"Piscine\"): its profile is on the Ecosystem page.",
    },
    "bourses.s5.i42.link": { fr: "Voir sa fiche (Écosystème)", en: "See its profile (Ecosystem)" },
    "bourses.s5.i4.p": { fr: "Les roadmaps WIYAO s'appuient largement sur des ressources gratuites (documentation officielle, cours en ligne) : de quoi apprendre l'essentiel d'un métier sans frais avant de choisir une école.", en: "WIYAO's roadmaps rely heavily on free resources (official documentation, online courses): enough to learn the essentials of a role at no cost before choosing a school." },
    "bourses.s5.i4.link": { fr: "Voir les roadmaps", en: "See the roadmaps" },

    "eco.main.h2": { fr: "Communautés et événements", en: "Communities and events" },
    "eco.main.intro": {
      fr: "Pas de programme de mentorat centralisé sur WIYAO : ces communautés en sont le meilleur substitut réel, la plupart accueillent les débutants et permettent de rencontrer des professionnels en personne. Deux proposent un mentorat structuré : MSA Togo (parcours en trois paliers) et le Kara Digital Summit.",
      en: "No centralized mentorship program on WIYAO: these communities are the closest real substitute, most welcome beginners and let you meet professionals in person. Two offer structured mentorship: MSA Togo (three-milestone path) and the Kara Digital Summit.",
    },
    "eco.sub1": { fr: "Communautés actives (à rejoindre toute l'année)", en: "Active communities (join anytime)" },
    "eco.c1.p": { fr: "Google Developer Group : meetups réguliers sur le web, le mobile et le cloud.", en: "Google Developer Group: regular meetups on web, mobile and cloud." },
    "eco.c2.p": { fr: "Communauté togolaise de développeurs Python, partenaire de la Python Software Foundation et de la Django Software Foundation. Ateliers et rencontres mensuelles, organise le PyDay Togo.", en: "Togolese community of Python developers, a partner of the Python Software Foundation and the Django Software Foundation. Monthly workshops and meetups, organizes PyDay Togo." },
    "eco.c3.h4": { fr: "CoTIA : Communauté Togolaise d'Intelligence Artificielle", en: "CoTIA: Togolese Artificial Intelligence Community" },
    "eco.c3.p": { fr: "Communauté dédiée à la démocratisation de l'IA au Togo. Organise IndabaX Togo depuis 2021, en partenariat avec le réseau panafricain Deep Learning Indaba. Elle est aussi l'organisme accrédité pour le Togo auprès de l'IOAI, l'<a href=\"https://ioai-official.org/\" target=\"_blank\" rel=\"noopener\">olympiade internationale d'intelligence artificielle</a> pour les élèves. L'édition 2027 a lieu à Singapour, du 4 au 10 juillet ; il faut avoir 20 ans au plus au 1er juillet et être élève du primaire ou du secondaire. Les dates de sélection au Togo ne sont pas publiées : si ça t'intéresse, contacte CoTIA.", en: "Community dedicated to democratizing AI in Togo. Has organized IndabaX Togo since 2021, in partnership with the pan-African Deep Learning Indaba network. It is also the accredited organization for Togo at IOAI, the <a href=\"https://ioai-official.org/\" target=\"_blank\" rel=\"noopener\">International Olympiad in Artificial Intelligence</a> for school students. The 2027 edition takes place in Singapore, July 4 to 10; you must be 20 or younger on July 1 and enrolled in primary or secondary school. Selection dates for Togo have not been published: if you are interested, contact CoTIA." },
    "eco.c4.p": { fr: "Réseau de clubs tech étudiants présent dans 14 établissements du Togo : Université de Lomé, Université de Kara, IAI-Togo, ESGIS, IPNET, DEFITECH, ESIG, Lomé Business School, UCAO-UUT, LUCAS, IFNTI (Sokodé), ESA, ESCEN et HETM des Lacs (Aného), et dans une dizaine d'autres ailleurs en Afrique (Bénin, Niger, Guinée…). Ateliers, conférences, sessions pratiques et hackathons, avec des équipes renouvelées chaque année universitaire. Si ton école figure dans la liste, rejoins son club.", en: "Network of student tech clubs in 14 institutions in Togo: University of Lomé, University of Kara, IAI-Togo, ESGIS, IPNET, DEFITECH, ESIG, Lomé Business School, UCAO-UUT, LUCAS, IFNTI (Sokodé), ESA, ESCEN and HETM des Lacs (Aného), plus a dozen more elsewhere in Africa (Benin, Niger, Guinea…). Workshops, talks, hands-on sessions and hackathons, with teams renewed every academic year. If your school is on the list, join its club." },
    "eco.c6.h4": { fr: "TDEV : Communauté des Développeurs Togolais", en: "TDEV: Togolese Developers Community" },
    "eco.c6.p": { fr: "Communauté de développeurs togolais depuis 2018, pour les 16-35 ans passionnés de numérique : talks, bourses, sessions de code et événement annuel Code Moment.", en: "Togolese developer community since 2018, for 16-35 year-olds passionate about digital tech: talks, scholarships, coding sessions and the annual Code Moment event." },
    "eco.c7.p": { fr: "Réseau/club d'affaires pour les femmes togolaises en STEM, lancé en mars 2025, 1ᵉʳ chapitre du réseau panafricain Africaines In Tech. Objectif : former 1000 femmes au numérique d'ici 2030.", en: "Network/business club for Togolese women in STEM, launched in March 2025, 1st chapter of the pan-African Africaines In Tech network. Goal: train 1,000 women in digital skills by 2030." },
    "eco.c8.p": { fr: "Communauté togolaise autour de l'éditeur de code assisté par IA Cursor : meetups et ateliers à Lomé sur les agents IA de développement, de mars à août 2026, dont un hackathon à Lomé Business School le 6 juin 2026.", en: "Togolese community around the AI-assisted code editor Cursor: meetups and workshops in Lomé on AI development agents, from March to August 2026, including a hackathon at Lomé Business School on June 6, 2026." },
    "eco.c9.p": { fr: "Communauté d'apprentissage pour débutants complets en programmation, active depuis décembre 2025 : sessions live hebdomadaires (vCODE, chaque vendredi), projets pratiques en binômes, entraide active : Python, JavaScript, C, Java. Plus de 300 membres actifs, rayonnant sur l'Afrique francophone (Togo, Bénin, Côte d'Ivoire, Sénégal).", en: "Learning community for complete programming beginners, active since December 2025: weekly live sessions (vCODE, every Friday), pair-programming practical projects, active peer support: Python, JavaScript, C, Java. Over 300 active members, reaching across French-speaking Africa (Togo, Benin, Côte d'Ivoire, Senegal)." },
    "eco.c11.p": { fr: "Communauté basée à Lomé, dédiée à l'émancipation des jeunes filles dans la tech : découverte des métiers technologiques, leadership et gestion de projet. Référencée au registre officiel de l'écosystème numérique togolais.", en: "Lomé-based community dedicated to empowering young girls in tech: discovering tech careers, leadership and project management. Listed in the official registry of the Togolese digital ecosystem." },
    "eco.c12.p": { fr: "Communauté togolaise autour du Bitcoin, basée à Lomé et référencée au registre officiel de l'écosystème numérique togolais.", en: "Togolese community around Bitcoin, based in Lomé and listed in the official registry of the Togolese digital ecosystem." },
    "eco.c13.h4": { fr: "Chapitre Togolais d'Internet Society (ISOC Togo)", en: "Togolese Chapter of Internet Society (ISOC Togo)" },
    "eco.c13.p": { fr: "Chapitre national actif depuis 2008 (600+ membres), organise le Forum togolais sur la gouvernance de l'Internet et déploie des réseaux communautaires locaux pour l'accès à Internet.", en: "National chapter active since 2008 (600+ members), organizes the Togolese Forum on Internet Governance and deploys local community networks for Internet access." },
    "eco.c14.h4": { fr: "ACAN : Académie Numérique", en: "ACAN: Digital Academy" },
    "eco.c14.p": { fr: "Centre de formation aux métiers du numérique à Adidogomé (Lomé), en trois filières : audiovisuel et image animée, design et création graphique, informatique. Plus de 500 étudiants formés, selon l'académie.", en: "Digital-skills training center in Adidogomé (Lomé), with three tracks: audiovisual and motion graphics, graphic design, computing. Over 500 students trained, according to the academy." },
    "eco.c16.p": { fr: "Chapitre togolais du programme mondial Microsoft Student Ambassadors (anciennement Microsoft Learn Student Ambassadors) : sessions en ligne et événements sur les technologies Microsoft (Azure, IA, GitHub, Copilot, Fabric), avec un parcours en trois paliers (Student Ambassador, Associate, Senior) et du mentorat.", en: "Togolese chapter of Microsoft's global Microsoft Student Ambassadors program (formerly Microsoft Learn Student Ambassadors): online sessions and events on Microsoft technologies (Azure, AI, GitHub, Copilot, Fabric), with a three-milestone path (Student Ambassador, Associate, Senior) and mentoring." },
    "eco.c22.p": { fr: "Communauté de développeurs, créateurs et innovateurs tech basée à Kara. Son site annonce des ateliers (React, DevOps, design UI/UX) et un hackathon à l'Université de Kara en mars et avril 2026.", en: "Community of developers, creators and tech innovators based in Kara. Its website lists workshops (React, DevOps, UI/UX design) and a hackathon at the University of Kara in March and April 2026." },
    "eco.c24.p": { fr: "Communauté togolaise des utilisateurs de LinkedIn : rencontres de réseautage autour des opportunités professionnelles, avec des éditions communes menées aux côtés des chapitres sœurs du Bénin et de la Côte d'Ivoire.", en: "Togolese community of LinkedIn users: networking meetups around professional opportunities, with joint editions held alongside sister chapters in Benin and Côte d'Ivoire." },
    "eco.c25.p": { fr: "Programme mondial de Google pour les femmes dans la tech, porté à Lomé par GDG Lomé : un événement pour la Journée internationale des droits des femmes (IWD) chaque année de 2023 à 2025, le dernier le 26 avril 2025.", en: "Google's global program for women in tech, run in Lomé by GDG Lomé: an International Women's Day (IWD) event every year from 2023 to 2025, the latest on April 26, 2025." },
    "eco.c26.p": { fr: "École de programmation en ligne et gratuite, fondée en Guinée, qui développe une communauté active au Togo via un programme d'ambassadeurs (candidatures pour la cohorte 2027 closes le 30 septembre 2026) : apprentissage du développement web entre pairs, application mobile de révision.", en: "Free online programming school founded in Guinea, now building an active community in Togo through an ambassador program (applications for the 2027 cohort closed on September 30, 2026): peer-based web development learning, with a mobile revision app." },
    "eco.c28.p": { fr: "ONG togolaise de formation aux compétences STEM et à l'entrepreneuriat numérique, active dans 9 pays d'Afrique dont le Togo.", en: "Togolese NGO providing STEM skills and digital entrepreneurship training, active in 9 African countries including Togo." },

    "eco.sub2": { fr: "Événements annuels ou ponctuels", en: "Annual or one-off events" },
    "eco.e1.p": { fr: 'Conférence annuelle organisée par GDG Lomé, la communauté locale des Google Developer Groups. Prochaine édition sur la page <a href="actualites.html">Actualités</a>.', en: 'Annual conference organized by GDG Lomé, the local Google Developer Groups community. Next edition on the <a href="actualites.html">News</a> page.' },
    "eco.e2.p": { fr: "Conférence nationale de la communauté Python togolaise. Édition 2026 tenue à Lomé du 28 au 30 août (trois jours) ; le rapport de l'édition est en ligne.", en: "National conference of the Togolese Python community. The 2026 edition took place in Lomé on August 28-30 (three days); the edition report is online." },
    "eco.e3.p": { fr: "1ʳᵉ édition tenue début août 2026 à Kara : rapprocher la formation numérique des jeunes en dehors de Lomé, avec un programme de mentorat personnalisé. Extension prévue vers Dapaong, Sokodé, Atakpamé et Notsè.", en: "1st edition held in early August 2026 in Kara: bringing digital training closer to young people outside Lomé, with a personalized mentoring program. Expansion planned to Dapaong, Sokodé, Atakpamé and Notsè." },
    "eco.e4.p": { fr: "Événement technologique annuel qui change de ville à chaque édition (Kara 2023, Lomé 2024, Aného 2025) : la 4ᵉ édition s'est tenue à Kpalimé du 21 au 23 août 2026. Il forme, informe et récompense les jeunes talents numériques togolais : panels, ateliers pratiques, pitchs de projets, Prix TCR et vitrine de startups.", en: "Annual tech event that moves to a new city for each edition (Kara 2023, Lomé 2024, Aného 2025): the 4th edition took place in Kpalimé on August 21-23, 2026. It trains, informs and rewards young Togolese digital talent: panels, hands-on workshops, project pitches, the TCR Prize and a startup showcase." },
    "eco.e5.h4": { fr: "GRIT : Grande Rencontre de l'Innovation Technologique", en: "GRIT: Grand Meeting for Technological Innovation" },
    "eco.e5.p": { fr: "1ʳᵉ édition du 26 au 30 octobre 2025 à Lomé, sous l'égide du ministère chargé de la transformation numérique et avec l'appui de la GIZ Togo (projet ProDigiT) : bootcamp et rencontres avec des investisseurs pour des startups sélectionnées, visites de l'écosystème, et un sommet ouvert à tous les 29 et 30 octobre (panels, keynotes, pitchs). Aucune 2ᵉ édition annoncée à ce jour.", en: "1st edition on October 26-30, 2025 in Lomé, under the ministry in charge of digital transformation and with support from GIZ Togo (ProDigiT project): a bootcamp and investor meetings for selected startups, ecosystem visits, and a summit open to all on October 29-30 (panels, keynotes, pitches). No 2nd edition announced so far." },
    "eco.e6.p": { fr: "Rencontre des communautés tech togolaises organisée par l'Institut français du Togo, ouverte au public : tables rondes, conférences et expositions des communautés. Dernière édition le 19 juillet 2025 ; aucune édition 2026 annoncée.", en: "Gathering of Togolese tech communities organized by the French Institute of Togo, open to the public: round tables, talks and community exhibitions. Latest edition on July 19, 2025; no 2026 edition announced." },
    "eco.e7.p": { fr: "Conférence numérique de Lomé (2ᵉ édition tenue les 12-13 août 2026 à l'Hôtel 2 Février) : entrepreneuriat numérique, IA, cybersécurité, développement des compétences, numérique responsable et inclusion des femmes dans la tech, avec hackathon et espace d'exposition.", en: "Lomé digital conference (2nd edition held August 12-13, 2026 at the February 2 Hotel, Hôtel 2 Février): digital entrepreneurship, AI, cybersecurity, skills development, responsible digital practices and women's inclusion in tech, with a hackathon and exhibition space." },
    "eco.e8.p": { fr: "Grand salon technologique récurrent (5ᵉ édition en juillet 2026 à l'UniPod) : panels IA, cybersécurité, cloud et blockchain, exposition de solutions numériques et rencontres B2B.", en: "Major recurring tech expo (5th edition in July 2026 at UniPod): AI, cybersecurity, cloud and blockchain panels, digital solutions exhibition and B2B meetings." },
    "eco.e9.h4": { fr: "CTF National : Capture The Flag", en: "National CTF: Capture The Flag" },
    "eco.e9.p": { fr: "Compétition nationale annuelle de cybersécurité organisée par l'ANCy et Cyber Defense Africa : une présélection en ligne, puis dix équipes en finale pendant 24 heures (cryptographie, exploitation de vulnérabilités, rétro-ingénierie, forensique numérique). La finale de la 4ᵉ édition s'est tenue à Lomé les 19 et 20 novembre 2026, pendant le Togo Cyber Arena : l'équipe Z3n_ l'a remportée (1 000 000 FCFA), devant nPIME, venue de Kara, et Unkn0wn. L'édition 2026 était réservée aux candidats de nationalité togolaise résidant au Togo (pièce d'identité et extrait de casier judiciaire de moins de 3 mois).", en: "Annual national cybersecurity competition organized by ANCy and Cyber Defense Africa: an online pre-selection, then ten teams in a 24-hour final (cryptography, vulnerability exploitation, reverse engineering, digital forensics). The final of the 4th edition was held in Lomé on November 19 and 20, 2026, during the Togo Cyber Arena: team Z3n_ won it (1,000,000 FCFA), ahead of nPIME, from Kara, and Unkn0wn. The 2026 edition was open to Togolese nationals living in Togo (valid ID and a criminal record extract less than 3 months old)." },
    "eco.e12.h4": { fr: "Hackathons Nationaux d'Innovation CIF", en: "CIF National Innovation Hackathons" },
    "eco.e12.p": { fr: "Hackathon organisé en septembre 2026 par la Confédération des Institutions Financières d'Afrique de l'Ouest (CIF) dans 5 pays dont le Togo : concevoir des outils numériques pour les coopératives financières de la zone UEMOA. Au Togo, l'équipe UMBAJI TEAM l'a emporté (1 500 000 FCFA) avec Yodi Score, un outil de notation des demandes de microcrédit qui fonctionne même sans smartphone, et s'est qualifiée pour la finale régionale de Ouagadougou (grand prix : 4 000 000 FCFA ; résultat pas encore publié au moment de la rédaction).", en: "Hackathon organized in September 2026 by the West African Confederation of Financial Institutions (CIF) across 5 countries including Togo: designing digital tools for UEMOA-zone financial cooperatives. In Togo, UMBAJI TEAM won (1,500,000 FCFA) with Yodi Score, a microcredit application scoring tool that works even without a smartphone, and qualified for the regional final in Ouagadougou (grand prize: 4,000,000 FCFA; result not yet published at the time of writing)." },

    "eco.femmes.h2": { fr: "Femmes dans la tech togolaise", en: "Women in Togolese tech" },
    "eco.femmes.intro": { fr: "Programmes, bourses et communautés dédiés aux femmes et jeunes filles dans le numérique togolais : le détail complet de chacun se trouve sur sa page d'origine, liée ci-dessous.", en: "Programs, scholarships and communities dedicated to women and girls in Togolese tech: the full detail for each lives on its own page, linked below." },
    "eco.f1.p": { fr: "Programme national de l'Agence Togo Digital pour l'autonomisation numérique des femmes, lancé le 14 juin 2024 : formation à l'entrepreneuriat (Nana Tech Entrepreneures), immersion technique intensive (Nana Tech Immersion), incubation de projets numériques (Nana Tech Lab) et tournées de sensibilisation dans plusieurs villes du pays.", en: "National program by the Togo Digital Agency for women's digital empowerment, launched June 14, 2024: entrepreneurship training (Nana Tech Entrepreneures), intensive technical immersion (Nana Tech Immersion), digital project incubation (Nana Tech Lab) and outreach tours in several cities across the country." },
    "eco.f2.p": { fr: 'Réseau togolais de femmes en STEM, 1ᵉʳ chapitre du réseau panafricain Africaines In Tech : objectif 1000 femmes formées au numérique d\'ici 2030. Fiche complète dans <a href="#communautes">Communautés &amp; événements</a>.', en: 'Togolese network of women in STEM, 1st chapter of the pan-African Africaines In Tech network: goal of training 1,000 women in digital skills by 2030. Full profile in <a href="#communautes">Communities &amp; events</a>.' },
    "eco.f3.p": { fr: 'Antenne togolaise du programme mondial Google pour les femmes en tech, adossée à GDG Lomé : ateliers sur l\'équité de genre et événements comme le WTM IWD. Fiche complète dans <a href="#communautes">Communautés &amp; événements</a>.', en: 'Togolese chapter of Google\'s global program for women in tech, run alongside GDG Lomé: workshops on gender equity and events like WTM IWD. Full profile in <a href="#communautes">Communities &amp; events</a>.' },
    "eco.f4.p": { fr: 'Incubateur porté par le Centre Entrepreneurial des Femmes d\'Affaires (FEFA Togo), tourné vers les jeunes femmes de 18 à 35 ans passionnées de numérique. Fiche complète dans <a href="#hubs">Hubs &amp; incubateurs</a>.', en: 'Incubator run by the Business Women\'s Entrepreneurial Center (FEFA Togo), aimed at young women aged 18 to 35 passionate about digital tech. Full profile in <a href="#hubs">Hubs &amp; incubators</a>.' },
    "eco.f5.h4": { fr: "Bourse « Étoile Scientifique » (UCAO-UUT)", en: "\"Scientific Star\" Scholarship (Étoile Scientifique, UCAO-UUT)" },
    "eco.f5.p": { fr: '200 000 FCFA/an réservés aux étudiantes en informatique à l\'UCAO-UUT, plus réduction fratrie. Détails sur la page <a href="bourses-financement.html#ecoles">Bourses &amp; financement</a>.', en: '200,000 FCFA/year reserved for female computer science students at UCAO-UUT, plus a sibling discount. Details on the <a href="bourses-financement.html#ecoles">Scholarships &amp; funding</a> page.' },
    "eco.f6.h4": { fr: "Bourse Learn Africa Canarias", en: "Learn Africa Canarias Scholarship" },
    "eco.f6.p": { fr: "Plus de 450 bourses en 2026 pour des cours en ligne donnés par des universités des Canaries aux étudiantes et diplômées de tout le continent africain, portées par la Fondation Femmes pour l'Afrique. Détails sur la page <a href=\"bourses-financement.html#international\">Bourses &amp; financement</a>.", en: "Over 450 scholarships in 2026 for online courses taught by Canary Islands universities to female students and graduates from across the African continent, run by the Women for Africa Foundation. Details on the <a href=\"bourses-financement.html#international\">Scholarships &amp; funding</a> page." },
    "eco.femmes.outro": { fr: 'Des parcours de femmes togolaises dans la tech, racontés en détail : page <a href="temoignages.html">Témoignages</a>.', en: 'Togolese women\'s tech journeys, told in detail: the <a href="temoignages.html">Testimonials</a> page.' },

    "eco.hubs.h2": { fr: "Hubs et incubateurs", en: "Hubs and incubators" },
    "eco.h1.p": {
      fr: "Hub public de Lomé, inauguré le 7 mai 2026 : espace de coworking ouvert à tous, ateliers pour les porteurs de projets tech, pré-incubation de 3 mois (concours Idée-Action) et incubation de 6 mois (concours Innov'Action) assurées par l'incubateur panafricain CcHUB, en anglais, et micro-subventions du fonds « Start » (une vingtaine de projets retenus), cofinancé par l'Allemagne, le Luxembourg et l'Union européenne via le projet ProDigiT.",
      en: "Public hub in Lomé, opened on May 7, 2026: a coworking space open to all, workshops for tech project founders, a 3-month pre-incubation (Idée-Action challenge) and a 6-month incubation (Innov'Action challenge) run by the pan-African incubator CcHUB, in English, and micro-grants from the \"Start\" fund (about twenty projects selected), co-funded by Germany, Luxembourg and the European Union through the ProDigiT project.",
    },
    "eco.h2.p": { fr: "Incubateur pour jeunes startups technologiques, inspiré du modèle rwandais K-Lab.", en: "Incubator for young tech startups, inspired by the Rwandan K-Lab model." },
    "eco.h3.p": { fr: "Incubateur formant des jeunes au numérique et à l'entrepreneuriat, en partenariat avec l'OIF.", en: "Incubator training young people in digital skills and entrepreneurship, in partnership with the OIF." },
    "eco.h4.h4": { fr: 'D-CLIC : « Formez-vous au numérique avec l\'OIF »', en: 'D-CLIC: "Get trained in digital skills with the OIF"' },
    "eco.h4.p": {
      fr: "Programme de formation gratuite aux métiers du numérique porté par l'Organisation Internationale de la Francophonie : plus de 600 jeunes formés au Togo entre 2024 et 2026 (développement web/mobile, marketing digital, IA, analyse de données). Une cohorte inédite lancée le 23 juillet 2026 forme aussi aux métiers de la fabrication numérique (impression 3D, FabLab), avec CUBE, UniPod, le Centre CAVRIS (Université de Kara) et Energy Generation.",
      en: "Free training program in digital careers run by the International Organisation of La Francophonie (OIF): over 600 young people trained in Togo between 2024 and 2026 (web/mobile development, digital marketing, AI, data analysis). A new cohort launched on July 23, 2026 also trains in digital fabrication careers (3D printing, FabLab), with CUBE, UniPod, the CAVRIS Center (University of Kara) and Energy Generation.",
    },
    "eco.h5.p": {
      fr: "Premier incubateur de startups au Togo porté par le Centre Entrepreneurial des Femmes d'Affaires (FEFA Togo), actif depuis 2016 : accompagnement en entrepreneuriat, gestion administrative et financière, innovation, TIC, marketing, particulièrement tourné vers les jeunes femmes de 18 à 35 ans passionnées de numérique.",
      en: "Togo's first startup incubator, run by the Businesswomen's Entrepreneurship Center (FEFA Togo), active since 2016: support in entrepreneurship, administrative and financial management, innovation, ICT, marketing, particularly aimed at young women aged 18-35 passionate about digital tech.",
    },
    "eco.h6.p": { fr: "Incubateur public ouvert le 21 mai 2021 à Dapaong (Savanes), deuxième du réseau Nunya Lab après Lomé, porté par le FAIEJ avec le soutien du PNUD. Sa 3ᵉ cohorte, recrutée début 2023 (la plus récente annoncée publiquement à notre connaissance), visait les jeunes de 18 à 35 ans, avec jusqu'à 1 million FCFA de financement par projet en agriculture, élevage, environnement, artisanat, commerce, transport et services. « Banm » signifie « le savoir » en moba.", en: "Public incubator opened on May 21, 2021 in Dapaong (Savanes region), the second in the Nunya Lab network after Lomé, run by FAIEJ with UNDP support. Its 3rd cohort, recruited in early 2023 (the most recent one announced publicly, as far as we know), targeted 18-35-year-olds, with up to 1 million FCFA in funding per project in agriculture, livestock, the environment, crafts, trade, transport and services. “Banm” means “knowledge” in Moba." },
    "eco.h7.p": { fr: "Laboratoire de fabrication numérique créé en août 2012 à Lomé, qui se présente comme « le premier espace africain de démocratie technologique ».", en: "Digital fabrication lab founded in August 2012 in Lomé, which describes itself as \"the first African space of Technology Democracy\"." },
    "eco.h8.p": { fr: "Incubateur public régional lancé le 27 juillet 2021 à Kara avec le PNUD, troisième après ceux de Lomé et de Dapaong (Banm Lab). Actif en 2025 : programme d'incubation annuel pour les jeunes porteurs de projets, avec par exemple une formation à la fiscalité des entreprises animée par l'Office togolais des recettes le 30 septembre 2025.", en: "Regional public incubator launched on July 27, 2021 in Kara with UNDP, the third after those in Lomé and Dapaong (Banm Lab). Active in 2025: a yearly incubation program for young project leaders, including, for example, a training on business taxation led by the Togolese Revenue Office (OTR) on September 30, 2025." },
    "eco.h10.p": {
      fr: "Pôle universitaire d'innovation et de technologie de l'Université de Lomé, ouvert en février 2025. Financé par le PNUD (programme Timbuktoo, 1 milliard+ FCFA) : laboratoires, incubation et mentorat pour jeunes entrepreneurs et chercheurs. Le programme Campus Afrique : Timbuktoo (PNUD/UNESCO), mis en œuvre par UNIPOD, s'est étendu à l'Université de Kara en juillet 2026 après une première phase à Lomé.",
      en: "University of Lomé's innovation and technology hub, opened in February 2025. Funded by UNDP (Timbuktoo program, 1 billion+ FCFA): labs, incubation and mentoring for young entrepreneurs and researchers. The Campus Afrique: Timbuktoo program (UNDP/UNESCO), implemented by UNIPOD, expanded to the University of Kara in July 2026 after an initial phase in Lomé.",
    },
    "eco.h11.p": {
      fr: "Programme lancé le 3 octobre 2025 par IYBA-SEED Togo, avec l'Accélérateur DAGBA, l'incubateur Africa Coworkers et 10 universités publiques et privées : pitchs intra-universitaires, bootcamp, prototypage et mise en relation avec des investisseurs. Chiffres annoncés : 5000 étudiants impliqués, 100 projets accompagnés, 10 transformés en entreprises, 10 000 000 FCFA de fonds d'amorçage.",
      en: "Program launched October 3, 2025 by IYBA-SEED Togo, with the DAGBA Accelerator, the Africa Coworkers incubator and 10 public and private universities: intra-university pitches, bootcamp, prototyping and connecting with investors. Announced figures: 5,000 students involved, 100 projects supported, 10 turned into companies, 10,000,000 FCFA in seed funding.",
    },
    "eco.h12.p": {
      fr: "École de code sans condition de diplôme, lancée le 4 mai 2026 par le Ministère de la Transformation Numérique, en partenariat avec le Groupe AXIAN (via Yas Togo), le réseau international 42 et le soutien de la France : 1ᵉʳ campus 42 d'Afrique de l'Ouest. Pédagogie par projets, apprentissage entre pairs et autonomie ; formations en programmation, data et intelligence artificielle pour plusieurs centaines de jeunes par an. Comme dans tout le réseau 42, la formation est gratuite ; on y entre par la « Piscine », quatre semaines intensives de sélection ouvertes sans condition de diplôme (Togonews, 28 avril 2026).",
      en: "Diploma-free coding school launched May 4, 2026 by the Ministry of Digital Transformation, in partnership with the AXIAN Group (via Yas Togo), the international 42 network and support from France: West Africa's 1st 42 campus. Project-based learning, peer-to-peer teaching and autonomy; training in programming, data and AI for several hundred young people a year. As across the whole 42 network, tuition is free; admission is through the \"Piscine\", four intensive selection weeks open with no diploma requirement (Togonews, April 28, 2026).",
    },
    "eco.h13.p": {
      fr: "Communauté togolaise fondée en septembre 2022 par trois jeunes passionnés de technologie : formations pratiques en compétences numériques, intelligence artificielle, cybersécurité et électronique/Arduino, avec une approche « learning by doing ». Ambitionne de devenir un centre de référence en innovation technologique pour les jeunes, avec FabLab et formations certifiantes.",
      en: "Togolese community founded in September 2022 by three young tech enthusiasts: hands-on training in digital skills, artificial intelligence, cybersecurity and electronics/Arduino, with a \"learning by doing\" approach. Aims to become a reference center for youth tech innovation, with a FabLab and certifying training programs.",
    },

    "eco.startups.h2": { fr: "Startups togolaises", en: "Togolese startups" },
    "eco.startups.intro": { fr: 'Un échantillon de startups tech togolaises actives et vérifiées, par secteur. Liste non exhaustive : le <a href="#institutions">portail officiel de l\'écosystème numérique</a> référence 170 startups togolaises au total.', en: 'A sample of active, verified Togolese tech startups, by sector. Non-exhaustive list: the <a href="#institutions">official digital ecosystem portal</a> lists 170 Togolese startups in total.' },
    "eco.s1.p": { fr: "Premier portail togolais de petites annonces automobiles, actif (annonces récentes confirmées).", en: "Togo's first classifieds portal for cars, active (recent listings confirmed)." },
    "eco.s2.p": { fr: "Plateforme numérique de communication entre écoles, familles et élèves, utilisée notamment pour la digitalisation des résultats d'examens.", en: "Digital communication platform between schools, families and students, used in particular to digitize exam results." },
    "eco.s3.p": { fr: "Marque d'ECO-PACKAGING HOUSE, entreprise fondée en 2016 et installée à Agoè-Nyivé (Lomé) : elle collecte des déchets de papier et les recycle en sacs, boîtes, étuis et cartons personnalisables, notamment pour les boutiques, les pharmacies et les boulangeries.", en: "Brand of ECO-PACKAGING HOUSE, a company founded in 2016 and based in Agoè-Nyivé (Lomé): it collects waste paper and recycles it into customizable bags, boxes, sleeves and cartons, for shops, pharmacies and bakeries among others." },
    "eco.s4.p": { fr: "Plateforme fondée en 2015 qui met en relation les acteurs du secteur agricole togolais, plus de 6000 agriculteurs inscrits.", en: "Platform founded in 2015 that connects players in the Togolese agricultural sector, with over 6,000 registered farmers." },
    "eco.s5.p": { fr: "Coopérative fondée en 2014, production de chocolat bio togolais selon des méthodes traditionnelles, distinguée par plusieurs prix internationaux.", en: "Cooperative founded in 2014, producing organic Togolese chocolate using traditional methods, recognized with several international awards." },
    "eco.s6.p": { fr: "Plateforme d'e-santé développée en 2018 avec le Ministère de la Santé et l'UNFPA : suivi du cycle menstruel, de la grossesse et consultation en ligne, plus de 10 000 abonnées.", en: "E-health platform developed in 2018 with the Ministry of Health and UNFPA: menstrual cycle and pregnancy tracking and online consultations, with over 10,000 subscribers." },

    "eco.inst.h2": { fr: "Institutions publiques et employeurs numériques", en: "Public institutions and digital employers" },
    "eco.i1.p": { fr: "Agence publique placée sous la tutelle du ministère chargé de la transformation numérique : elle définit les standards de la digitalisation de l'administration, met à la disposition des administrations des solutions technologiques prêtes à déployer et renforce leurs compétences numériques. Ses offres d'emploi sont présentées sur la page <a href=\"stages-emploi.html\">Stages &amp; emploi</a>.", en: "Public agency under the ministry in charge of digital transformation: it sets the standards for digitizing public administration, provides administrations with ready-to-deploy technology solutions and strengthens their digital skills. Its job openings are covered on the <a href=\"stages-emploi.html\">Internships &amp; jobs</a> page." },
    "eco.i2.p": {
      fr: "Partenariat entre le Ministère togolais de la Transformation Numérique et CEGA (UC Berkeley), avec le soutien de Google.org : science des données et IA au service des politiques publiques (santé, agriculture, sécurité routière). A notamment recruté des data scientists repérés via un défi organisé sur Zindi (plateforme panafricaine de compétitions de data science) pour prédire la demande en connectivité internet dans les zones mal desservies.",
      en: "Partnership between the Togolese Ministry of Digital Transformation and CEGA (UC Berkeley), with support from Google.org: data science and AI in service of public policy (health, agriculture, road safety). Notably recruited data scientists spotted through a challenge run on Zindi (pan-African data science competition platform) to predict internet connectivity demand in underserved areas.",
    },
    "eco.i3.h4": { fr: "Ministère de l'Efficacité du Service Public et de la Transformation Numérique", en: "Ministry of Public Service Efficiency and Digital Transformation" },
    "eco.i3.p": { fr: "Ministère de tutelle de la stratégie numérique togolaise.", en: "Ministry overseeing Togo's digital strategy." },
    "eco.i4.p": {
      fr: "Collectif national lancé le 24 octobre 2025 réunissant 13 startups tech togolaises fondatrices (Gozem, Semoa, Édolé Africa, Solimi, Miapay, Kondjigbalẽ, Anaxar, Kaba Delivery...) : plus de 2 milliards FCFA de chiffre d'affaires cumulé et une centaine d'emplois directs. Trois startups membres actives (Antamix, E-Business Afrique, Umbaji) l'ont rejoint depuis. Sert de pont entre startups, institutions publiques et investisseurs.",
      en: "National collective launched October 24, 2025 bringing together 13 founding Togolese tech startups (Gozem, Semoa, Édolé Africa, Solimi, Miapay, Kondjigbalẽ, Anaxar, Kaba Delivery...): over 2 billion FCFA in combined revenue and around a hundred direct jobs. Three active member startups (Antamix, E-Business Afrique, Umbaji) have joined since. Serves as a bridge between startups, public institutions and investors.",
    },
    "eco.i4.uc": { fr: "Pour son événement « TogoTech Use Cases » du 3 décembre 2026, le collectif a mis en ligne un catalogue de cas d'usage : des problèmes concrets du Togo (finance, agriculture, santé, éducation et emploi, services publics), chacun avec la solution qu'y apporte une plateforme togolaise déjà existante. De quoi voir à quoi sert la tech ici : <a href=\"https://togotech.tg/use-cases\" target=\"_blank\" rel=\"noopener\">catalogue des cas d'usage</a>.", en: "For its “TogoTech Use Cases” event on December 3, 2026, the collective published a catalog of use cases: concrete problems in Togo (finance, agriculture, health, education and jobs, public services), each with the solution an existing Togolese platform already offers. A good way to see what tech is used for here: <a href=\"https://togotech.tg/use-cases\" target=\"_blank\" rel=\"noopener\">use case catalog</a>." },
    "eco.i5.h4": { fr: "Portail de l'Écosystème Numérique Togolais", en: "Togolese Digital Ecosystem Portal" },
    "eco.i5.p": { fr: "Annuaire officiel du gouvernement recensant les acteurs du numérique togolais : 170 startups, 33 structures d'accompagnement (SAEI), 55 PME et 9 ONG/associations référencées, filtrables par ville et secteur d'activité.", en: "Official government directory listing Togolese digital tech players: 170 startups, 33 support structures (SAEI), 55 SMEs and 9 NGOs/associations listed, filterable by city and industry." },
    "eco.i6.p": { fr: "Chapitre togolais du réseau panafricain Open Source Community Africa (35 chapitres à travers le continent) : rencontres mensuelles, contribution à des projets open source, festival annuel Open Source Festival.", en: "Togolese chapter of the pan-African Open Source Community Africa network (35 chapters across the continent): monthly meetups, contributing to open source projects, annual Open Source Festival." },
    "eco.i7.h4": { fr: "SIN : Société d'Infrastructures Numériques", en: "SIN: Digital Infrastructure Company" },
    "eco.i7.p": { fr: "Société d'État qui déploie et gère les infrastructures numériques stratégiques du Togo : plus de 1 000 km de fibre optique, le data center national de Lomé (premier carrier hotel du pays, inauguré en juin 2021), le point d'échange Internet national et, via la coentreprise CSquared Woezon (44 % SIN, 56 % CSquared), l'exploitation du câble sous-marin Equiano. Elle recrute des profils techniques en CDI : ingénieur réseau, technicien support, chef de projet IT, responsable des systèmes d'information (offres publiées en mai 2025).", en: "State-owned company that deploys and manages Togo's strategic digital infrastructure: more than 1,000 km of fiber optic cable, the national data center in Lomé (the country's first carrier hotel, opened in June 2021), the national Internet exchange point and, through the CSquared Woezon joint venture (44% SIN, 56% CSquared), the operation of the Equiano submarine cable. It hires technical profiles on permanent contracts: network engineer, support technician, IT project manager, head of information systems (openings posted in May 2025)." },
    "eco.i7.link": { fr: "sin.tg (copie archivée, avril 2026)", en: "sin.tg (archived copy, April 2026)" },
    "eco.i8.h4": { fr: "FAIEJ : Fonds d'Appui aux Initiatives Économiques des Jeunes", en: "FAIEJ: Youth Economic Initiatives Support Fund" },
    "eco.i8.p": { fr: "Institution publique togolaise de financement de l'entrepreneuriat des jeunes, a numérisé l'accompagnement des porteurs de projets avec l'application ADACE, développée avec le PNUD (2024).", en: "Togolese public institution funding youth entrepreneurship, digitized support for project owners with the ADACE app, developed with UNDP (2024)." },

    "eco.cyber.h2": { fr: "Cybersécurité et gouvernance", en: "Cybersecurity and governance" },
    "eco.cy1.h4": { fr: "ANCy : Agence Nationale de la Cybersécurité", en: "ANCy: National Cybersecurity Agency" },
    "eco.cy1.p": { fr: "Autorité nationale de sécurité des systèmes d'information, créée par la loi n°2018-026. Sensibilisation, stratégie et compétitions Capture The Flag.", en: "National information systems security authority, created by law n°2018-026. Awareness, strategy and Capture The Flag competitions." },
    "eco.cy2.p": {
      fr: "Équipe togolaise de compétition Capture The Flag (CTF) en cybersécurité, aux résultats internationaux vérifiables : 1ʳᵉ place au Hackerlab CTF 2025, 2ᵉ place aux qualifications Cyberlympics CTF 2023 (54 pays africains éligibles), 3ᵉ place au Sub-Saharan CTF 2023 (150+ équipes), 4ᵉ place à l'ECOWAS CTF 2024 et au picoCTF Afrique 2025, 73ᵉ place sur 2968 équipes au NahamCon CTF 2025.",
      en: "Togolese Capture The Flag (CTF) cybersecurity competition team, with verifiable international results: 1st place at Hackerlab CTF 2025, 2nd place at Cyberlympics CTF 2023 qualifiers (54 eligible African countries), 3rd place at Sub-Saharan CTF 2023 (150+ teams), 4th place at ECOWAS CTF 2024 and picoCTF Africa 2025, 73rd out of 2,968 teams at NahamCon CTF 2025.",
    },
    "eco.cy3.p": { fr: "Centre national de réponse aux incidents de cybersécurité, opéré par Cyber Defense Africa pour le compte de l'ANCy.", en: "National cybersecurity incident response center, operated by Cyber Defense Africa on behalf of the ANCy." },
    "eco.cy4.h4": { fr: "IPDCP : Instance de Protection des Données à Caractère Personnel", en: "IPDCP: Personal Data Protection Authority" },
    "eco.cy4.p": { fr: "Autorité administrative indépendante chargée de contrôler le respect de la loi sur les données personnelles, créée par la loi n°2019-014 et opérationnalisée en 2024-2025.", en: "Independent administrative authority responsible for overseeing compliance with the personal data law, created by law n°2019-014 and made operational in 2024-2025." },
    "eco.cy5.p": { fr: "Régulateur des communications électroniques et des postes. Depuis la loi n°2022-009, partage avec l'ANCy la compétence d'accréditation des prestataires de services de confiance.", en: "Regulator of electronic communications and postal services. Since law n°2022-009, shares with the ANCy the authority to accredit trusted service providers." },
    "eco.cy6.h4": { fr: "Loi n°2019-014 relative à la protection des données à caractère personnel", en: "Law n°2019-014 on the protection of personal data" },
    "eco.cy6.p": { fr: "Cadre juridique togolais régissant la collecte, le traitement et la protection des données personnelles ; base légale de l'IPDCP.", en: "Togolese legal framework governing the collection, processing and protection of personal data; the IPDCP's legal basis." },
    "eco.cy7.p": {
      fr: 'Société publique-privée mandatée par l\'ANCy pour sécuriser les systèmes d\'information de l\'État et opérer le CERT.tg. Organise les « Cafés de la Cybersécurité », rencontres trimestrielles de professionnels.',
      en: 'Public-private company mandated by the ANCy to secure the State\'s information systems and operate CERT.tg. Organizes the "Cybersecurity Cafés," quarterly gatherings of professionals.',
    },
    "eco.cy8.h4": { fr: "Sommet de la Cybersécurité de Lomé (2022)", en: "Lomé Cybersecurity Summit (2022)" },
    "eco.cy8.p": {
      fr: 'Premier sommet africain de chefs d\'État sur la cybersécurité, coorganisé avec la Commission économique des Nations Unies pour l\'Afrique, ayant abouti à la « Déclaration de Lomé ».',
      en: 'First African summit of heads of state on cybersecurity, co-organized with the United Nations Economic Commission for Africa, which resulted in the "Lomé Declaration."',
    },
    "eco.cy9.h4": { fr: "Forum International sur la Protection des Données à Caractère Personnel (FIPDCP)", en: "International Forum on Personal Data Protection (FIPDCP)" },
    "eco.cy9.p": { fr: "Forum togolais dédié à la protection des données personnelles ; 2ᵉ édition tenue les 28-29 juillet 2026 à Lomé.", en: "Togolese forum dedicated to personal data protection; 2nd edition held July 28-29, 2026 in Lomé." },
    "eco.cy10.p": { fr: "Chapitre national de l'Open Worldwide Application Security Project (OWASP), organisation internationale de référence pour la sécurité des applications. Diffusion des ressources OWASP, événements techniques (séminaires, ateliers, challenges CTF) et soutien aux étudiants et professionnels togolais.", en: "National chapter of the Open Worldwide Application Security Project (OWASP), the leading international organization for application security. Distributes OWASP resources, runs technical events (seminars, workshops, CTF challenges) and supports Togolese students and professionals." },

    "eco.res.h2": { fr: "Ressources francophones en ligne", en: "French-language online resources" },
    "eco.r1.p": { fr: "Cours structurés en français, du développement web à la data.", en: "Structured courses in French, from web development to data." },
    "eco.r2.h4": { fr: "MDN Web Docs (français)", en: "MDN Web Docs (French)" },
    "eco.r2.p": { fr: "Référence technique pour HTML, CSS et JavaScript.", en: "Technical reference for HTML, CSS and JavaScript." },
    "eco.r3.p": { fr: "Parcours gratuits et certifiants en programmation, avec une communauté active. Pas de version française : les cours sont en anglais.", en: "Free programming tracks with certifications and an active community. No French version: the courses are in English." },
    "eco.r4.p": { fr: "Plateforme française de tutoriels vidéo pour apprendre le développement web : HTML/CSS/JS, PHP, Laravel, React.", en: "French video tutorial platform for learning web development: HTML/CSS/JS, PHP, Laravel, React." },
    "eco.r5.p": { fr: "Communauté francophone de développeurs : forums, tutoriels et actualités couvrant la plupart des langages de programmation.", en: "French-speaking developer community: forums, tutorials and news covering most programming languages." },
    "eco.r6.p": { fr: "Plateforme associative et gratuite de partage de connaissances, avec une section importante dédiée à la programmation et à l'algorithmique.", en: "Free, community-run knowledge-sharing platform, with a large section dedicated to programming and algorithms." },
    "eco.r7.p": { fr: "Référence francophone depuis les années 2000 pour les tutoriels HTML, CSS, JavaScript et les standards du web.", en: "French-language reference since the 2000s for HTML, CSS, JavaScript tutorials and web standards." },
    "eco.r8.p": { fr: "Première plateforme francophone de MOOC au monde, portée par des universités et écoles françaises : plus de 550 cours gratuits, dont plusieurs en informatique et programmation (introduction à Python, algorithmique, socle en informatique).", en: "The world's first French-language MOOC platform, backed by French universities and schools: over 550 free courses, including several in computer science and programming (intro to Python, algorithms, computing fundamentals)." },
    // Textes fixes traduits le 2026-11-07 (Écoles : série de bac et lexique ; titres de fiches).
    "ecoles.fees.note": { fr: "Frais trop élevés ? La page <a href=\"bourses-financement.html\">Bourses &amp; financement</a> recense les bourses proposées par ces écoles, la bourse d'État et d'autres solutions vérifiées. Une question sur l'agrément ou les frais ? Voir la <a href=\"faq.html#ecoles-frais\">FAQ écoles &amp; frais</a>.", en: "Fees too high? The <a href=\"bourses-financement.html\">Scholarships &amp; funding</a> page lists the scholarships offered by these schools, the State scholarship and other verified options. A question about accreditation or fees? See the <a href=\"faq.html#ecoles-frais\">schools &amp; fees FAQ</a>." },
    "marquee.ecoles.questions": { fr: "7 questions à poser", en: "7 questions to ask" },
    "ecoles.q.h2": { fr: "7 questions à poser à une école avant de t'inscrire", en: "7 questions to ask a school before enrolling" },
    "ecoles.q.intro": { fr: "Les fiches ci-dessus disent ce que les écoles publient. Pour le reste, pose ces questions avant de payer quoi que ce soit, de préférence par écrit (e-mail ou WhatsApp), et compare les réponses d'une école à l'autre.", en: "The profiles above show what schools publish. For the rest, ask these questions before paying anything, preferably in writing (email or WhatsApp), and compare the answers from one school to another." },
    "ecoles.q1.h": { fr: "1. L'école est-elle agréée par l'État ?", en: "1. Is the school accredited by the State?" },
    "ecoles.q1.p": { fr: "Le ministère de l'Enseignement supérieur publie chaque année la liste des établissements accrédités et demande de vérifier qu'une école y figure avant toute inscription : c'est le badge « Agréé État » des fiches. Demande aussi si ton diplôme sera délivré au nom de l'État ou au nom de l'école seule.", en: "The Ministry of Higher Education publishes the list of accredited institutions every year and asks students to check that a school is on it before enrolling: that's the \"State-accredited\" badge on the profiles. Also ask whether your degree will be issued in the name of the State or of the school alone." },
    "ecoles.q2.h": { fr: "2. Combien coûte le cursus complet ?", en: "2. How much does the full program cost?" },
    "ecoles.q2.p": { fr: "Pas seulement la première année : demande le tarif de chaque année jusqu'au diplôme, et tout ce qui s'ajoute à la scolarité (inscription chaque année, dossier, tenues, ordinateur, examens, stage, soutenance). Quand une école publie un tarif pour chaque année, sa fiche en donne le total.", en: "Not just the first year: ask for the fees for every year up to the degree, and everything that comes on top of tuition (yearly registration, application, uniforms, computer, exams, internship, final defense). When a school publishes fees for every year, its profile gives the total." },
    "ecoles.q3.h": { fr: "3. Ma série est-elle acceptée, et comment se passe l'admission ?", en: "3. Is my series accepted, and how does admission work?" },
    "ecoles.q3.p": { fr: "Concours, étude de dossier ou entretien, à quelle date et pour quels frais : cela change d'une école à l'autre, parfois d'une filière à l'autre dans la même école. Repères par série dans la section <a href=\"#bac\">Série du bac</a> ci-dessous.", en: "Entrance exam, application review or interview, on what date and for what fee: it varies from one school to another, sometimes from one program to another within the same school. Guidance by series in the <a href=\"#bac\">Bac stream</a> section below." },
    "ecoles.q4.h": { fr: "4. Que se passe-t-il si j'arrête ou si je change d'école ?", en: "4. What happens if I stop or switch schools?" },
    "ecoles.q4.p": { fr: "Demande si les sommes versées sont remboursables (certaines écoles écrivent qu'elles ne le sont pas) et si les crédits que tu auras validés seront reconnus par une autre école en cas de transfert.", en: "Ask whether the money paid is refundable (some schools state that it isn't) and whether the credits you complete will be recognized by another school if you transfer." },
    "ecoles.q5.h": { fr: "5. Quelle place pour la pratique et les stages ?", en: "5. How much hands-on work and internship?" },
    "ecoles.q5.p": { fr: "Combien d'heures de travaux pratiques, combien de mois de stage, et qui trouve le stage : toi ou l'école ? Demande dans quelles entreprises sont allés les stagiaires de l'an dernier.", en: "How many hours of practical work, how many months of internship, and who finds the internship: you or the school? Ask which companies last year's interns went to." },
    "ecoles.q6.h": { fr: "6. Que deviennent les diplômés ?", en: "6. What happens to graduates?" },
    "ecoles.q6.p": { fr: "Demande combien de diplômés de ta filière ont trouvé un emploi ou poursuivi leurs études, et où. Le mieux reste d'en parler avec un ou deux anciens étudiants, pas seulement avec l'école.", en: "Ask how many graduates of your program found a job or continued their studies, and where. Best of all, talk to one or two former students, not just to the school." },
    "ecoles.q7.h": { fr: "7. Avec quels enseignants et quel matériel ?", en: "7. With which teachers and what equipment?" },
    "ecoles.q7.p": { fr: "Qui enseigne (enseignants permanents ou intervenants extérieurs), les salles informatiques sont-elles ouvertes en dehors des cours, et faut-il un ordinateur personnel ? Certaines écoles l'exigent.", en: "Who teaches (permanent staff or outside speakers), are the computer rooms open outside class hours, and do you need your own computer? Some schools require one." },
    "ecoles.bac.h2": { fr: "Quelle série de bac pour quelle filière ?", en: "Which Bac series for which program?" },
    "ecoles.bac.cd.h": { fr: "Séries C et D (Mathématiques, Sciences Physiques / SVT)", en: "Series C and D (Mathematics, Physical Sciences / Life and Earth Sciences)" },
    "ecoles.bac.cd.p": { fr: "Les plus demandées pour l'informatique au sens large : développement, cybersécurité, data, infrastructure. C'est la série la plus « généraliste » pour entrer dans le tech togolais, y compris pour les concours publics (Université de Kara, École Nationale Polytechnique).", en: "The most sought-after for computing in the broad sense: development, cybersecurity, data, infrastructure. It's the most \"general\" series for getting into Togolese tech, including for public entrance exams (University of Kara, National Polytechnic School)." },
    "ecoles.bac.e.h": { fr: "Série E (Mathématiques et Technique)", en: "Series E (Mathematics and Technology)" },
    "ecoles.bac.e.p": { fr: "Très recherchée pour les cursus ingénieur et les filières réseaux/systèmes : profil technique apprécié à l'IAI-Togo, UCAO-UUT et dans les écoles polytechniques.", en: "Highly valued for engineering tracks and networks/systems programs: a technical profile appreciated at IAI-Togo, UCAO-UUT and polytechnic schools." },
    "ecoles.bac.f.h": { fr: "Séries F1 à F4 (Bac technique : construction, électronique, électrotechnique, génie civil)", en: "Series F1 to F4 (technical Bac: construction, electronics, electrical engineering, civil engineering)" },
    "ecoles.bac.f.p": { fr: "Un bon point d'entrée pour l'infrastructure, les réseaux, l'IoT et les systèmes embarqués : les bases en électronique/systèmes se transposent bien vers ces filières.", en: "A good entry point for infrastructure, networks, IoT and embedded systems: the basics in electronics/systems carry over well to these programs." },
    "ecoles.bac.g.h": { fr: "Série G (Techniques administratives et de gestion)", en: "Series G (Administrative and management techniques)" },
    "ecoles.bac.g.p": { fr: "Adaptée à l'informatique de gestion, à la gestion &amp; management et au marketing digital : moins aux filières très techniques (réseaux, cybersécurité).", en: "Suited to business computing, management and digital marketing: less so to very technical programs (networks, cybersecurity)." },
    "ecoles.bac.ab.h": { fr: "Séries A et B (Littéraire, Économique)", en: "Series A and B (Literature, Economics)" },
    "ecoles.bac.ab.p": { fr: "Ne ferment pas la porte à la tech : marketing digital, product management, UX writing et community management restent accessibles, parfois avec une remise à niveau en logique/maths selon l'école.", en: "They don't close the door to tech: digital marketing, product management, UX writing and community management remain accessible, sometimes with a refresher in logic/math depending on the school." },
    "ecoles.lex.h2": { fr: "Lexique", en: "Glossary" },
    "ecoles.lex.intro": { fr: "Les sigles qui reviennent sur ce site et sur les sites des écoles togolaises.", en: "The acronyms that come up on this site and on Togolese schools' websites." },
    "ecoles.lex.bt": { fr: "Brevet de Technicien : diplôme professionnalisant en 3 ans, accessible dès le BEPC (avant le Bac), distinct du BTS.", en: "Brevet de Technicien (technician certificate): a 3-year vocational diploma, open from the BEPC (before the Bac), distinct from the BTS." },
    "ecoles.lex.bts": { fr: "Brevet de Technicien Supérieur : diplôme professionnalisant en 2 ans après le Bac.", en: "Brevet de Technicien Supérieur (higher technician certificate): a 2-year vocational diploma after the Bac." },
    "ecoles.lex.licence.h": { fr: "Licence", en: "Licence (bachelor's)" },
    "ecoles.lex.licence": { fr: "Diplôme en 3 ans après le Bac (Bac+3), académique ou professionnelle selon le parcours.", en: "A 3-year degree after the Bac (Bac+3), academic or professional depending on the track: the equivalent of a bachelor's degree." },
    "ecoles.lex.master.h": { fr: "Master", en: "Master (master's)" },
    "ecoles.lex.master": { fr: "Diplôme en 2 ans après la Licence (Bac+5).", en: "A 2-year degree after the Licence (Bac+5): the equivalent of a master's degree." },
    "ecoles.lex.bacplus": { fr: "Notation courante du niveau d'études : le chiffre indique le nombre d'années après le Bac (Bac+2 = BTS, Bac+3 = Licence, Bac+5 = Master ou diplôme d'ingénieur).", en: "Common shorthand for the level of study: the number shows how many years after the Bac (Bac+2 = BTS, Bac+3 = Licence, Bac+5 = Master's or engineering degree)." },
    "ecoles.lex.lmd": { fr: "Licence-Master-Doctorat : système d'organisation des études (en crédits et semestres) adopté par la plupart des universités togolaises et africaines francophones.", en: "Licence-Master-Doctorat (bachelor's-master's-doctorate): the system for organizing studies (in credits and semesters) adopted by most Togolese and French-speaking African universities." },
    "ecoles.lex.cic": { fr: "Centre Informatique et de Calcul : centre de l'Université de Lomé qui propose deux licences professionnelles en informatique, sur concours.", en: "Centre Informatique et de Calcul (Computing and Calculation Center): a University of Lomé center offering two professional bachelor's programs in computing, through an entrance exam." },
    "ecoles.lex.cames": { fr: "Conseil Africain et Malgache pour l'Enseignement Supérieur : reconnaît et harmonise la valeur des diplômes entre pays membres.", en: "Conseil Africain et Malgache pour l'Enseignement Supérieur (African and Malagasy Council for Higher Education): recognizes and harmonizes the value of degrees across member countries." },
    "ecoles.lex.auf": { fr: "Agence Universitaire de la Francophonie : réseau international d'universités francophones ; en être membre facilite les échanges et la mobilité.", en: "Agence Universitaire de la Francophonie (Francophone University Association): an international network of French-speaking universities; membership makes exchanges and mobility easier." },
    "ecoles.lex.mesr": { fr: "Ministère de l'Enseignement Supérieur et de la Recherche (Togo) : autorité qui délivre les agréments d'État et publie la liste annuelle des établissements accrédités.", en: "Ministère de l'Enseignement Supérieur et de la Recherche (Togo's Ministry of Higher Education and Research): the authority that grants State accreditation and publishes the annual list of accredited institutions." },
    "ecoles.lex.agrement.h": { fr: "Agrément d'État", en: "State accreditation (agrément d'État)" },
    "ecoles.lex.agrement": { fr: "Reconnaissance officielle d'un établissement privé par le MESR : condition pour que le diplôme ait une pleine valeur légale.", en: "Official recognition of a private institution by the MESR: required for the degree to have full legal value." },
    "ecoles.lex.daas": { fr: "Direction des Affaires Académiques et de la Scolarité : service qui gère les admissions dans les universités publiques comme l'Université de Kara.", en: "Direction des Affaires Académiques et de la Scolarité (Academic and Student Affairs Directorate): the office that handles admissions at public universities such as the University of Kara." },
    "ecoles.lex.vap": { fr: "Validation des Acquis Professionnels : permet d'intégrer une formation (souvent un Master) sur la base de l'expérience plutôt que du seul diplôme.", en: "Validation des Acquis Professionnels (recognition of professional experience): lets you join a program (often a Master's) on the basis of experience rather than your degree alone." },
    "ecoles.lex.ingenieur.h": { fr: "Cursus ingénieur", en: "Engineering track" },
    "ecoles.lex.ingenieur": { fr: "Formation longue (5 ans), encadrée par la Commission des Titres d'Ingénieur (CTI), menant à un diplôme d'ingénieur reconnu.", en: "A long program (5 years), overseen by the Engineering Degree Commission (Commission des Titres d'Ingénieur, CTI), leading to a recognized engineering degree." },
    "ecoles.lex.concours.h": { fr: "Concours", en: "Concours (entrance exam)" },
    "ecoles.lex.concours": { fr: "Épreuve écrite compétitive d'admission, utilisée par les établissements à places limitées (universités publiques, IAI-Togo, certaines grandes écoles).", en: "A competitive written admission exam, used by institutions with limited places (public universities, IAI-Togo, some grandes écoles)." },
    "ecoles.lex.bepc": { fr: "Brevet d'Études du Premier Cycle : diplôme de fin de collège, parfois utilisé comme condition d'entrée pour un BT (ex. FORMATEC).", en: "Brevet d'Études du Premier Cycle: the end-of-middle-school diploma, sometimes required to enter a BT (e.g. FORMATEC)." },
    "ecoles.lex.iso": { fr: "Norme internationale de management de la qualité ; plusieurs écoles togolaises (FORMATEC, ESA Togo, ISM Adonaï) s'en prévalent comme gage de sérieux.", en: "International quality management standard; several Togolese schools (FORMATEC, ESA Togo, ISM Adonaï) cite it as a sign of reliability." },
    "ecoles.lex.uemoa": { fr: "Union Économique et Monétaire Ouest Africaine : les étudiants originaires des pays membres bénéficient parfois de frais réduits (ex. Université de Kara).", en: "Union Économique et Monétaire Ouest Africaine (West African Economic and Monetary Union, WAEMU): students from member countries sometimes pay reduced fees (e.g. University of Kara)." },
    "ecoles.lex.icdl": { fr: "International Computer Driving Licence : certification internationale de compétences bureautiques et numériques de base, utilisée par certains bootcamps (ex. Lomé Digital School).", en: "International Computer Driving Licence: an international certification of basic office and digital skills, used by some bootcamps (e.g. Lomé Digital School)." },
    "bourses.h.ucao": { fr: "UCAO-UUT : Génie Informatique", en: "UCAO-UUT: Computer Engineering" },
    "bourses.h.cadres": { fr: "École des Cadres", en: "School of Executives (École des Cadres)" },
    "bourses.h.kara": { fr: "Université de Kara", en: "University of Kara" },
    "bourses.link.dbs": { fr: "dbs.tg : Direction des Bourses et Stages", en: "dbs.tg: Scholarships and Internships Directorate" },
    "bourses.h.credit": { fr: "Crédit scolaire : Orabank Togo", en: "School loan: Orabank Togo" },
    "bourses.link.credit": { fr: "orabank.net : crédit scolaire", en: "orabank.net: school loan" },
    "bourses.h.pack": { fr: "Pack Étudiants : Orabank Togo", en: "Student pack: Orabank Togo" },
    "bourses.link.pack": { fr: "orabank.net : pack étudiants", en: "orabank.net: student pack" },
    "bourses.h.auf": { fr: "AUF : Agence Universitaire de la Francophonie", en: "AUF: Francophone University Association" },
    "bourses.h.uemoa": { fr: "Bourses d'Excellence UEMOA", en: "WAEMU Excellence Scholarships" },
    "bourses.h.france": { fr: "Bourses France Excellence (Campus France Togo)", en: "France Excellence Scholarships (Campus France Togo)" },
    "bourses.link.france": { fr: "tg.diplomatie.gouv.fr : appel 2026-2027", en: "tg.diplomatie.gouv.fr: 2026-2027 call" },
    "bourses.h.acan": { fr: "ACAN : Académie Numérique", en: "ACAN: Digital Academy" },
    "bourses.h.national": { fr: "Programme national IA, Programmation &amp; Anglais", en: "National AI, Programming &amp; English program" },
    "bourses.h.dclic": { fr: "D-CLIC : OIF", en: "D-CLIC: OIF" },
    // Noms d'organismes traduits (2026-11-08) : sigle gardé pour les reconnaître.
    "org.atd": { fr: "Agence Togo Digital (ATD)", en: "Togo Digital Agency (ATD)" },
    "org.tis": { fr: "Togolaises In Science (TIS)", en: "Togolese Women in Science (TIS)" },
    "org.c2p": { fr: "Code Premier Pas (C2P)", en: "Code First Steps (C2P)" },
    // Marques faites de mots français : traduites, nom d'origine entre parenthèses (2026-11-08).
    "brand.eti": { fr: "Emploi Togo Intérim", en: "Togo Interim Employment (Emploi Togo Intérim)" },
    "brand.optioncarriere": { fr: "Optioncarriere.tg", en: "Optioncarriere.tg (Career Option)" },
    "brand.jobrelais": { fr: "JobRelais", en: "JobRelais (Job Relay)" },
    "brand.zds": { fr: "Zeste de Savoir", en: "Zest of Knowledge (Zeste de Savoir)" },
    "brand.alsacreations": { fr: "Alsacréations", en: "Alsace Creations (Alsacréations)" },
    "stages.h.anpe": { fr: "ANPE : Agence Nationale Pour l'Emploi", en: "ANPE: National Employment Agency" },
    "stages.h.aggregators": { fr: "Agrégateurs internationaux (Indeed, Jooble)", en: "International aggregators (Indeed, Jooble)" },
    "stages.h.yas": { fr: "Yas Togo (ex-Togocom)", en: "Yas Togo (formerly Togocom)" },
    "stages.h.boad": { fr: "BOAD : Banque Ouest Africaine de Développement", en: "BOAD: West African Development Bank" },
    "stages.h.bceao": { fr: "BCEAO (agence de Lomé)", en: "BCEAO (Lomé branch)" },
    "stages.h.ancy": { fr: "ANCy : Agence Nationale de la Cybersécurité", en: "ANCy: National Cybersecurity Agency" },
    "stages.link.bceao": { fr: "bceao.int : stages 2027", en: "bceao.int: 2027 internships" },
    "stages.link.boa": { fr: "yop.l-frii.com (décembre 2026)", en: "yop.l-frii.com (December 2026)" },
    "stages.link.coris": { fr: "Carrière Coris Bank International", en: "Coris Bank International careers" },
    "stages.h.giz": { fr: "GIZ Togo : projet ProDigiT", en: "GIZ Togo: ProDigiT project" },
    "eco.h.tcc": { fr: "Tech Campus Clubs (TCC)", en: "Tech Campus Clubs (TCC)" },
    "eco.h.mlsa": { fr: "MSA Togo : Microsoft Student Ambassadors", en: "MSA Togo: Microsoft Student Ambassadors" },
    "eco.h.innovup": { fr: "INNOV'UP : FEFA Togo", en: "INNOV'UP: FEFA Togo" },
    "eco.djanta.contact": { fr: "contact@djantatechhub.gouv.tg : 656 Avenue de la Nouvelle Marché, Quartier des Étoiles, 01 BP 2274, Lomé - Togo", en: "contact@djantatechhub.gouv.tg: 656 Avenue de la Nouvelle Marché, Quartier des Étoiles, 01 BP 2274, Lomé, Togo" },
    "eco.h.togoailab": { fr: "Togo AI Lab (ex-Togo Data Lab)", en: "Togo AI Lab (formerly Togo Data Lab)" },
    "eco.h.osca": { fr: "OSCA Lomé : Open Source Community Africa", en: "OSCA Lomé: Open Source Community Africa" },
    "eco.h.funmooc": { fr: "FUN MOOC : France Université Numérique", en: "FUN MOOC: France Université Numérique" },
    "ecoles.bac.intro": { fr: "Un repère, pas une règle stricte : beaucoup d'écoles privées togolaises étudient chaque dossier au cas par cas, quelle que soit la série. Mais certaines filières (concours publics, cursus ingénieur) demandent une série précise.", en: "A guideline, not a strict rule: many Togolese private schools review each application case by case, whatever the series. But some programs (public entrance exams, engineering tracks) require a specific series." },
    "temoignages.source": { fr: "Source :", en: "Source:" },
    "temoignages.sources": { fr: "Sources :", en: "Sources:" },
    "eco.c1.st": { fr: "Rencontres régulières : web, mobile et cloud", en: "Regular meetups: web, mobile and cloud" },
    "eco.c2.st": { fr: "Développeurs Python, ateliers et rencontres chaque mois", en: "Python developers, monthly workshops and meetups" },
    "eco.c3.st": { fr: "IA : IndabaX Togo et olympiade des élèves (IOAI)", en: "AI: IndabaX Togo and the school olympiad (IOAI)" },
    "eco.c4.st": { fr: "Clubs tech étudiants dans 14 établissements du Togo", en: "Student tech clubs at 14 institutions in Togo" },
    "eco.c6.st": { fr: "Développeurs de 16 à 35 ans, depuis 2018", en: "Developers aged 16 to 35, since 2018" },
    "eco.c7.st": { fr: "Réseau de femmes en sciences et technologies, depuis 2025", en: "Network of women in science and technology, since 2025" },
    "eco.c8.st": { fr: "Développement avec l'IA, rencontres à Lomé de mars à août 2026", en: "Coding with AI, meetups in Lomé from March to August 2026" },
    "eco.c9.st": { fr: "Pour débuter en programmation, session en ligne chaque vendredi", en: "For programming beginners, live session every Friday" },
    "eco.c11.st": { fr: "Découverte des métiers de la tech pour les jeunes filles, Lomé", en: "Discovering tech careers for girls, Lomé" },
    "eco.c12.st": { fr: "Communauté autour du Bitcoin, Lomé", en: "Community around Bitcoin, Lomé" },
    "eco.c13.st": { fr: "Gouvernance de l'Internet, plus de 600 membres", en: "Internet governance, over 600 members" },
    "eco.c14.st": { fr: "Centre de formation à Lomé : audiovisuel, design, informatique", en: "Training center in Lomé: audiovisual, design, computing" },
    "eco.c16.st": { fr: "Technologies Microsoft, avec mentorat, pour les étudiants", en: "Microsoft technologies, with mentoring, for students" },
    "eco.c22.st": { fr: "Développeurs et créateurs basés à Kara", en: "Developers and creators based in Kara" },
    "eco.c24.st": { fr: "Rencontres de réseautage professionnel", en: "Professional networking meetups" },
    "eco.c25.st": { fr: "Femmes dans la tech, porté par GDG Lomé", en: "Women in tech, run by GDG Lomé" },
    "eco.c26.st": { fr: "École de programmation en ligne et gratuite", en: "Free online programming school" },
    "eco.c28.st": { fr: "ONG de formation aux sciences et à l'entrepreneuriat numérique", en: "NGO training in STEM and digital entrepreneurship" },
    "eco.e1.st": { fr: "Conférence annuelle de GDG Lomé", en: "GDG Lomé's annual conference" },
    "eco.e2.st": { fr: "Conférence Python nationale, dernière édition en août 2026", en: "National Python conference, last held in August 2026" },
    "eco.e3.st": { fr: "Formation numérique et mentorat à Kara, 1ʳᵉ édition en août 2026", en: "Digital training and mentoring in Kara, 1st edition in August 2026" },
    "eco.e4.st": { fr: "Change de ville chaque année, Kpalimé en août 2026", en: "Moves to a new city every year, Kpalimé in August 2026" },
    "eco.e5.st": { fr: "Startups et investisseurs, 1ʳᵉ édition en octobre 2025", en: "Startups and investors, 1st edition in October 2025" },
    "eco.e6.st": { fr: "Rencontre des communautés tech, dernière édition en juillet 2025", en: "Gathering of tech communities, last held in July 2025" },
    "eco.e7.st": { fr: "Conférence numérique de Lomé, 2ᵉ édition en août 2026", en: "Lomé's digital conference, 2nd edition in August 2026" },
    "eco.e8.st": { fr: "Grand salon technologique, 5ᵉ édition en juillet 2026", en: "Large technology fair, 5th edition in July 2026" },
    "eco.e9.st": { fr: "Concours national de cybersécurité, finale 2026 terminée", en: "National cybersecurity contest, 2026 final over" },
    "eco.e12.st": { fr: "Outils numériques pour la finance, septembre 2026", en: "Digital tools for finance, September 2026" },
    "eco.f1.st": { fr: "Programme public : formation, immersion et incubation", en: "Public program: training, immersion and incubation" },
    "eco.f2.st": { fr: "Réseau de femmes en sciences et technologies", en: "Network of women in science and technology" },
    "eco.f3.st": { fr: "Programme de Google, porté par GDG Lomé", en: "Google program, run by GDG Lomé" },
    "eco.f4.st": { fr: "Incubateur pour les femmes de 18 à 35 ans", en: "Incubator for women aged 18 to 35" },
    "eco.f5.st": { fr: "200 000 FCFA par an pour les étudiantes en informatique", en: "200,000 FCFA a year for female computing students" },
    "eco.f6.st": { fr: "Cours en ligne d'universités des Canaries", en: "Online courses from universities in the Canary Islands" },
    "eco.h1.st": { fr: "Hub public de Lomé : coworking, ateliers et incubation", en: "Public hub in Lomé: coworking, workshops and incubation" },
    "eco.h2.st": { fr: "Incubateur pour jeunes startups technologiques", en: "Incubator for young tech startups" },
    "eco.h3.st": { fr: "Formation au numérique et à l'entrepreneuriat", en: "Digital and entrepreneurship training" },
    "eco.h4.st": { fr: "Formations gratuites aux métiers du numérique", en: "Free training in digital careers" },
    "eco.h5.st": { fr: "Incubateur du FEFA Togo, actif depuis 2016", en: "FEFA Togo's incubator, active since 2016" },
    "eco.h6.st": { fr: "Incubateur public à Dapaong", en: "Public incubator in Dapaong" },
    "eco.h7.st": { fr: "Laboratoire de fabrication numérique à Lomé, depuis 2012", en: "Digital fabrication lab in Lomé, since 2012" },
    "eco.h8.st": { fr: "Incubateur public à Kara", en: "Public incubator in Kara" },
    "eco.h10.st": { fr: "Laboratoires et incubation à l'Université de Lomé", en: "Labs and incubation at the University of Lomé" },
    "eco.h11.st": { fr: "Du projet étudiant à l'entreprise, dans 10 universités", en: "From student project to business, at 10 universities" },
    "eco.h12.st": { fr: "École de code gratuite, sans condition de diplôme", en: "Free coding school, no diploma required" },
    "eco.h13.st": { fr: "Formations pratiques : IA, cybersécurité, électronique", en: "Hands-on training: AI, cybersecurity, electronics" },
    "eco.s1.st": { fr: "Petites annonces automobiles", en: "Car classifieds" },
    "eco.s2.st": { fr: "Lien entre écoles, familles et élèves", en: "Links schools, families and students" },
    "eco.s3.st": { fr: "Emballages en papier recyclé", en: "Recycled paper packaging" },
    "eco.s4.st": { fr: "Mise en relation des acteurs agricoles", en: "Connects players in agriculture" },
    "eco.s5.st": { fr: "Chocolat bio togolais", en: "Organic Togolese chocolate" },
    "eco.s6.st": { fr: "Santé des femmes et consultation en ligne", en: "Women's health and online consultations" },
    "eco.i1.st": { fr: "Numérise les services de l'administration", en: "Digitalizes government services" },
    "eco.i2.st": { fr: "Science des données et IA au service de l'État", en: "Data science and AI for public policy" },
    "eco.i3.st": { fr: "Pilote la stratégie numérique du pays", en: "Leads the country's digital strategy" },
    "eco.i4.st": { fr: "Collectif de startups togolaises", en: "Collective of Togolese startups" },
    "eco.i5.st": { fr: "Annuaire officiel des acteurs du numérique", en: "Official directory of digital players" },
    "eco.i6.st": { fr: "Logiciels libres : rencontres mensuelles et projets", en: "Open source: monthly meetups and projects" },
    "eco.i7.st": { fr: "Fibre optique, data center national et câble sous-marin", en: "Fiber optics, national data center and submarine cable" },
    "eco.i8.st": { fr: "Finance les projets des jeunes entrepreneurs", en: "Funds young entrepreneurs' projects" },
    "eco.cy1.st": { fr: "Autorité nationale de la cybersécurité", en: "National cybersecurity authority" },
    "eco.cy2.st": { fr: "Équipe de compétition, classée à l'international", en: "Competition team, ranked internationally" },
    "eco.cy3.st": { fr: "Centre national de réponse aux incidents", en: "National incident response center" },
    "eco.cy4.st": { fr: "Veille au respect de la loi sur les données personnelles", en: "Oversees compliance with the personal data law" },
    "eco.cy5.st": { fr: "Régulateur des télécoms et des postes", en: "Telecoms and postal regulator" },
    "eco.cy6.st": { fr: "La loi qui protège tes données personnelles", en: "The law that protects your personal data" },
    "eco.cy7.st": { fr: "Sécurise les systèmes d'information de l'État", en: "Secures the government's information systems" },
    "eco.cy8.st": { fr: "Premier sommet africain de chefs d'État sur le sujet", en: "First African heads-of-state summit on the topic" },
    "eco.cy9.st": { fr: "2ᵉ édition tenue en juillet 2026", en: "2nd edition held in July 2026" },
    "eco.cy10.st": { fr: "Sécurité des applications, soutien aux étudiants", en: "Application security, support for students" },
    "eco.r1.st": { fr: "Cours structurés, du web à la data", en: "Structured courses, from web to data" },
    "eco.r2.st": { fr: "La référence pour HTML, CSS et JavaScript", en: "The reference for HTML, CSS and JavaScript" },
    "eco.r3.st": { fr: "Parcours gratuits et certifiants, en anglais", en: "Free courses with certification, in English" },
    "eco.r4.st": { fr: "Tutoriels vidéo de développement web", en: "Web development video tutorials" },
    "eco.r5.st": { fr: "Forums et tutoriels de programmation", en: "Programming forums and tutorials" },
    "eco.r6.st": { fr: "Tutoriels gratuits, dont la programmation", en: "Free tutorials, including programming" },
    "eco.r7.st": { fr: "Tutoriels HTML, CSS et JavaScript", en: "HTML, CSS and JavaScript tutorials" },
    "eco.r8.st": { fr: "Plus de 550 cours gratuits en ligne", en: "Over 550 free online courses" },
    "eco.jump.aria": { fr: "Aller à une section", en: "Jump to a section" },
  };

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "fr";
  }

  function setLang(lang) {
    const changed = getLang() !== lang;
    localStorage.setItem(STORAGE_KEY, lang);
    applyLang(lang);
    // app.js reconstruit alors les contenus tirés de data.js (roadmaps,
    // écoles, dates, test d'orientation, recherche).
    if (changed) document.dispatchEvent(new CustomEvent("wiyao:langchange", { detail: { lang: lang } }));
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;

    // Un titre posé entre-temps par un autre script (nom d'une roadmap,
    // app.js) devient la référence : il ne doit pas être écrasé par le
    // titre générique de la page.
    if (titleFr === null || (document.title !== titleFr && document.title !== TITLES[titleFr])) {
      titleFr = document.title;
    }
    if (Object.prototype.hasOwnProperty.call(TITLES, titleFr)) {
      document.title = lang === "en" ? TITLES[titleFr] : titleFr;
    }

    document
      .querySelectorAll(".site-nav a[href], .footer-links-col a[href], .footer-legal-links a[href]")
      .forEach((el) => {
        const entry = BY_HREF[el.getAttribute("href")];
        if (entry) el.textContent = lang === "en" ? entry.en : entry.fr;
      });

    document.querySelectorAll(".nav-search-icon").forEach((el) => {
      el.setAttribute("aria-label", lang === "en" ? "Search" : "Recherche");
    });

    BY_SELECTOR.forEach(({ selector, fr, en }) => {
      document.querySelectorAll(selector).forEach((el) => {
        el.textContent = lang === "en" ? en : fr;
      });
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const entry = PAGE_CONTENT[el.dataset.i18nPlaceholder];
      if (entry) el.setAttribute("placeholder", lang === "en" ? entry.en : entry.fr);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      const entry = PAGE_CONTENT[el.dataset.i18nAriaLabel];
      if (entry) el.setAttribute("aria-label", lang === "en" ? entry.en : entry.fr);
    });

    document.querySelectorAll("[data-i18n-key]").forEach((el) => {
      const entry = PAGE_CONTENT[el.dataset.i18nKey];
      if (entry) el.innerHTML = lang === "en" ? entry.en : entry.fr;
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });
  }

  function initLangSwitch() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
  }

  // Pour les contenus chargés après coup (fenêtre « Informations légales »).
  window.wiyaoApplyLang = () => applyLang(getLang());

  // Pour la recherche (app.js) : texte d'une clé dans une langue donnée, car
  // les pages qu'elle lit par fetch arrivent en français.
  window.wiyaoText = (key, lang) => {
    const entry = PAGE_CONTENT[key];
    return entry ? entry[lang === "en" ? "en" : "fr"] : null;
  };

  // En anglais, la page est traduite dès maintenant : ce script est le
  // premier de la fin de page, tout le HTML est déjà là. lang-boot.js l'a
  // masquée en attendant ; on la révèle (2026-11-10). La passe de
  // DOMContentLoaded traduit ensuite ce que les autres scripts ont ajouté.
  if (getLang() === "en") applyLang("en");
  document.documentElement.classList.remove("i18n-pending");

  document.addEventListener("DOMContentLoaded", () => {
    initLangSwitch();
    applyLang(getLang());
  });
})();
