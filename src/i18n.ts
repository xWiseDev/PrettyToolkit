import { apps, categories, type App, type Category, type Faq, type Feature, type PrivacySection } from './data/apps';

export const locales = ['en', 'fr', 'es', 'de'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export const localeLabels: Record<Locale, string> = {
  en: 'English',
  fr: 'Francais',
  es: 'Espanol',
  de: 'Deutsch',
};

export const localeShortLabels: Record<Locale, string> = {
  en: 'EN',
  fr: 'FR',
  es: 'ES',
  de: 'DE',
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && locales.includes(value as Locale);
}

export function localizedPath(locale: Locale, path = '/'): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (locale === defaultLocale) return cleanPath;
  if (cleanPath === '/') return `/${locale}/`;
  return `/${locale}${cleanPath}`;
}

export function localizedAppPath(locale: Locale, slug: string): string {
  return localizedPath(locale, `/${slug}`);
}

export function localizedPrivacyPath(locale: Locale, slug?: string): string {
  return localizedPath(locale, slug ? `/${slug}/privacy` : '/privacy');
}

export function localizedAlternates(path: string): Record<Locale, string> {
  return Object.fromEntries(locales.map((locale) => [locale, localizedPath(locale, path)])) as Record<Locale, string>;
}

export const categoryLabels: Record<Locale, Record<Category, string>> = {
  en: categories,
  fr: {
    scanning: 'Scan',
    productivity: 'Productivite',
    wellness: 'Bien-etre',
    lifestyle: 'Art de vivre',
    'daily-tools': 'Outils du quotidien',
  },
  es: {
    scanning: 'Escaneo',
    productivity: 'Productividad',
    wellness: 'Bienestar',
    lifestyle: 'Estilo de vida',
    'daily-tools': 'Herramientas diarias',
  },
  de: {
    scanning: 'Scannen',
    productivity: 'Produktivitaet',
    wellness: 'Wohlbefinden',
    lifestyle: 'Alltag',
    'daily-tools': 'Alltagswerkzeuge',
  },
};

export const ui = {
  en: {
    nav: { apps: 'Apps', blog: 'Blog', about: 'About', support: 'Support', privacy: 'Privacy', terms: 'Terms' },
    brand: {
      tagline: 'Everyday apps, unexpectedly beautiful.',
      organizationDescription: 'A curated collection of premium utility apps designed with intention.',
      supportContactType: 'customer support',
      trust: ['Crafted with care', 'Offline-first', 'Private by design'],
    },
    appCard: { view: 'View app', comingSoon: 'Coming Soon' },
    placeholder: {
      title: 'More coming soon',
      eyebrow: 'Coming Soon',
      copy: 'New tools are being crafted quietly. Same warmth, same care, no spoilers yet.',
    },
    appPage: {
      comingSoon: 'Coming Soon to the App Store',
      categorySuffix: 'app for iPhone',
      featuresLabel: (name: string) => `${name} features`,
      capabilitiesHeading: (name: string) => `What can you do with ${name}?`,
      capabilitiesIntro: (name: string) =>
        `${name} is built for quick, focused utility on iPhone. These are the core things it helps you do, without clutter or extra setup.`,
      gallery: 'See it in action.',
      faq: 'Questions? Answers.',
      downloadHeading: (name: string) => `Ready to try ${name}?`,
      crossPromoHeading: 'More from Pretty Toolkit',
      crossPromoSubtitle: 'More apps are on the way.',
      screenshotAlt: (name: string, index: number) => `${name} screenshot ${index}`,
      appIconAlt: (name: string) => `${name} app icon`,
      softwareCategory: 'UtilitiesApplication',
    },
    home: {
      title: 'Pretty Toolkit - Aesthetic Utility Apps for iPhone',
      description:
        'Pretty Toolkit is a curated collection of premium iOS utility apps designed with intention. Everyday tools, unexpectedly beautiful. Download Sincefy and Luxira, and discover Sopora, logfd, BPIVY, Raheva, and Postivo.',
      heroSubtitle: 'Your phone deserves better tools.',
      heroCta: 'Explore the apps',
      introHeading: 'What is Pretty Toolkit?',
      introBody:
        'Pretty Toolkit is a curated collection of premium utility apps for iPhone. We take the tools you reach for every day — scanners, countdowns, journals, organizers — and rebuild them from the ground up with care, clarity, and warmth.',
      introBody2:
        'Every app in the collection is built with the same philosophy: no clutter, offline-first functionality, and full accessibility support including VoiceOver and Dynamic Type. We believe utility apps deserve the same level of polish as the apps you show off to your friends.',
      spotlightFeatures: 'Home screen, lock screen, and StandBy countdowns for the moments you want to keep close.',
      collectionHeading: 'Our Collection',
      brandHeading: 'Everyday tools deserve extraordinary design.',
      brandCopy1:
        'Every app in our collection is crafted with intention — because the details matter. The rounded corners, the haptic feedback, the way a screen transitions. These are the things that turn a utility into something you actually enjoy using.',
      brandCopy2:
        "We sweat the small stuff so you don't have to think about it. You just open the app, do what you came to do, and move on — with a little more joy than you expected.",
      values: [
        {
          title: 'Privacy by default',
          copy: 'Your data stays on your device. No accounts, no cross-app tracking. When an app uses anonymous diagnostics or analytics, it is disclosed clearly and never includes your personal content.',
        },
        {
          title: 'Accessible to everyone',
          copy: 'Full VoiceOver support, Dynamic Type, and haptic feedback in every app. Great design means everyone can use it, regardless of how they interact with their iPhone.',
        },
        {
          title: 'Offline-first',
          copy: 'Every app works without a connection. Your content stays on your device and stays available, whether or not you have signal.',
        },
      ],
      websiteSchemaDescription: 'A curated collection of premium iOS utility apps designed with intention.',
      itemListName: 'Pretty Toolkit app collection',
    },
    about: {
      title: 'About - Pretty Toolkit',
      description:
        'Pretty Toolkit crafts premium iOS utility apps designed with intention. Beautiful, thoughtful tools for everyday tasks - no clutter, no compromise.',
      heading: 'About Pretty Toolkit',
      story: 'We craft apps that are as beautiful as they are useful.',
      body1:
        'Pretty Toolkit is a small, independent studio building premium utility apps for iPhone. We take the everyday tools most people settle for — scanners, converters, organizers — and redesign them from scratch with the care and polish they deserve.',
      body2:
        "We believe your utility apps should feel just as considered as the rest of your phone. That means no clutter, no dark patterns — just clean, purposeful design that respects your time and your privacy.",
      approachHeading: 'How we build',
      approach1:
        'Every app starts with a simple question: what would this tool look like if someone actually cared? We obsess over the details — the transitions, the typography, the way a button feels when you tap it. We test with real people, iterate until it is right, and only ship when we are proud of every screen.',
      approach2:
        "Our apps are built offline-first, so they work without an internet connection. Your personal content stays on your device — we don't sell it or use it for cross-app tracking. Every app includes full accessibility support with VoiceOver, Dynamic Type, and haptic feedback, because great tools should work for everyone.",
      principles: [
        ['Intentional Design', 'Every detail earns its place. From the whitespace to the micro-interactions, nothing is accidental. We design with purpose so the app stays out of your way and lets you focus on what you came to do.'],
        ['Warmth First', 'Technology should feel welcoming, not sterile. Our apps use warm color palettes, smooth animations, and friendly copy — because even a barcode scanner can make you smile.'],
        ['Refined Simplicity', "We strip away everything that doesn't serve you. No feature bloat, no settings buried five menus deep. What remains is polished until it shines — fewer features, done better."],
      ],
      appsHeading: "What we've built so far",
      appsIntro: 'Our public apps follow the same principles: premium design, privacy by default, and accessibility for everyone.',
      more: "More apps are on the way. Each one will stay focused, private, and made with care.",
    },
    support: {
      title: 'Support - Pretty Toolkit',
      description: 'Get help with Pretty Toolkit apps. Contact us, manage subscriptions, and find answers to common questions.',
      heading: 'Support',
      subtitle: "We're here to help. Find answers below or reach out directly.",
      contactHeading: 'How do I contact Pretty Toolkit support?',
      contactCopy: 'For questions, feedback, or issues, use the support email button below.',
      contactAction: 'Email support',
      faqHeading: 'Frequently Asked Questions',
      schemaDescription: 'Support page for Pretty Toolkit iPhone apps, subscriptions, refunds, privacy, and troubleshooting.',
      faqs: [
        ['How do I cancel my subscription?', 'Open the Settings app on your iPhone, tap your name at the top, then tap Subscriptions. Find the Pretty Toolkit app and tap Cancel Subscription.'],
        ['How do I restore my purchases?', "Open the app and go to Settings or the premium section. Tap Restore Purchases. Make sure you're signed in with the same Apple ID used for the original purchase."],
        ['Can I get a refund?', 'Refunds for App Store purchases are handled by Apple. Visit reportaproblem.apple.com to request a refund.'],
        ["The app isn't working correctly. What should I do?", "Try closing and reopening the app, or restarting your device. Make sure you're running the latest version from the App Store. If the issue persists, use the support email button above with a description of the problem."],
        ['Is my data private?', "Yes. All app data is stored locally on your device. We don't upload personal data to external servers. Read our full Privacy Policy for details."],
      ],
    },
    privacy: {
      title: 'Privacy Policy - Pretty Toolkit',
      description: 'Privacy policy for Pretty Toolkit and all our iOS applications.',
      heading: 'Privacy Policy',
      updated: 'Last updated: March 2026',
      intro:
        'This is the general privacy policy for Pretty Toolkit ("we", "us", or "our"). Each app also has its own detailed privacy policy covering app-specific data practices.',
      appPolicies: 'App Privacy Policies',
      appPolicyLabel: (name: string) => `${name} Privacy Policy`,
      sections: [
        ['General Principles', 'All Pretty Toolkit apps are designed with privacy in mind. We believe your data belongs to you. Our apps store data locally whenever possible and collect only minimal, anonymous analytics to improve the experience.'],
        ['Information We Collect', 'Across our apps, we may collect anonymous usage analytics: aggregated, non-identifiable data about feature usage to help us improve our apps. We do not collect, store, or share personal information unless explicitly stated in an app-specific privacy policy.'],
        ['Data Storage', 'All app data is stored locally on your device. We do not upload your personal data to external servers.'],
        ['Third-Party Services', "Our apps may use Apple's frameworks and services, such as StoreKit for subscriptions or device frameworks for app features. We do not integrate third-party tracking SDKs."],
        ['Subscriptions', 'Some apps offer optional subscriptions managed through the Apple App Store. Payment processing is handled entirely by Apple. We do not have access to your payment information.'],
        ["Children's Privacy", 'Our apps are not directed at children under 13. We do not knowingly collect personal information from children.'],
        ['Changes to This Policy', 'We may update this policy from time to time. Changes will be posted on this page with an updated revision date.'],
        ['Contact', 'If you have questions about this privacy policy, please contact us through our support page.'],
      ],
      generalLink: 'Pretty Toolkit Privacy Policy',
      appFooter: (name: string) => `This policy applies specifically to ${name}. For our general company privacy policy, see`,
      appTitle: (name: string) => `Privacy Policy - ${name} | Pretty Toolkit`,
      appDescription: (name: string) => `Privacy policy for ${name} by Pretty Toolkit.`,
      appHeading: (name: string) => `${name} Privacy Policy`,
      lastUpdated: (date: string) => `Last updated: ${date}`,
    },
  },
  fr: {
    nav: { apps: 'Apps', blog: 'Blog', about: 'A propos', support: 'Support', privacy: 'Confidentialite', terms: 'Conditions' },
    brand: {
      tagline: 'Des apps du quotidien, etonnement belles.',
      organizationDescription: 'Une collection choisie d apps utilitaires premium, pensees avec soin.',
      supportContactType: 'support client',
      trust: ['Fait avec soin', 'Hors ligne', 'Prive par design'],
    },
    appCard: { view: 'Voir l app', comingSoon: 'Bientot' },
    placeholder: {
      title: 'D autres apps arrivent',
      eyebrow: 'Bientot',
      copy: 'De nouveaux outils se preparent doucement. Meme chaleur, meme soin, sans devoiler la suite.',
    },
    appPage: {
      comingSoon: 'Bientot sur l App Store',
      categorySuffix: 'pour iPhone',
      featuresLabel: (name: string) => `Fonctionnalites ${name}`,
      capabilitiesHeading: (name: string) => `Que pouvez-vous faire avec ${name} ?`,
      capabilitiesIntro: (name: string) =>
        `${name} est concue pour un usage rapide et clair sur iPhone. Voici ce qu elle vous aide a faire, sans bruit ni configuration lourde.`,
      gallery: 'Voyez l app en action.',
      faq: 'Questions ? Reponses.',
      downloadHeading: (name: string) => `Pret a essayer ${name} ?`,
      crossPromoHeading: 'Plus de Pretty Toolkit',
      crossPromoSubtitle: 'D autres apps arrivent.',
      screenshotAlt: (name: string, index: number) => `Capture d ecran ${index} de ${name}`,
      appIconAlt: (name: string) => `Icone de l app ${name}`,
      softwareCategory: 'UtilitiesApplication',
    },
    home: {
      title: 'Pretty Toolkit - Apps utilitaires esthetiques pour iPhone',
      description:
        'Pretty Toolkit est une collection d apps iOS premium concues avec soin. Des outils du quotidien, etonnement beaux. Decouvrez Sincefy, Luxira, Sopora, logfd, BPIVY, Raheva et Postivo.',
      heroSubtitle: 'Votre iPhone merite de meilleurs outils.',
      heroCta: 'Explorer les apps',
      introHeading: 'Qu est-ce que Pretty Toolkit ?',
      introBody:
        'Pretty Toolkit est une collection d apps utilitaires premium pour iPhone. Nous reprenons les outils du quotidien — scanners, comptes a rebours, journaux, organisateurs — et les reconstruisons avec clarte, chaleur et attention.',
      introBody2:
        'Chaque app suit la meme philosophie : pas de surcharge, un fonctionnement hors ligne et une accessibilite soignee avec VoiceOver et Dynamic Type.',
      spotlightFeatures: 'Des comptes a rebours pour l ecran d accueil, l ecran verrouille et StandBy.',
      collectionHeading: 'Notre collection',
      brandHeading: 'Les outils du quotidien meritent un design exceptionnel.',
      brandCopy1:
        'Chaque app est creee avec intention. Les coins arrondis, le retour haptique, les transitions : ce sont ces details qui transforment un utilitaire en app agreable.',
      brandCopy2:
        'Nous soignons les petites choses pour que vous n ayez pas a y penser. Ouvrez l app, faites ce que vous aviez a faire, et repartez avec un peu plus de plaisir.',
      values: [
        { title: 'Confidentialite par defaut', copy: 'Vos donnees restent sur votre appareil. Pas de comptes forces, pas de suivi entre apps.' },
        { title: 'Accessible a tous', copy: 'VoiceOver, Dynamic Type et retours haptiques sont pris en compte dans chaque app.' },
        { title: 'Hors ligne d abord', copy: 'Chaque app fonctionne sans connexion. Vos contenus restent sur votre appareil, disponibles a tout moment.' },
      ],
      websiteSchemaDescription: 'Une collection choisie d apps iOS premium concues avec soin.',
      itemListName: 'Collection d apps Pretty Toolkit',
    },
    about: {
      title: 'A propos - Pretty Toolkit',
      description: 'Pretty Toolkit cree des apps utilitaires iOS premium, belles, simples et respectueuses.',
      heading: 'A propos de Pretty Toolkit',
      story: 'Nous creons des apps aussi belles qu utiles.',
      body1:
        'Pretty Toolkit est un petit studio independant qui construit des apps utilitaires premium pour iPhone. Nous reprenons les outils que l on accepte souvent par defaut et les redessinons avec soin.',
      body2:
        'Vos apps utilitaires devraient etre aussi soignees que le reste de votre telephone : sans encombrement, sans pieges.',
      approachHeading: 'Notre facon de construire',
      approach1:
        'Chaque app commence par une question simple : a quoi ressemblerait cet outil si quelqu un s en souciait vraiment ? Nous peaufinons les details et ne publions que lorsque chaque ecran nous rend fiers.',
      approach2:
        'Nos apps sont pensees hors ligne. Vos contenus restent sur votre appareil et chaque app prend en charge l accessibilite essentielle.',
      principles: [
        ['Design intentionnel', 'Chaque detail doit meriter sa place. Rien n est la par hasard.'],
        ['Chaleur d abord', 'La technologie peut etre accueillante. Nos apps utilisent des palettes douces, des animations fluides et une voix simple.'],
        ['Simplicite raffinee', 'Moins de bruit, moins de menus caches, plus de soin dans ce qui reste.'],
      ],
      appsHeading: 'Ce que nous avons deja construit',
      appsIntro: 'Nos apps publiques suivent les memes principes : design premium, confidentialite par defaut et accessibilite.',
      more: 'D autres apps arrivent, toujours simples, privees et soigneusement concues.',
    },
    support: {
      title: 'Support - Pretty Toolkit',
      description: 'Obtenez de l aide pour les apps Pretty Toolkit, les abonnements, les remboursements et la confidentialite.',
      heading: 'Support',
      subtitle: 'Nous sommes la pour aider. Consultez les reponses ou contactez-nous directement.',
      contactHeading: 'Comment contacter le support Pretty Toolkit ?',
      contactCopy: 'Pour une question, un retour ou un probleme, utilisez le bouton email ci-dessous.',
      contactAction: 'Contacter le support',
      faqHeading: 'Questions frequentes',
      schemaDescription: 'Page de support pour les apps iPhone Pretty Toolkit.',
      faqs: [
        ['Comment annuler mon abonnement ?', 'Ouvrez Reglages sur votre iPhone, touchez votre nom, puis Abonnements. Selectionnez l app Pretty Toolkit et touchez Annuler l abonnement.'],
        ['Comment restaurer mes achats ?', 'Ouvrez l app, allez dans les reglages ou la section premium, puis touchez Restaurer les achats. Utilisez le meme identifiant Apple.'],
        ['Puis-je obtenir un remboursement ?', 'Les remboursements de l App Store sont geres par Apple. Rendez-vous sur reportaproblem.apple.com.'],
        ['L app ne fonctionne pas correctement. Que faire ?', 'Essayez de fermer puis rouvrir l app, ou de redemarrer votre appareil. Verifiez que vous utilisez la derniere version.'],
        ['Mes donnees sont-elles privees ?', 'Oui. Les donnees des apps sont stockees localement sur votre appareil. Consultez notre politique de confidentialite pour plus de details.'],
      ],
    },
    privacy: {
      title: 'Politique de confidentialite - Pretty Toolkit',
      description: 'Politique de confidentialite de Pretty Toolkit et de ses apps iOS.',
      heading: 'Politique de confidentialite',
      updated: 'Derniere mise a jour : mars 2026',
      intro:
        'Cette politique generale explique comment Pretty Toolkit protege vos donnees. Chaque app dispose aussi d une politique specifique.',
      appPolicies: 'Politiques de confidentialite des apps',
      appPolicyLabel: (name: string) => `Politique de confidentialite ${name}`,
      sections: [
        ['Principes generaux', 'Les apps Pretty Toolkit sont concues avec la confidentialite au centre. Vos donnees vous appartiennent et restent localement lorsque c est possible.'],
        ['Informations collectees', 'Nous pouvons collecter des statistiques anonymes et agregees sur l utilisation des fonctionnalites afin d ameliorer les apps.'],
        ['Stockage des donnees', 'Les donnees des apps sont stockees localement sur votre appareil. Nous n envoyons pas vos donnees personnelles vers des serveurs externes.'],
        ['Services tiers', 'Nos apps peuvent utiliser des frameworks Apple, comme StoreKit. Nous n integrons pas de SDK de suivi tiers.'],
        ['Abonnements', 'Certains apps proposent des abonnements optionnels geres par l App Store. Apple traite les paiements.'],
        ['Confidentialite des enfants', 'Nos apps ne s adressent pas aux enfants de moins de 13 ans.'],
        ['Modifications', 'Nous pouvons mettre cette politique a jour. Les changements seront publies sur cette page.'],
        ['Contact', 'Pour toute question, contactez-nous via la page support.'],
      ],
      generalLink: 'Politique de confidentialite Pretty Toolkit',
      appFooter: (name: string) => `Cette politique s applique specifiquement a ${name}. Pour la politique generale, consultez`,
      appTitle: (name: string) => `Politique de confidentialite - ${name} | Pretty Toolkit`,
      appDescription: (name: string) => `Politique de confidentialite de ${name} par Pretty Toolkit.`,
      appHeading: (name: string) => `Politique de confidentialite ${name}`,
      lastUpdated: (date: string) => `Derniere mise a jour : ${date}`,
    },
  },
  es: {
    nav: { apps: 'Apps', blog: 'Blog', about: 'Acerca de', support: 'Soporte', privacy: 'Privacidad', terms: 'Terminos' },
    brand: {
      tagline: 'Apps cotidianas, inesperadamente bonitas.',
      organizationDescription: 'Una coleccion cuidada de apps utilitarias premium, disenadas con intencion.',
      supportContactType: 'soporte al cliente',
      trust: ['Hecho con cuidado', 'Primero offline', 'Privada por diseno'],
    },
    appCard: { view: 'Ver app', comingSoon: 'Proximamente' },
    placeholder: {
      title: 'Mas apps en camino',
      eyebrow: 'Proximamente',
      copy: 'Nuevas herramientas se estan creando con calma. La misma calidez, el mismo cuidado, sin revelar sorpresas.',
    },
    appPage: {
      comingSoon: 'Proximamente en App Store',
      categorySuffix: 'para iPhone',
      featuresLabel: (name: string) => `Funciones de ${name}`,
      capabilitiesHeading: (name: string) => `Que puedes hacer con ${name}?`,
      capabilitiesIntro: (name: string) =>
        `${name} esta pensada para una utilidad rapida y clara en iPhone. Estas son sus funciones principales, sin desorden ni configuracion pesada.`,
      gallery: 'Mira como funciona.',
      faq: 'Preguntas y respuestas.',
      downloadHeading: (name: string) => `Listo para probar ${name}?`,
      crossPromoHeading: 'Mas de Pretty Toolkit',
      crossPromoSubtitle: 'Hay mas apps en camino.',
      screenshotAlt: (name: string, index: number) => `Captura ${index} de ${name}`,
      appIconAlt: (name: string) => `Icono de la app ${name}`,
      softwareCategory: 'UtilitiesApplication',
    },
    home: {
      title: 'Pretty Toolkit - Apps utilitarias esteticas para iPhone',
      description:
        'Pretty Toolkit es una coleccion de apps iOS premium disenadas con intencion. Descubre Sincefy, Luxira, Sopora, logfd, BPIVY, Raheva y Postivo.',
      heroSubtitle: 'Tu iPhone merece mejores herramientas.',
      heroCta: 'Explorar las apps',
      introHeading: 'Que es Pretty Toolkit?',
      introBody:
        'Pretty Toolkit es una coleccion de apps utilitarias premium para iPhone. Tomamos herramientas diarias — escaneres, cuentas regresivas, diarios y organizadores — y las reconstruimos con claridad y calidez.',
      introBody2:
        'Cada app comparte la misma filosofia: sin ruido, funcionamiento offline y accesibilidad con VoiceOver y Dynamic Type.',
      spotlightFeatures: 'Cuentas regresivas para pantalla de inicio, pantalla bloqueada y StandBy.',
      collectionHeading: 'Nuestra coleccion',
      brandHeading: 'Las herramientas diarias merecen un diseno extraordinario.',
      brandCopy1:
        'Cada app esta creada con intencion. Las esquinas, la respuesta haptica y las transiciones convierten una utilidad en algo agradable.',
      brandCopy2:
        'Cuidamos los detalles para que tu solo abras la app, hagas lo que viniste a hacer y sigas con un poco mas de alegria.',
      values: [
        { title: 'Privacidad por defecto', copy: 'Tus datos se quedan en tu dispositivo. Sin cuentas forzadas y sin seguimiento entre apps.' },
        { title: 'Accesible para todos', copy: 'VoiceOver, Dynamic Type y respuesta haptica estan presentes en cada app.' },
        { title: 'Primero sin conexion', copy: 'Cada app funciona sin conexion. Tu contenido se queda en tu dispositivo, disponible cuando lo necesites.' },
      ],
      websiteSchemaDescription: 'Una coleccion cuidada de apps iOS premium disenadas con intencion.',
      itemListName: 'Coleccion de apps Pretty Toolkit',
    },
    about: {
      title: 'Acerca de - Pretty Toolkit',
      description: 'Pretty Toolkit crea apps utilitarias premium para iOS con diseno, claridad y privacidad.',
      heading: 'Acerca de Pretty Toolkit',
      story: 'Creamos apps tan bonitas como utiles.',
      body1:
        'Pretty Toolkit es un pequeno estudio independiente que crea apps utilitarias premium para iPhone. Redisenamos herramientas comunes con el cuidado que merecen.',
      body2: 'Tus apps utilitarias tambien deberian sentirse cuidadas: sin desorden y sin patrones oscuros.',
      approachHeading: 'Como construimos',
      approach1:
        'Cada app empieza con una pregunta simple: como seria esta herramienta si alguien realmente la cuidara? Pulimos los detalles hasta estar orgullosos de cada pantalla.',
      approach2:
        'Nuestras apps funcionan primero sin conexion. Tu contenido se queda en tu dispositivo y cada app incluye soporte de accesibilidad esencial.',
      principles: [
        ['Diseno intencional', 'Cada detalle tiene que ganarse su lugar.'],
        ['Calidez primero', 'La tecnologia puede sentirse amable, con colores suaves, animaciones fluidas y texto claro.'],
        ['Simplicidad refinada', 'Menos ruido, menos menus ocultos y mas cuidado en lo que queda.'],
      ],
      appsHeading: 'Lo que hemos creado',
      appsIntro: 'Nuestras apps publicas siguen los mismos principios: diseno premium, privacidad por defecto y accesibilidad.',
      more: 'Hay mas apps en camino, siempre simples, privadas y hechas con cuidado.',
    },
    support: {
      title: 'Soporte - Pretty Toolkit',
      description: 'Ayuda para apps Pretty Toolkit, suscripciones, reembolsos, privacidad y problemas comunes.',
      heading: 'Soporte',
      subtitle: 'Estamos aqui para ayudar. Revisa las respuestas o escribenos directamente.',
      contactHeading: 'Como contacto con soporte de Pretty Toolkit?',
      contactCopy: 'Para preguntas, comentarios o problemas, usa el boton de email de abajo.',
      contactAction: 'Escribir a soporte',
      faqHeading: 'Preguntas frecuentes',
      schemaDescription: 'Pagina de soporte para las apps de iPhone de Pretty Toolkit.',
      faqs: [
        ['Como cancelo mi suscripcion?', 'Abre Ajustes en tu iPhone, toca tu nombre y luego Suscripciones. Busca la app Pretty Toolkit y toca Cancelar suscripcion.'],
        ['Como restauro mis compras?', 'Abre la app, ve a Ajustes o a la seccion premium y toca Restaurar compras. Usa el mismo Apple ID.'],
        ['Puedo pedir un reembolso?', 'Apple gestiona los reembolsos del App Store. Visita reportaproblem.apple.com.'],
        ['La app no funciona bien. Que hago?', 'Cierra y vuelve a abrir la app, reinicia tu dispositivo y verifica que tengas la ultima version.'],
        ['Mis datos son privados?', 'Si. Los datos se guardan localmente en tu dispositivo. Lee nuestra politica de privacidad para mas detalles.'],
      ],
    },
    privacy: {
      title: 'Politica de privacidad - Pretty Toolkit',
      description: 'Politica de privacidad de Pretty Toolkit y sus apps iOS.',
      heading: 'Politica de privacidad',
      updated: 'Ultima actualizacion: marzo de 2026',
      intro: 'Esta politica general explica como Pretty Toolkit protege tus datos. Cada app tambien tiene una politica especifica.',
      appPolicies: 'Politicas de privacidad de las apps',
      appPolicyLabel: (name: string) => `Politica de privacidad de ${name}`,
      sections: [
        ['Principios generales', 'Las apps Pretty Toolkit estan disenadas con privacidad desde el inicio. Tus datos te pertenecen.'],
        ['Informacion que recopilamos', 'Podemos recopilar analiticas anonimas y agregadas sobre uso de funciones para mejorar las apps.'],
        ['Almacenamiento de datos', 'Los datos de las apps se guardan localmente en tu dispositivo.'],
        ['Servicios de terceros', 'Nuestras apps pueden usar frameworks de Apple como StoreKit. No integramos SDKs de seguimiento.'],
        ['Suscripciones', 'Algunas apps ofrecen suscripciones opcionales gestionadas por App Store. Apple procesa los pagos.'],
        ['Privacidad infantil', 'Nuestras apps no estan dirigidas a menores de 13 anos.'],
        ['Cambios en esta politica', 'Podemos actualizar esta politica. Los cambios apareceran en esta pagina.'],
        ['Contacto', 'Si tienes preguntas, contactanos desde la pagina de soporte.'],
      ],
      generalLink: 'Politica de privacidad de Pretty Toolkit',
      appFooter: (name: string) => `Esta politica aplica especificamente a ${name}. Para la politica general, consulta`,
      appTitle: (name: string) => `Politica de privacidad - ${name} | Pretty Toolkit`,
      appDescription: (name: string) => `Politica de privacidad de ${name} por Pretty Toolkit.`,
      appHeading: (name: string) => `Politica de privacidad de ${name}`,
      lastUpdated: (date: string) => `Ultima actualizacion: ${date}`,
    },
  },
  de: {
    nav: { apps: 'Apps', blog: 'Blog', about: 'Uber uns', support: 'Support', privacy: 'Datenschutz', terms: 'Bedingungen' },
    brand: {
      tagline: 'Alltagsapps, unerwartet schoen.',
      organizationDescription: 'Eine kuratierte Sammlung hochwertiger Utility-Apps, bewusst gestaltet.',
      supportContactType: 'Kundensupport',
      trust: ['Mit Sorgfalt gemacht', 'Offline zuerst', 'Privat gestaltet'],
    },
    appCard: { view: 'App ansehen', comingSoon: 'Demnaechst' },
    placeholder: {
      title: 'Mehr kommt bald',
      eyebrow: 'Demnaechst',
      copy: 'Neue Werkzeuge entstehen leise im Hintergrund. Gleiche Waerme, gleiche Sorgfalt, noch keine Spoiler.',
    },
    appPage: {
      comingSoon: 'Demnaechst im App Store',
      categorySuffix: 'fuer iPhone',
      featuresLabel: (name: string) => `${name} Funktionen`,
      capabilitiesHeading: (name: string) => `Was kannst du mit ${name} tun?`,
      capabilitiesIntro: (name: string) =>
        `${name} ist fuer schnelle, klare Nutzung auf dem iPhone gebaut. Das sind die wichtigsten Dinge, die dir die App ohne Ballast erleichtert.`,
      gallery: 'So sieht es aus.',
      faq: 'Fragen? Antworten.',
      downloadHeading: (name: string) => `Bereit fuer ${name}?`,
      crossPromoHeading: 'Mehr von Pretty Toolkit',
      crossPromoSubtitle: 'Weitere Apps sind unterwegs.',
      screenshotAlt: (name: string, index: number) => `${name} Screenshot ${index}`,
      appIconAlt: (name: string) => `${name} App-Icon`,
      softwareCategory: 'UtilitiesApplication',
    },
    home: {
      title: 'Pretty Toolkit - Aesthetische Utility-Apps fuer iPhone',
      description:
        'Pretty Toolkit ist eine kuratierte Sammlung hochwertiger iOS-Apps. Entdecke Sincefy, Luxira, Sopora, logfd, BPIVY, Raheva und Postivo.',
      heroSubtitle: 'Dein iPhone verdient bessere Werkzeuge.',
      heroCta: 'Apps entdecken',
      introHeading: 'Was ist Pretty Toolkit?',
      introBody:
        'Pretty Toolkit ist eine Sammlung hochwertiger Utility-Apps fuer iPhone. Wir nehmen taegliche Werkzeuge — Scanner, Countdown-Apps, Journale und Organizer — und bauen sie mit Klarheit und Waerme neu.',
      introBody2:
        'Jede App folgt derselben Idee: kein Durcheinander, offline nutzbar und mit Accessibility-Unterstuetzung wie VoiceOver und Dynamic Type.',
      spotlightFeatures: 'Countdowns fuer Home Screen, Lock Screen und StandBy.',
      collectionHeading: 'Unsere Sammlung',
      brandHeading: 'Alltagswerkzeuge verdienen aussergewoehnliches Design.',
      brandCopy1:
        'Jede App wird bewusst gestaltet. Abgerundete Ecken, Haptik und Uebergaenge machen aus einem Werkzeug etwas, das man gern benutzt.',
      brandCopy2:
        'Wir kuemmern uns um die Details, damit du einfach oeffnest, erledigst und mit etwas mehr Freude weitermachst.',
      values: [
        { title: 'Datenschutz von Anfang an', copy: 'Deine Daten bleiben auf deinem Geraet. Keine erzwungenen Konten, kein app-uebergreifendes Tracking.' },
        { title: 'Zugaenglich fuer alle', copy: 'VoiceOver, Dynamic Type und haptisches Feedback gehoeren zu jeder App.' },
        { title: 'Offline zuerst', copy: 'Jede App funktioniert ohne Verbindung. Deine Inhalte bleiben auf deinem Geraet und sind jederzeit verfuegbar.' },
      ],
      websiteSchemaDescription: 'Eine kuratierte Sammlung hochwertiger iOS-Apps, bewusst gestaltet.',
      itemListName: 'Pretty Toolkit App-Sammlung',
    },
    about: {
      title: 'Uber uns - Pretty Toolkit',
      description: 'Pretty Toolkit entwickelt hochwertige iOS-Utility-Apps mit Design, Ruhe und Datenschutz.',
      heading: 'Uber Pretty Toolkit',
      story: 'Wir bauen Apps, die so schoen wie nuetzlich sind.',
      body1:
        'Pretty Toolkit ist ein kleines unabhaengiges Studio fuer hochwertige iPhone-Utility-Apps. Wir gestalten Alltagswerkzeuge mit der Sorgfalt, die sie verdienen.',
      body2: 'Utility-Apps sollten sich genauso durchdacht anfuehlen wie der Rest deines Telefons: ohne Ballast, ohne Tricks.',
      approachHeading: 'Wie wir bauen',
      approach1:
        'Jede App beginnt mit einer einfachen Frage: Wie saehe dieses Werkzeug aus, wenn sich jemand wirklich darum kuemmert? Wir feilen an den Details, bis jeder Screen stimmt.',
      approach2:
        'Unsere Apps funktionieren offline zuerst. Deine Inhalte bleiben auf deinem Geraet und jede App unterstuetzt wichtige Accessibility-Funktionen.',
      principles: [
        ['Bewusstes Design', 'Jedes Detail muss seinen Platz verdienen.'],
        ['Waerme zuerst', 'Technologie darf einladend wirken: weiche Farben, ruhige Animationen, klare Sprache.'],
        ['Raffinierte Einfachheit', 'Weniger Ballast, weniger versteckte Menues, mehr Sorgfalt fuer das Wesentliche.'],
      ],
      appsHeading: 'Was wir bisher gebaut haben',
      appsIntro: 'Unsere oeffentlichen Apps folgen denselben Prinzipien: Premium-Design, Datenschutz und Accessibility.',
      more: 'Weitere Apps sind unterwegs, immer fokussiert, privat und sorgfaeltig gemacht.',
    },
    support: {
      title: 'Support - Pretty Toolkit',
      description: 'Hilfe zu Pretty Toolkit Apps, Abos, Rueckerstattungen, Datenschutz und haeufigen Fragen.',
      heading: 'Support',
      subtitle: 'Wir helfen gern. Lies die Antworten oder schreib uns direkt.',
      contactHeading: 'Wie kontaktiere ich den Pretty Toolkit Support?',
      contactCopy: 'Bei Fragen, Feedback oder Problemen nutze den E-Mail-Button unten.',
      contactAction: 'Support kontaktieren',
      faqHeading: 'Haeufige Fragen',
      schemaDescription: 'Support-Seite fuer Pretty Toolkit iPhone-Apps.',
      faqs: [
        ['Wie kuendige ich mein Abo?', 'Oeffne die Einstellungen auf deinem iPhone, tippe auf deinen Namen und dann auf Abonnements. Waehle die Pretty Toolkit App und tippe auf Abo kuendigen.'],
        ['Wie stelle ich Kaeufe wieder her?', 'Oeffne die App, gehe zu Einstellungen oder Premium und tippe auf Kaeufe wiederherstellen. Verwende dieselbe Apple-ID.'],
        ['Kann ich eine Rueckerstattung erhalten?', 'Rueckerstattungen fuer App Store Kaeufe werden von Apple bearbeitet. Besuche reportaproblem.apple.com.'],
        ['Die App funktioniert nicht richtig. Was soll ich tun?', 'Schliesse und oeffne die App erneut, starte dein Geraet neu und pruefe, ob die neueste Version installiert ist.'],
        ['Sind meine Daten privat?', 'Ja. App-Daten werden lokal auf deinem Geraet gespeichert. Mehr steht in unserer Datenschutzerklaerung.'],
      ],
    },
    privacy: {
      title: 'Datenschutzerklaerung - Pretty Toolkit',
      description: 'Datenschutzerklaerung fuer Pretty Toolkit und unsere iOS-Apps.',
      heading: 'Datenschutzerklaerung',
      updated: 'Zuletzt aktualisiert: Maerz 2026',
      intro: 'Diese allgemeine Datenschutzerklaerung erklaert, wie Pretty Toolkit deine Daten schuetzt. Jede App hat zusaetzlich eine eigene Richtlinie.',
      appPolicies: 'Datenschutzerklaerungen der Apps',
      appPolicyLabel: (name: string) => `${name} Datenschutzerklaerung`,
      sections: [
        ['Grundsaetze', 'Pretty Toolkit Apps werden mit Datenschutz im Mittelpunkt entwickelt. Deine Daten gehoeren dir.'],
        ['Erhobene Informationen', 'Wir koennen anonyme, aggregierte Nutzungsdaten erheben, um Funktionen und Zuverlaessigkeit zu verbessern.'],
        ['Datenspeicherung', 'App-Daten werden lokal auf deinem Geraet gespeichert.'],
        ['Dienste Dritter', 'Unsere Apps koennen Apple-Frameworks wie StoreKit verwenden. Wir integrieren keine Tracking-SDKs.'],
        ['Abonnements', 'Einige Apps bieten optionale Abos ueber den App Store. Apple verarbeitet die Zahlung.'],
        ['Datenschutz von Kindern', 'Unsere Apps richten sich nicht an Kinder unter 13 Jahren.'],
        ['Aenderungen', 'Wir koennen diese Richtlinie aktualisieren. Aenderungen erscheinen auf dieser Seite.'],
        ['Kontakt', 'Bei Fragen kontaktiere uns ueber die Support-Seite.'],
      ],
      generalLink: 'Pretty Toolkit Datenschutzerklaerung',
      appFooter: (name: string) => `Diese Richtlinie gilt speziell fuer ${name}. Die allgemeine Richtlinie findest du hier:`,
      appTitle: (name: string) => `Datenschutzerklaerung - ${name} | Pretty Toolkit`,
      appDescription: (name: string) => `Datenschutzerklaerung fuer ${name} von Pretty Toolkit.`,
      appHeading: (name: string) => `${name} Datenschutzerklaerung`,
      lastUpdated: (date: string) => `Zuletzt aktualisiert: ${date}`,
    },
  },
} as const;

type AppCopy = {
  tagline: string;
  description: string;
  features: [string, string][];
  faqs: [string, string][];
};

const appCopy: Record<Exclude<Locale, 'en'>, Record<string, AppCopy>> = {
  fr: {
    sincefy: {
      tagline: 'Comptez les jours, avec beaute.',
      description: 'Une app de compte a rebours pour les moments qui comptent : anniversaires, mariages, voyages et etapes de vie. Belle sur votre ecran, gardee comme souvenir.',
      features: [
        ['Comptes a rebours vivants', 'Des widgets qui restent a jour sur l ecran d accueil, l ecran verrouille et StandBy.'],
        ['Themes a votre gout', 'Themes mauves, fonds photo doux et couleurs par evenement.'],
        ['Compte apres la date', 'Quand l evenement passe, le compte a rebours devient un souvenir qui grandit.'],
        ['Widgets ecran verrouille', 'Formats rectangulaires et circulaires pour voir les moments importants en un coup d oeil.'],
        ['Rappels doux', 'Notifications optionnelles un mois, une semaine ou une heure avant.'],
        ['Design soigne', 'Typographie elegante, VoiceOver, Dynamic Type, haptique et Reduce Motion.'],
      ],
      faqs: [
        ['Qu est-ce que Sincefy ?', 'Sincefy est une app de compte a rebours pour iPhone. Creez des comptes a rebours elegants pour vos dates importantes et placez-les sur l ecran d accueil, l ecran verrouille ou StandBy.'],
        ['Comment fonctionnent les widgets Sincefy ?', 'Ajoutez un widget Sincefy depuis iOS, puis choisissez le compte a rebours a afficher. Les widgets se mettent a jour automatiquement.'],
        ['Sincefy fonctionne-t-elle hors ligne ?', 'Oui. Les comptes a rebours, themes et photos restent sur votre appareil.'],
        ['Sincefy est-elle privee ?', 'Oui. Les noms, dates et photos ne sont pas envoyes a nos serveurs.'],
        ['Les comptes deviennent-ils des souvenirs ?', 'Oui. Apres la date, Sincefy passe en compteur depuis l evenement.'],
        ['Quels iPhone sont pris en charge ?', 'Sincefy prend en charge les iPhone modernes avec les versions recentes d iOS.'],
      ],
    },
    luxira: {
      tagline: 'Scannez avec elegance.',
      description: 'Un scanner QR et code-barres aussi soigne que le reste de votre iPhone. Scannez, creez et organisez vos codes rapidement.',
      features: [
        ['Scan instantane', 'QR codes et 9 formats de codes-barres detectes en temps reel.'],
        ['Createur de QR codes', 'Creez des QR codes pour liens, texte, Wi-Fi, contacts et reseaux sociaux.'],
        ['Historique et favoris', 'Chaque scan peut etre retrouve avec recherche et favoris.'],
        ['Galerie et saisie manuelle', 'Scannez depuis vos photos ou saisissez un code manuellement.'],
        ['Partage et export', 'Partagez les scans et enregistrez les QR codes crees.'],
        ['Design soigne', 'Palette douce, haptique, Dynamic Type et VoiceOver.'],
      ],
      faqs: [
        ['Qu est-ce que Luxira ?', 'Luxira est un scanner QR et code-barres pour iPhone qui lit les codes avec l appareil photo en temps reel.'],
        ['Luxira est-elle gratuite ?', 'Oui. Les fonctions principales sont gratuites, avec une option premium pour des outils avances.'],
        ['Luxira fonctionne-t-elle hors ligne ?', 'Oui. Le scan, la creation et l historique sont traites sur l appareil.'],
        ['Comment creer un QR code ?', 'Ouvrez l onglet Create, choisissez le type de contenu, personnalisez le style puis enregistrez ou partagez.'],
        ['Luxira est-elle sure ?', 'Oui. Les scans restent sur votre iPhone et ne sont pas envoyes a nos serveurs.'],
        ['Puis-je scanner une capture d ecran ?', 'Oui. Selectionnez une photo avec le selecteur iOS et Luxira lira le code.'],
        ['Quels formats sont pris en charge ?', 'Luxira prend en charge les QR codes et 9 formats de codes-barres courants.'],
        ['Luxira est-elle accessible ?', 'Oui. Dynamic Type, VoiceOver et retour haptique sont pris en charge.'],
      ],
    },
    sopora: {
      tagline: 'Dormir, simplement note.',
      description: 'Un journal de sommeil calme pour comprendre vos nuits. Notez quand vous avez dormi, comment vous vous sentez et ce qui a influence la nuit.',
      features: [
        ['Journal manuel', 'Ajoutez l heure du coucher, du reveil et une note de repos en quelques secondes.'],
        ['Toujours modifiable', 'Corrigez une heure, ajoutez une note ou supprimez une nuit plus tard.'],
        ['Facteurs de vie', 'Marquez cafeine, stress, exercice, ecrans, voyage et plus encore.'],
        ['Tendances douces', 'Voyez duree, ressenti et correlations sans fausse precision.'],
        ['Vos donnees a vous', 'Export CSV ou JSON et restauration depuis une sauvegarde Sopora.'],
        ['Prive par design', 'Pas de micro, pas de compte force, pas de score invente.'],
      ],
      faqs: [
        ['Qu est-ce que Sopora ?', 'Sopora est un journal de sommeil simple pour iPhone, base sur vos propres notes.'],
        ['Sopora suit-elle le sommeil automatiquement ?', 'Non. Sopora est volontairement manuel, prive et facile a modifier.'],
        ['Puis-je modifier les anciennes nuits ?', 'Oui. Chaque entree peut etre modifiee ou supprimee.'],
        ['Que sont les facteurs de vie ?', 'Ce sont des tags comme cafeine, stress, exercice ou ecrans pour mieux remarquer les tendances.'],
        ['Sopora est-elle privee ?', 'Oui. Vos nuits, notes et rappels restent sur votre appareil.'],
        ['Sopora propose-t-elle des rappels ?', 'Oui, des rappels locaux optionnels peuvent etre actives ou desactives.'],
      ],
    },
    logfd: {
      tagline: 'Notez. Puis laissez-la la.',
      description: 'Un journal calme pour repas, boissons et prises du quotidien. Ecrivez ce que vous avez mange, bu ou fait, simplement.',
      features: [
        ['Saisie libre rapide', 'Notez repas, boisson, supplement, medicament ou exercice avec horodatage automatique.'],
        ['Categories simples', 'Gardez la journee claire avec Food, Drink et Other.'],
        ['Votre journee en contexte', 'Revenez aux jours passes avec un calendrier clair.'],
        ['Retrouvez l essentiel', 'Recherchez et filtrez sans transformer le journal en tableur.'],
        ['Export utile', 'Creez des exports PDF ou CSV quand vous en avez besoin.'],
        ['Calme par design', 'Pas de calories, pas de jugement.'],
      ],
      faqs: [
        ['Qu est-ce que logfd ?', 'logfd est un journal simple pour noter repas, boissons, prises ou activites sur iPhone.'],
        ['Que puis-je noter ?', 'Repas, boissons, supplements, medicaments et exercice, avec categorie optionnelle.'],
        ['logfd compte-t-elle les calories ?', 'Non. logfd est un journal libre, pas un compteur de calories.'],
        ['Puis-je rechercher ou exporter ?', 'Oui. Recherche, historique calendrier et exports PDF/CSV sont prevus.'],
        ['logfd est-elle privee ?', 'Oui. Le journal est concu pour rester sur votre appareil.'],
      ],
    },
    bpivy: {
      tagline: 'Votre tension, joliment notee.',
      description: 'Un journal calme pour les mesures de tension prises avec votre propre tensiometre. Suivez les tendances, les rappels et les exports pour votre medecin.',
      features: [
        ['Saisie manuelle', 'Notez systolique, diastolique, pouls, heure, bras, position et notes depuis votre propre tensiometre.'],
        ['Categories claires', 'Voyez des categories lisibles pour chaque mesure, avec des libelles qui ne reposent jamais sur la couleur seule.'],
        ['Historique calendrier', 'Revenez aux jours passes et comprenez quand vos mesures ont ete prises.'],
        ['Tendances calmes', 'Moyennes, repartitions et graphiques doux sans transformer le suivi en alarme.'],
        ['Export medecin', 'Creez des rapports PDF ou CSV clairs a garder ou partager lors d un rendez-vous.'],
        ['Prive et prudent', 'Les mesures restent sur votre appareil. BPIVY est un journal, pas un avis medical.'],
      ],
      faqs: [
        ['Qu est-ce que BPIVY ?', 'BPIVY est un journal de tension pour iPhone. Vous prenez la mesure avec votre propre tensiometre, puis vous notez les chiffres dans l app.'],
        ['BPIVY mesure-t-elle la tension ?', 'Non. BPIVY ne mesure pas la tension et ne transforme pas votre telephone en dispositif medical.'],
        ['Puis-je partager mes mesures avec mon medecin ?', 'Oui. BPIVY est concue avec des exports PDF et CSV clairs pour les rendez-vous.'],
        ['BPIVY propose-t-elle des rappels ?', 'Oui, des rappels locaux optionnels peuvent vous aider a penser a noter une mesure.'],
        ['BPIVY est-elle privee ?', 'Oui. Les mesures, notes, rappels et exports restent sous votre controle sur votre appareil.'],
        ['BPIVY donne-t-elle un avis medical ?', 'Non. BPIVY est un journal personnel, pas un diagnostic, un traitement ou une aide d urgence. Parlez toujours de vos mesures a un professionnel.'],
      ],
    },
    raheva: {
      tagline: 'Votre cycle, discretement note.',
      description: 'Un suivi de regles rapide et prive, sans rien qui gene. Ouvrez l app, notez votre journee en quelques secondes et voyez quand vos prochaines regles sont attendues.',
      features: [
        ['Saisie en cinq secondes', 'Ouvrez Raheva, marquez le jour et passez a autre chose. Pas de pop-ups, pas de questionnaires.'],
        ['Savoir ce qui vient', 'Voyez quand vos prochaines regles sont attendues, avec un widget optionnel des jours restants. Les previsions sont calculees sur votre appareil.'],
        ['Calendrier et historique', 'Parcourez vos cycles passes avec un calendrier clair et retrouvez les details d un jour.'],
        ['Symptomes a votre facon', 'Notez les symptomes et de courtes notes, et adaptez la liste a votre suivi.'],
        ['Export pour le medecin', 'Creez un resume clair de vos cycles a garder ou a apporter en rendez-vous.'],
        ['Discret par design', 'Un look sobre, des mots doux et des rappels vagues sur l ecran verrouille. Votre historique reste sur votre appareil.'],
      ],
      faqs: [
        ['Qu est-ce que Raheva ?', 'Raheva est un suivi de regles rapide et prive pour iPhone. Notez votre journee en quelques secondes et voyez quand vos prochaines regles sont attendues, sans compte ni longue configuration.'],
        ['Raheva prevoit-elle mes prochaines regles ?', 'Oui. Raheva estime la date attendue a partir de votre historique. Les previsions sont calculees sur votre appareil et s affinent avec le temps.'],
        ['Puis-je noter symptomes et notes ?', 'Oui. Marquez des symptomes, ajoutez de courtes notes et gardez les details d une journee avec votre cycle.'],
        ['Raheva est-elle privee ?', 'Oui. Vos donnees de cycle sont concues pour rester sur votre appareil et ne sont pas envoyees aux serveurs de Pretty Toolkit.'],
        ['Puis-je utiliser Raheva comme contraception ?', 'Non. Les previsions sont des estimations, pas un avis medical ni une methode contraceptive. Parlez toujours a un professionnel de sante.'],
        ['Raheva a-t-elle un widget ?', 'Oui. Un widget optionnel peut afficher les jours restants avant vos prochaines regles.'],
      ],
    },
    postivo: {
      tagline: 'Le jeune, en toute simplicite.',
      description: 'Un minuteur de jeune intermittent tout en calme. Lancez votre jeune d une touche, voyez la phase ou en est votre corps et arretez sans culpabilite : sans compte et entierement hors ligne.',
      features: [
        ['Minuteur en une touche', 'Lancez et arretez votre jeune d une seule touche. Choisissez une fenetre classique comme 16:8 ou la votre, meme les jeunes ouverts sont possibles.'],
        ['Connaitre sa phase', 'Une frise douce montre la phase probable de votre corps au fil des heures, avec des explications simples et des reserves honnetes.'],
        ['Jamais de culpabilite', 'Arretez un jeune plus tot et Postivo note simplement ce que vous avez fait. Pas de serie brisee, pas d ecran de honte.'],
        ['Poids, eau et tendances', 'Gardez un oeil sur le poids, l IMC et l eau du jour a cote de vos jeunes, avec des graphiques clairs qui restent sur votre appareil.'],
        ['Des sauvegardes a vous', 'Votre historique peut etre sauvegarde dans votre propre iCloud Drive ou exporte en fichier. Restaurez quand vous voulez, rien ne vit sur nos serveurs.'],
        ['Hors ligne et prive', 'Le minuteur n a jamais besoin d internet. Sans compte, votre historique de jeune reste sur votre appareil.'],
      ],
      faqs: [
        ['Qu est-ce que Postivo ?', 'Postivo est un minuteur de jeune intermittent tout en calme pour iPhone. Lancez un jeune d une touche, suivez votre progression sur un anneau simple et apprenez la phase probable de votre corps au fil des heures. Aucun compte a creer, et l app fonctionne hors ligne.'],
        ['Quels programmes de jeune sont pris en charge ?', 'Tous les classiques : 12:12, 14:10, 16:8, 20:4, ainsi que des fenetres personnalisees, des jeunes longs et des jeunes ouverts. Vous pouvez changer de programme quand vous voulez, et Postivo propose un point de depart selon vos horaires de repas habituels.'],
        ['Que sont les phases de jeune ?', 'Au fil d un jeune, le corps passe par des phases : la digestion se termine, la combustion des graisses monte en puissance. Postivo affiche une frise approximative avec des explications simples. Les durees varient d une personne a l autre, et ces phases sont educatives, pas une mesure medicale.'],
        ['Postivo est-elle privee ?', 'Oui. Votre historique de jeune, votre poids et vos apports en eau sont stockes sur votre appareil, et Postivo n a pas de compte. L app n envoie que des statistiques d usage anonymes, comme les fonctions utilisees et le fait qu un jeune a ete commence ou termine, jamais vos entrees de poids ou d eau. Les sauvegardes optionnelles vont dans votre propre iCloud Drive ou un fichier de votre choix, jamais sur les serveurs de Pretty Toolkit.'],
        ['Postivo fonctionne-t-elle avec Sante ?', 'Oui, en option. Vous pouvez activer la synchronisation pour enregistrer votre poids et vos jeunes termines dans Sante. Elle est desactivee par defaut, demande votre autorisation et peut etre coupee a tout moment.'],
        ['Le jeune intermittent est-il fait pour moi ?', 'Postivo est un minuteur et un compagnon d apprentissage, pas un avis medical. Le jeune ne convient pas a tout le monde, notamment aux personnes enceintes, aux mineurs ou a celles qui gerent certaines pathologies. Parlez a un professionnel de sante avant de changer votre facon de manger.'],
      ],
    },
    balanza: {
      tagline: 'Votre chiffre, en toute serenite.',
      description: 'Un calculateur d IMC et un suivi de poids concus pour la clarte. Votre chiffre en dix secondes, votre tendance en une ligne et exactement ce qu il reste a parcourir : gratuit, sans compte, et rien de ce que vous notez ne quitte votre iPhone.',
      features: [
        ['Votre chiffre en dix secondes', 'Entrez votre taille et votre poids, votre IMC est la. Sans compte, sans inscription, sans questions de demarrage : vous ouvrez l app et vous avez votre reponse, en kilos, en livres ou en stones.'],
        ['Une lecture, pas un verdict', 'Balanza montre ou vous en etes sans faire la lecon. L etiquette de categorie reste discrete a cote de votre chiffre, et vous pouvez la masquer si vous preferez simplement regarder le chiffre bouger.'],
        ['Voir la distance se reduire', 'Fixez le poids que vous visez, a la hausse ou a la baisse, et chaque saisie met a jour une seule ligne claire : ce qu il reste a parcourir. Objectif atteint ? Le mode maintien prend le relais, et rester stable devient une victoire.'],
        ['Des semaines d incertitude deviennent une ligne nette', 'Noter un poids prend quelques secondes, le graphique fait le reste : vous ne vous demandez plus si cela fonctionne, vous le voyez. Un rappel quotidien existe si vous le voulez, desactive tant que vous ne l activez pas, a l heure que vous choisissez.'],
        ['Votre historique survit a votre prochain iPhone', 'La sauvegarde automatique dans votre propre iCloud ramene chaque saisie sur un nouveau telephone, et un export CSV en une touche vous donne une copie bien a vous, que vous pouvez aussi reimporter.'],
        ['A vous seul, toujours', 'Balanza ne collecte rien. Pas de compte, pas de statistiques, aucun suivi : votre poids, votre objectif et votre historique restent sur vos appareils et dans votre iCloud.'],
      ],
      faqs: [
        ['Qu est-ce que Balanza ?', 'Balanza est un calculateur d IMC et un suivi de poids gratuits pour iPhone. Entrez votre taille et votre poids et vous obtenez votre chiffre tout de suite, sans compte ni inscription. Continuez et l app devient un carnet de poids discret : un objectif qui se rapproche, une courbe de tendance et un mode maintien pour les periodes ou l objectif est de rester stable.'],
        ['Comment Balanza calcule-t-elle l IMC, et que veulent dire les categories ?', 'Balanza utilise la formule standard, votre poids divise par le carre de votre taille, et place le resultat sur les plages habituelles. Ces plages sont une reference de depistage large, pas un jugement sur vous : elles ne disent rien de la masse musculaire, de la morphologie ou de l age. Si vous preferez ne pas voir l etiquette, masquez-la et gardez seulement votre chiffre.'],
        ['Puis-je suivre mon poids dans le temps ?', 'Oui. Noter un poids prend quelques secondes et Balanza garde tout l historique : une courbe de tendance, votre IMC a chaque point et un decompte clair vers le poids que vous visez, a la hausse ou a la baisse. Objectif atteint, le mode maintien surveille votre plage plutot que la distance.'],
        ['Balanza est-elle privee ?', 'Oui, entierement. Balanza ne collecte rien : aucun compte, aucune statistique d usage, aucun suivi. Votre taille, votre poids, votre objectif et votre historique vivent sur votre appareil et dans votre propre iCloud, auquel vous seul avez acces. Le manifeste de confidentialite de l app declare zero type de donnee collecte.'],
        ['Puis-je recuperer mes donnees ou les transferer sur un nouveau telephone ?', 'Les deux. La sauvegarde iCloud se fait automatiquement dans votre propre compte : il suffit de vous y connecter sur un nouvel iPhone pour retrouver votre historique. Et quand vous voulez une copie a vous, un export CSV en une touche vous donne un fichier a conserver, a ouvrir dans un tableur ou a reimporter plus tard dans Balanza.'],
        ['Balanza est-elle gratuite ?', 'Oui. Tout ce qui est decrit ici fonctionne des le premier lancement, il n y a rien a deverrouiller.'],
        ['Dois-je prendre des decisions de sante a partir de mon IMC ?', 'Non. Balanza est un outil general de depistage et de suivi, pas un dispositif medical, et rien dans l app n est un diagnostic ou un avis medical. L IMC est une mesure large qui ne tient pas compte de la masse musculaire, de la morphologie, de l age ou de votre sante personnelle. Parlez a un professionnel qualifie avant de prendre des decisions concernant votre sante.'],
      ],
    },
    esynit: {
      tagline: 'Signe et renvoye, ce soir.',
      description: 'Signez un PDF sur votre iPhone et renvoyez-le dans la foulee. Dessinez, tapez ou photographiez votre signature, remplissez les dates et les details d une touche, puis partagez un PDF fini et aplati : tout se passe sur votre telephone, sans compte, et rien de ce que vous signez ne quitte l appareil.',
      features: [
        ['Signe avant la fin de la journee', 'Le document arrive dans votre boite mail, vous l ouvrez, vous le signez et il repart deja. Sans imprimante, sans scanner, sans attendre d etre a nouveau devant un bureau.'],
        ['Votre signature, prete a l emploi', 'Dessinez-la, tapez-la dans un style manuscrit ou photographiez celle que vous utilisez deja : Esynit la detache proprement du papier. Enregistree une fois, prete sur chaque document, et vous pouvez la refaire quand vous voulez.'],
        ['Dates, noms et details d une touche', 'Touchez l endroit ou le formulaire attend une date, un nom, une adresse ou une case, et c est rempli, au format de date de votre langue, avec vos informations enregistrees a portee de touche. Fini le pincement sur une minuscule zone de texte.'],
        ['Rien de ce que vous signez ne quitte votre iPhone', 'Pas de compte, pas d envoi, pas de serveur. Tout le parcours de signature fonctionne en mode avion, parce que vos documents restent simplement la ou ils sont deja.'],
        ['La signature fait partie de la page', 'L export aplatit tout dans le document lui-meme : ce que vous avez envoye est exactement ce qu ils ouvrent, votre marque etant dessinee dans la page et non posee dessus.'],
        ['Une faute de frappe ne vous coute pas le formulaire', 'Chaque modification s enregistre toute seule, l annulation remonte aussi loin qu il faut, et un document deja signe se rouvre entierement modifiable. La paperasse cesse de bloquer votre soiree.'],
      ],
      faqs: [
        ['Qu est-ce qu Esynit ?', 'Esynit est une app de signature de PDF pour iPhone. Ouvrez un document a signer, placez votre signature, remplissez les dates, les noms et les details demandes, puis renvoyez le PDF fini, souvent en moins d une minute. Aucun compte a creer, et le parcours de signature se deroule entierement sur votre telephone.'],
        ['Comment signer un PDF avec Esynit ?', 'Ouvrez le PDF dans Esynit depuis Fichiers ou depuis une piece jointe, touchez l endroit qui attend votre signature et posez-la. Ajoutez la date, votre nom, une adresse ou une coche de la meme facon, une touche a chaque fois. Quand le formulaire est complet, exportez-le et renvoyez-le par Mail, Messages ou l app que vous utilisez deja.'],
        ['Puis-je utiliser ma vraie signature ?', 'Oui. Dessinez-la au doigt, tapez-la dans l un des styles manuscrits proposes ou photographiez celle que vous utilisez deja : Esynit retire le papier derriere et ne garde que l encre. Votre signature est conservee pour la prochaine fois et reste modifiable ou remplacable a tout moment ; elle n est jamais verrouillee.'],
        ['Esynit est-elle privee ?', 'Oui. Vos documents, votre signature et les informations que vous enregistrez restent sur votre iPhone. Il n y a pas de compte, rien n est envoye et Pretty Toolkit ne voit aucun document. L app n enregistre que des statistiques d usage anonymes, par exemple quels ecrans sont ouverts, jamais liees a vous et ne contenant jamais le moindre element de vos documents.'],
        ['Esynit fonctionne-t-elle hors ligne ?', 'Entierement. Tout le parcours, importer un document, le signer, le remplir et exporter le PDF fini, se deroule sur votre appareil sans aucune connexion. Vous pouvez signer en avion et partager des l atterrissage.'],
        ['Puis-je corriger une erreur apres avoir signe ?', 'Oui. Tout ce que vous placez peut etre deplace, redimensionne, modifie ou annule, et un document deja exporte se rouvre entierement modifiable : un chiffre errone ne vous oblige jamais a refaire le formulaire. Votre travail s enregistre en continu, meme si vous fermez l app en plein remplissage.'],
        ['Un document signe dans Esynit a-t-il une valeur juridique ?', 'Esynit place votre signature dans le document et l aplatit dans la page. L app ne delivre pas de certificat et n est pas un service de signature electronique qualifiee ou certifiee. L acceptation d un document signe depend du droit qui vous est applicable et des parties concernees : verifiez ce qu exige votre document avant de vous y fier.'],
      ],
    },
    swipeve: {
      tagline: 'Un glissement, l espace revient.',
      description: 'Un nettoyeur de photos qui vous rend votre stockage sans jouer avec vos souvenirs. Swipeve trouve les prises presque identiques, les captures d ecran et les videos lourdes cachees dans votre bibliotheque, et vous les laissez partir mois par mois d un glissement : tout se passe sur votre iPhone, et rien ne part sans votre accord.',
      features: [
        ['Voyez ou l espace est vraiment parti', 'Swipeve lit votre vraie bibliotheque et montre les gigaoctets immobilises dans les rafales presque identiques, les doublons exacts, les captures d ecran, vos fichiers les plus lourds et vos plus longues videos. Vos chiffres, mesures sur vos propres photos, avant la moindre decision.'],
        ['Un mois, deux minutes', 'Affrontez un seul mois plutot que onze annees. Gardez ou laissez partir d un glissement, regardez les mois se rayer derriere vous et arretez-vous quand vous voulez : votre place vous attend au retour.'],
        ['La photo a garder est deja choisie', 'Dans chaque serie presque identique, la meilleure image est choisie pour vous et affichee en grand : vous gardez la bonne et laissez partir les quasi-copies. Un autre avis ? Une touche suffit.'],
        ['Videos plus legeres, rien de perdu', 'Allegez les videos qui prennent le plus de place, avec la date et les details repris a l identique. La copie plus legere est creee et verifiee avant que l original ne parte, donc rien n est echange sur parole.'],
        ['Rien ne disparait dans votre dos', 'Chaque suppression passe par la confirmation d Apple, qui annonce le nombre de photos et l espace exact. Tout attend ensuite 30 jours dans Suppressions recentes : changer d avis ne coute rien.'],
        ['Ne quitte jamais votre iPhone', 'L analyse, la comparaison, la revue et la suppression se font sur votre appareil. Pas de compte, pas de connexion, pas une seule photo envoyee. En mode avion, un mois se vide exactement comme en Wi-Fi.'],
      ],
      faqs: [
        ['Qu est-ce que Swipeve ?', 'Swipeve est une app de nettoyage du stockage photo pour iPhone. Elle analyse votre vraie bibliotheque, trouve les prises similaires, les doublons exacts, les captures d ecran, les fichiers les plus lourds et les plus grandes videos, et vous les laissez partir mois par mois d un glissement. Chaque suppression passe par la confirmation d Apple et reste recuperable 30 jours dans Suppressions recentes.'],
        ['Combien d espace vais-je recuperer ?', 'Cela depend de votre bibliotheque, et Swipeve ne le devine pas. L app analyse vos vraies photos, vous montre les gigaoctets reellement immobilises dans chaque categorie avant que vous ne touchiez a quoi que ce soit, puis ne rapporte ensuite que l espace veritablement recupere.'],
        ['Puis-je recuperer une photo si je change d avis ?', 'Oui. Swipeve supprime uniquement via iOS, qui deplace les photos dans Suppressions recentes de l app Photos. Elles y restent 30 jours et vous pouvez les restaurer depuis Photos pendant ce delai.'],
        ['Swipeve supprime-t-elle des choses toute seule ?', 'Jamais. Rien ne part sans une confirmation qui annonce le nombre exact d elements et l espace concerne, et tout ce que vous choisissez de garder est memorise pour ne plus jamais vous etre propose. Les favoris et vos albums nommes sont proteges avant meme la premiere analyse.'],
        ['Mes photos sont-elles privees ?', 'Oui. Vos photos ne quittent jamais votre iPhone. L analyse, la comparaison, la revue et la suppression se font sur votre appareil, il n y a ni compte ni connexion, et aucune image n est envoyee nulle part. L app fonctionne sans aucune connexion.'],
        ['Que devient une video que Swipeve allege ?', 'Une copie plus legere est creee avec la date et les details de l original repris a l identique, et sa presence est verifiee avant que l original ne parte. L original rejoint ensuite Suppressions recentes comme le reste, donc il reste recuperable 30 jours.'],
      ],
    },
  },
    delayo: {
      tagline: 'Une pression, du temps gagne.',
      description: 'L envie arrive, vous appuyez sur un bouton et une attente commence. A la fin, vous fumez ou vous laissez passer : les deux reponses sont acceptees ici. L attente s allonge a son rythme, votre courbe montre le controle qui revient, et tout reste sur votre telephone.',
      features: [
        ['Une pression, des l instant ou ca vient', 'L envie arrive, vous appuyez une fois et l attente tourne deja. Aucune question d abord, aucun reglage, rien en travers. Cigarettes, vape, snus ou sachets : l app parle de votre habitude comme vous en parlez.'],
        ['L attente s allonge toute seule', 'Vous n avez jamais a decider combien de temps tenir. La prochaine attente se cale sur la derniere que vous avez vraiment terminee, donc l ecart entre deux envies s ouvre petit a petit plutot que d un coup.'],
        ['Fumer ou laisser passer. Sans lecon.', 'Deux reponses a la fin d une attente, une touche chacune, enregistrees avec le meme calme. Fumez plus tot si vous en avez besoin : rien n est gronde, rien n est applaudi, et aucune serie n attend d etre brisee.'],
        ['Voyez le controle revenir', 'Une courbe, tracee a partir de vos propres pressions : combien de temps vous tenez maintenant, et combien d envies la journee a apportees. Votre plus longue attente reste votre record. Les chiffres des autres n apparaissent nulle part.'],
        ['Pret a arreter ? Activez-le.', 'Le mode arret definitif transforme le meme ecran en compteur de jours sans fumer, et chaque badge qui arrive est compte a partir de votre propre historique, pas offert pour votre simple presence.'],
        ['Ne quitte jamais votre telephone', 'Chaque reponse, chaque envie et chaque attente est stockee sur votre appareil et nulle part ailleurs. Pas de compte, pas de connexion, rien d envoye. Delayo fonctionne exactement pareil sans aucune connexion.'],
      ],
      faqs: [
        ['Qu est-ce que Delayo ?', 'Delayo, c est un bouton qui vous fait gagner du temps. Quand l envie arrive, vous appuyez, une attente demarre, et a la fin vous fumez ou vous notez qu elle est passee. L attente grandit a son rythme et votre courbe montre combien de temps vous tenez de plus qu avant. Cigarettes, vape, snus et sachets sont pris en charge.'],
        ['Combien de temps dure l attente ?', 'Elle commence courte, volontairement. Ensuite chaque nouvelle attente se cale sur la derniere que vous avez reellement terminee, donc le rythme suit ce que vous pouvez vraiment faire et non un plan sur le papier. Si vous fumez plus tot, le niveau reste simplement ou il est.'],
        ['Que se passe-t-il si je fume avant la fin ?', 'Vous appuyez une fois, c est enregistre, et voila. Fumer plus tot est toujours possible, ce n est jamais traite comme un echec, et il n y a aucune serie a perdre. L attente suivante repart d ou vous en etes.'],
        ['Delayo fonctionne-t-il pour la vape ou le snus ?', 'Oui. Vous choisissez cigarettes, vape, ou snus et sachets a la configuration, et les formulations changent partout pour correspondre a ce que vous utilisez vraiment.'],
        ['Suis-je oblige d arreter ?', 'Non. Delayo est construit autour de l idee d attendre un peu plus longtemps qu hier, et c est une facon complete de s en servir. Le jour ou vous decidez d arreter, le mode arret definitif est la et compte vos jours sans fumer a partir de ce moment.'],
        ['Mes informations sont-elles privees ?', 'Oui. Vos reponses, vos envies et vos attentes restent sur votre telephone, dans l espace de stockage de l app. Il n y a ni compte ni connexion, et rien n est envoye ni a nous ni a personne d autre.'],
      ],
    },
    kantevo: {
      tagline: 'Une seule visite. Le rapport en main.',
      description: 'La salle de bain a trois defauts et une seule photo ne peut pas les montrer. Vous en prenez quatre, vous tracez une fleche sur le carrelage fendu, vous nommez la piece et vous passez a la suite. En arrivant a la camionnette, la liste s est numerotee toute seule et le rapport est pret. Faites le tour une fois, remettez-le avant de partir, et soyez celui dont la liste est vraiment traitee.',
      features: [
        ['Autant de photos que le defaut en demande', 'Enchainez plusieurs prises sans quitter l element, ou importez n importe quel nombre de photos depuis votre pellicule en une seule fois. Rien d un defaut ne reste hors du dossier faute de place.'],
        ['Annotez sur la photo, la ou vous etes', 'Le canevas d annotation s ouvre avec le declencheur, pas trois taps plus tard. Fleche, cercle, trait a main levee et texte se posent directement sur l image, en plusieurs epaisseurs, et restent modifiables ensuite.'],
        ['Une liste qui se tient en ordre toute seule', 'Les elements se numerotent d eux-memes. Supprimez-en un et les autres se renumerotent. Deplacez-en un et son numero suit. Recherche, tri, selection multiple et suppression groupee restent rapides a 300 elements avec photos, sans reseau.'],
        ['Le rapport que vous alliez ecrire ce soir', 'Fabrique sur le telephone, sans reseau, en vrai PDF dont le texte se selectionne au lieu d une image de page : votre en-tete et votre pied de page, les numeros de page, et des sauts de page qui ne coupent jamais un element en deux. Des photos assez grandes pour faire preuve. Vous lisez chaque page avant tout le monde.'],
        ['Votre nom sur le document', 'Votre logo a sa propre forme, le nom de votre societe, une couleur d accent et une photo de couverture. Signez une fois dans les reglages et votre signature figure sur chaque rapport, et la personne qui le recoit peut signer a la remise, pour que ce qui arrive entre ses mains ait l air de sortir d un bureau et non d un telephone.'],
        ['Ne quitte jamais votre telephone', 'Enregistre au fil de la frappe, sans compte a creer et sans rien envoyer chez nous. Vos photos et vos rapports restent sur votre appareil et dans votre propre iCloud Drive, et la position est retiree de chaque photo tant que vous ne l activez pas vous-meme.'],
      ],
      faqs: [
        ['Qu est-ce que Kantevo ?', 'Kantevo est une app de liste de reserves et d audit de chantier pour la personne qui fait le tour. Vous photographiez un defaut autant de fois qu il le faut, vous annotez la photo la ou vous etes, vous nommez la piece, et la liste numerotee devient un rapport PDF que vous pouvez remettre avant de partir. Tout se fait sur le telephone, sans reseau et sans compte.'],
        ['Combien de photos par element ?', 'Autant que le defaut en demande. Vous pouvez enchainer plusieurs prises sans quitter l element, ou importer n importe quel nombre de photos depuis la pellicule en une seule fois. Il n y a pas de limite par element, ni par import.'],
        ['Kantevo fonctionne-t-il sans reseau ?', 'Oui, entierement. La prise de vue, l annotation, la liste et le rapport PDF final sont fabriques sur l appareil. Rien n attend une connexion, puisque rien n est envoye nulle part.'],
        ['Puis-je mettre ma propre identite sur le rapport ?', 'Oui. Votre logo a sa propre forme, le nom de votre societe, une couleur d accent et une photo de couverture, plus une signature tracee une fois dans les reglages et reutilisee sur chaque rapport. La personne qui recoit le rapport peut signer a la remise. Un champ laisse vide n imprime rien, la couverture n affiche donc jamais de texte de remplacement.'],
        ['Chaque corps de metier peut-il ne recevoir que ses elements ?', 'Oui. Attribuez un corps de metier a un element et exportez sa liste seule, pour que l electricien lise l electricite et le platrier le platre. Quand un element est repare, vous le cochez et joignez la photo apres travaux, et le rapport separe ce qui est fait de ce qui reste a faire.'],
        ['Mes informations sont-elles privees ?', 'Oui. Vos photos et vos rapports restent sur votre appareil et dans votre propre iCloud Drive, et rien n est envoye chez nous. Il n y a ni compte ni connexion, la position est retiree de chaque photo tant que vous ne l activez pas vous-meme, et l etiquette de confidentialite de l App Store indique qu aucune donnee n est collectee.'],
      ],
    },
  es: {
    sincefy: {
      tagline: 'Cuenta los dias, con belleza.',
      description: 'Una app de cuenta regresiva para cada dia importante: cumpleanos, bodas, viajes y momentos. Bonita en tu pantalla y guardada como recuerdo.',
      features: [
        ['Cuentas regresivas vivas', 'Widgets actualizados para pantalla de inicio, bloqueo y StandBy.'],
        ['Temas a tu gusto', 'Temas malva, fondos de foto suaves y colores por evento.'],
        ['Cuenta despues', 'Cuando llega la fecha, la cuenta se convierte en recuerdo.'],
        ['Widgets de bloqueo', 'Formatos rectangulares y circulares para mirar rapido.'],
        ['Recordatorios suaves', 'Notificaciones opcionales antes del evento.'],
        ['Diseno cuidado', 'Numeros elegantes, VoiceOver, Dynamic Type, haptica y Reduce Motion.'],
      ],
      faqs: [
        ['Que es Sincefy?', 'Sincefy es una app de cuenta regresiva para iPhone con widgets bonitos para fechas importantes.'],
        ['Como funcionan los widgets?', 'Agrega el widget de Sincefy en iOS y elige que cuenta mostrar. Se actualiza automaticamente.'],
        ['Funciona offline?', 'Si. Cuentas, temas y fotos se guardan en tu dispositivo.'],
        ['Es privada?', 'Si. Nombres, fechas y fotos no se suben a nuestros servidores.'],
        ['Puede contar despues de la fecha?', 'Si. Despues del evento se convierte en contador desde esa fecha.'],
        ['Que iPhone soporta?', 'Sincefy funciona en iPhone modernos con versiones recientes de iOS.'],
      ],
    },
    luxira: {
      tagline: 'Escanea con belleza.',
      description: 'Un escaner QR y de codigos de barras tan elegante como el resto de tu iPhone. Escanea, crea y organiza codigos con rapidez.',
      features: [
        ['Escaneo instantaneo', 'QR y 9 formatos de codigo de barras detectados en tiempo real.'],
        ['Creador de QR', 'Crea QR para enlaces, texto, Wi-Fi, contactos y redes sociales.'],
        ['Historial y favoritos', 'Guarda cada escaneo con busqueda y favoritos.'],
        ['Galeria y entrada manual', 'Escanea desde fotos o escribe codigos manualmente.'],
        ['Compartir y exportar', 'Comparte resultados y guarda QR creados.'],
        ['Diseno cuidado', 'Paleta suave, haptica, Dynamic Type y VoiceOver.'],
      ],
      faqs: [
        ['Que es Luxira?', 'Luxira es una app para iPhone que lee codigos QR y de barras con la camara en tiempo real.'],
        ['Es gratis?', 'Si. Las funciones principales son gratuitas, con opcion premium.'],
        ['Funciona sin internet?', 'Si. Escaneo, creacion e historial se procesan en el dispositivo.'],
        ['Como creo un QR?', 'Abre Create, elige el contenido, personaliza el estilo y guarda o comparte.'],
        ['Es segura?', 'Si. Tus escaneos se quedan en el iPhone.'],
        ['Puedo escanear una captura?', 'Si. Selecciona una imagen con el selector de fotos de iOS.'],
        ['Que formatos soporta?', 'QR y 9 formatos comunes de codigos de barras.'],
        ['Tiene accesibilidad?', 'Si. Dynamic Type, VoiceOver y haptica estan incluidos.'],
      ],
    },
    sopora: {
      tagline: 'Dormir, registrado simple.',
      description: 'Un diario de sueno tranquilo para entender tus noches. Registra cuando dormiste, como te sentiste y que influyo en la noche.',
      features: [
        ['Registro manual', 'Agrega hora de dormir, despertar y descanso en segundos.'],
        ['Siempre editable', 'Corrige horas, agrega notas o elimina una noche despues.'],
        ['Factores de estilo de vida', 'Etiqueta cafeina, estres, ejercicio, pantallas, viajes y mas.'],
        ['Patrones suaves', 'Ve duracion y tendencias sin precision falsa.'],
        ['Tus datos son tuyos', 'Exporta CSV o JSON y restaura copias Sopora.'],
        ['Privada por diseno', 'Sin microfono, sin cuenta forzada, sin etapas inventadas.'],
      ],
      faqs: [
        ['Que es Sopora?', 'Sopora es un diario de sueno simple para iPhone basado en tus propios registros.'],
        ['Rastrea el sueno automaticamente?', 'No. Sopora es manual para ser privada, ligera y editable.'],
        ['Puedo editar noches antiguas?', 'Si. Cada entrada se puede modificar o eliminar.'],
        ['Que son los factores?', 'Etiquetas como cafeina, estres o pantallas para notar patrones.'],
        ['Es privada?', 'Si. Entradas, notas y recordatorios se quedan en tu dispositivo.'],
        ['Tiene recordatorios?', 'Si, recordatorios locales opcionales.'],
      ],
    },
    logfd: {
      tagline: 'Anotalo. Dejalo ahi.',
      description: 'Un diario tranquilo de comida e ingesta para detalles cotidianos. Escribe lo que comiste, bebiste o hiciste, sin complicarlo.',
      features: [
        ['Registro libre y rapido', 'Escribe comidas, bebidas, suplementos, medicinas o ejercicio con hora automatica.'],
        ['Categorias simples', 'Organiza el dia con Food, Drink y Other.'],
        ['Tu dia en contexto', 'Revisa dias anteriores con calendario.'],
        ['Encuentra lo importante', 'Busca y filtra sin convertir el diario en una hoja de calculo.'],
        ['Exporta cuando haga falta', 'Crea PDF o CSV para ti o para compartir.'],
        ['Calma por diseno', 'Sin calorias, sin juicio.'],
      ],
      faqs: [
        ['Que es logfd?', 'logfd es un diario simple para comida e ingesta en iPhone.'],
        ['Que puedo registrar?', 'Comida, bebidas, suplementos, medicacion y ejercicio.'],
        ['Cuenta calorias?', 'No. Es un diario libre, no un contador.'],
        ['Puedo buscar o exportar?', 'Si. Incluye busqueda, historial y exportacion PDF/CSV.'],
        ['Es privada?', 'Si. El diario esta pensado para quedarse en tu dispositivo.'],
      ],
    },
    bpivy: {
      tagline: 'Tu presion, registrada con belleza.',
      description: 'Un registro tranquilo de presion arterial para lecturas tomadas con tu propio tensiometro. Revisa tendencias, recordatorios y exportes para tu medico.',
      features: [
        ['Registro manual', 'Anota sistolica, diastolica, pulso, hora, brazo, posicion y notas desde tu propio tensiometro.'],
        ['Categorias claras', 'Ve categorias legibles junto a cada lectura, con etiquetas que no dependen solo del color.'],
        ['Historial y calendario', 'Revisa dias anteriores y entiende cuando se tomaron tus lecturas.'],
        ['Tendencias tranquilas', 'Promedios, distribuciones y graficas suaves sin convertir el seguimiento en alarma.'],
        ['Exportar para el medico', 'Crea informes PDF o CSV claros para guardar o compartir en una cita.'],
        ['Privada y cuidadosa', 'Tus lecturas se quedan en tu dispositivo. BPIVY es un registro, no consejo medico.'],
      ],
      faqs: [
        ['Que es BPIVY?', 'BPIVY es un registro de presion arterial para iPhone. Tomas la lectura con tu propio tensiometro y escribes los numeros en la app.'],
        ['BPIVY mide la presion arterial?', 'No. BPIVY no mide la presion ni convierte tu telefono en un dispositivo medico.'],
        ['Puedo compartir lecturas con mi medico?', 'Si. BPIVY esta pensada con exportes PDF y CSV claros para tus citas.'],
        ['Tiene recordatorios?', 'Si, recordatorios locales opcionales para ayudarte a registrar una lectura.'],
        ['Es privada?', 'Si. Lecturas, notas, recordatorios y exportes quedan bajo tu control en tu dispositivo.'],
        ['BPIVY da consejo medico?', 'No. BPIVY es un registro personal, no diagnostico, tratamiento ni guia de emergencia. Habla siempre con un profesional.'],
      ],
    },
    raheva: {
      tagline: 'Tu ciclo, guardado con discrecion.',
      description: 'Un registro de periodo rapido y privado, sin nada en medio. Abre la app, anota tu dia en segundos y ve cuando se espera tu proximo periodo.',
      features: [
        ['Registro en cinco segundos', 'Abre Raheva, marca el dia y sigue con tu vida. Sin pop-ups ni cuestionarios.'],
        ['Saber que viene', 'Ve cuando se espera tu proximo periodo, con un widget opcional de dias restantes. Las predicciones se calculan en tu dispositivo.'],
        ['Calendario e historial', 'Recorre ciclos pasados con un calendario claro y vuelve a los detalles de un dia.'],
        ['Sintomas a tu manera', 'Anota sintomas y notas cortas, y ajusta la lista a tu forma de registrar.'],
        ['Exporte para el medico', 'Crea un resumen claro de tus ciclos para guardarlo o llevarlo a una cita.'],
        ['Discreta por diseno', 'Un look sobrio, palabras suaves y recordatorios vagos en la pantalla bloqueada. Tu historial se queda en tu dispositivo.'],
      ],
      faqs: [
        ['Que es Raheva?', 'Raheva es un registro de periodo rapido y privado para iPhone. Anota tu dia en segundos y ve cuando se espera tu proximo periodo, sin cuenta ni configuracion larga.'],
        ['Raheva predice mi proximo periodo?', 'Si. Raheva estima la fecha esperada a partir de tu historial. Las predicciones se calculan en tu dispositivo y mejoran con el tiempo.'],
        ['Puedo anotar sintomas y notas?', 'Si. Marca sintomas, anade notas cortas y guarda los detalles del dia junto a tu ciclo.'],
        ['Es Raheva privada?', 'Si. Tus datos de ciclo estan disenados para quedarse en tu dispositivo y no se envian a los servidores de Pretty Toolkit.'],
        ['Puedo usar Raheva como anticonceptivo?', 'No. Las predicciones son estimaciones, no consejo medico ni un metodo anticonceptivo. Habla siempre con un profesional de salud.'],
        ['Tiene Raheva un widget?', 'Si. Un widget opcional puede mostrar los dias restantes hasta tu proximo periodo.'],
      ],
    },
    postivo: {
      tagline: 'El ayuno, sin complicaciones.',
      description: 'Un temporizador de ayuno intermitente sereno. Empieza tu ayuno con un toque, ve en que fase esta tu cuerpo y terminalo sin culpa: sin cuenta y totalmente sin conexion.',
      features: [
        ['Temporizador de un toque', 'Empieza y para tu ayuno con un solo toque. Elige una ventana clasica como 16:8 o crea la tuya, incluso los ayunos abiertos valen.'],
        ['Conoce tu fase', 'Una linea de tiempo suave muestra la fase en la que probablemente esta tu cuerpo, con explicaciones claras y matices honestos.'],
        ['Sin culpa, nunca', 'Termina un ayuno antes y Postivo simplemente registra lo que hiciste. Sin rachas rotas, sin pantallas de verguenza.'],
        ['Peso, agua y tendencias', 'Sigue el peso, el IMC y el agua del dia junto a tus ayunos, con graficos limpios que se quedan en tu dispositivo.'],
        ['Copias que controlas tu', 'Tu historial puede respaldarse en tu propio iCloud Drive o exportarse como archivo. Restaura cuando quieras, nada vive en nuestros servidores.'],
        ['Sin conexion y privado', 'El temporizador nunca necesita internet. Sin cuenta, tu historial de ayunos se queda en tu dispositivo.'],
      ],
      faqs: [
        ['Que es Postivo?', 'Postivo es un temporizador de ayuno intermitente sereno para iPhone. Empiezas un ayuno con un toque, sigues el progreso en un anillo simple y aprendes en que fase esta tu cuerpo segun pasan las horas. No hay cuenta que crear y funciona sin conexion.'],
        ['Que horarios de ayuno admite Postivo?', 'Todos los clasicos: 12:12, 14:10, 16:8, 20:4, mas ventanas personalizadas, ayunos largos y ayunos abiertos. Puedes cambiar de plan cuando quieras y Postivo sugiere un punto de partida segun cuando sueles comer.'],
        ['Que son las fases del ayuno?', 'Segun avanza un ayuno, el cuerpo pasa por fases como el fin de la digestion o el aumento de la quema de grasa. Postivo muestra una linea de tiempo aproximada con explicaciones claras. Los tiempos varian de una persona a otra y las fases son educativas, no una medicion medica.'],
        ['Es Postivo privada?', 'Si. Tu historial de ayunos, tu peso y tus registros de agua se guardan en tu dispositivo, y Postivo no tiene cuenta. La app solo envia estadisticas de uso anonimas, por ejemplo las funciones que se usan y que un ayuno se ha empezado o terminado, nunca tus registros de peso o agua. Las copias opcionales van a tu propio iCloud Drive o a un archivo que elijas, nunca a servidores de Pretty Toolkit.'],
        ['Funciona Postivo con Salud?', 'Si, de forma opcional. Puedes activar la sincronizacion para guardar tu peso y tus ayunos completados en Salud. Esta desactivada por defecto, pide permiso primero y se puede desactivar cuando quieras.'],
        ['Es el ayuno intermitente adecuado para mi?', 'Postivo es un temporizador y un acompanante para aprender, no consejo medico. El ayuno no es adecuado para todo el mundo, incluidas personas embarazadas, menores de 18 anos o con ciertas condiciones. Habla con un profesional sanitario antes de cambiar como comes.'],
      ],
    },
    balanza: {
      tagline: 'Tu numero, con calma.',
      description: 'Una calculadora de IMC y un registro de peso pensados para la claridad. Tu numero en diez segundos, tu tendencia en una linea y exactamente cuanto falta: gratis, sin cuenta y sin que nada de lo que anotas salga de tu iPhone.',
      features: [
        ['Tu numero en diez segundos', 'Escribe tu altura y tu peso y ahi esta tu IMC. Sin cuenta, sin registro, sin preguntas de inicio: abres la app y tienes tu respuesta, en kilos, libras o stones.'],
        ['Una lectura, no un veredicto', 'Balanza te muestra donde estas sin sermones. La etiqueta de categoria se queda discreta junto a tu numero, y puedes ocultarla del todo si prefieres solo ver como se mueve el numero.'],
        ['Ve como se acorta la distancia', 'Fija el peso al que te diriges, hacia arriba o hacia abajo, y cada registro actualiza una sola linea clara: cuanto falta. Lo alcanzas y el modo mantenimiento toma el relevo, asi que quedarte donde estas tambien cuenta como ganar.'],
        ['Semanas de dudas se convierten en una linea clara', 'Anotar un peso lleva segundos y el grafico hace el resto: dejas de preguntarte si funciona y simplemente lo ves. Hay un recordatorio diario si lo quieres, apagado hasta que tu lo enciendas, a la hora que elijas.'],
        ['Tu historial sobrevive a tu proximo iPhone', 'La copia automatica en tu propio iCloud devuelve cada registro en un telefono nuevo, y una exportacion CSV con un toque te da una copia que es tuya, que ademas puedes volver a importar.'],
        ['Solo tuyo, siempre', 'Balanza no recopila nada. Sin cuenta, sin analiticas, sin seguimiento: tu peso, tu objetivo y tu historial se quedan en tus dispositivos y en tu propio iCloud.'],
      ],
      faqs: [
        ['Que es Balanza?', 'Balanza es una calculadora de IMC y un registro de peso gratuitos para iPhone. Escribes tu altura y tu peso y tienes tu numero al momento, sin cuenta ni registro. Si sigues, se convierte en un diario de peso tranquilo: un objetivo que se acerca, un grafico de tendencia y un modo mantenimiento para cuando la meta es quedarte donde estas.'],
        ['Como calcula Balanza el IMC y que significan las categorias?', 'Balanza usa la formula estandar, tu peso dividido por el cuadrado de tu altura, y coloca el resultado en los rangos habituales. Esos rangos son una referencia amplia de cribado, no un juicio sobre ti: no dicen nada de tu musculatura, tu complexion o tu edad. Si prefieres no ver la etiqueta, puedes ocultarla y quedarte solo con tu numero.'],
        ['Puedo seguir mi peso a lo largo del tiempo?', 'Si. Registrar un peso lleva segundos y Balanza guarda todo el historial: un grafico de tendencia, tu IMC en cada punto y una cuenta atras clara hacia el peso al que te diriges, hacia arriba o hacia abajo. Cuando llegas, el modo mantenimiento vigila tu franja en vez de la distancia.'],
        ['Es Balanza privada?', 'Si, del todo. Balanza no recopila nada: no hay cuenta, ni analiticas, ni seguimiento de ningun tipo. Tu altura, tu peso, tu objetivo y tu historial viven en tu dispositivo y en tu propio iCloud, al que solo llegas tu. El manifiesto de privacidad de la app declara cero tipos de datos recopilados.'],
        ['Puedo sacar mis datos o pasarlos a un telefono nuevo?', 'Las dos cosas. La copia de seguridad en iCloud es automatica y va a tu propia cuenta, asi que al iniciar sesion en un iPhone nuevo recuperas tu historial. Y cuando quieras una copia tuya, una exportacion CSV con un toque te da un archivo que puedes guardar, abrir en una hoja de calculo o volver a importar en Balanza.'],
        ['Es Balanza gratis?', 'Si. Todo lo descrito aqui funciona desde el primer momento, no hay nada que desbloquear.'],
        ['Deberia tomar decisiones de salud a partir de mi IMC?', 'No. Balanza es una herramienta general de cribado y seguimiento, no un dispositivo medico, y nada en la app es un diagnostico ni consejo medico. El IMC es una medida amplia que no tiene en cuenta la masa muscular, la complexion, la edad ni tu salud individual. Habla con un profesional cualificado antes de tomar decisiones sobre tu salud.'],
      ],
    },
    esynit: {
      tagline: 'Firmado y devuelto, esta noche.',
      description: 'Firma un PDF en tu iPhone y devuelvelo esa misma tarde. Dibuja, escribe o fotografia tu firma, rellena fechas y datos con un toque y comparte un PDF terminado y aplanado: todo en tu telefono, sin cuenta, y nada de lo que firmas sale del dispositivo.',
      features: [
        ['Firmado antes de que acabe el dia', 'El documento llega a tu correo, lo abres, lo firmas y ya va de vuelta. Sin impresora, sin escaner y sin esperar a estar otra vez delante de un escritorio.'],
        ['Tu firma, guardada y lista', 'Dibujala, escribela en un estilo manuscrito o fotografia la que ya usas: Esynit la separa limpiamente del papel. Se guarda una vez, esta lista en cada documento y puedes rehacerla cuando quieras.'],
        ['Fechas, nombres y datos con un toque', 'Toca donde el formulario pide una fecha, un nombre, una direccion o una casilla y queda relleno, con el formato de fecha de tu idioma y tus datos guardados a un toque. Se acabo el pellizcar sobre una casilla diminuta.'],
        ['Nada de lo que firmas sale de tu iPhone', 'No hay cuenta, ni subida, ni servidor. Todo el proceso de firma funciona en modo avion, porque tus documentos simplemente se quedan donde ya estan.'],
        ['La firma forma parte de la pagina', 'Al exportar se aplana todo dentro del propio documento: lo que enviaste es lo que abren, con tu firma dibujada en la pagina y no pegada encima.'],
        ['Una errata no te cuesta el formulario', 'Cada cambio se guarda solo, deshacer retrocede todo lo que haga falta y un documento ya firmado se reabre totalmente editable. El papeleo deja de ser lo que te bloquea la tarde.'],
      ],
      faqs: [
        ['Que es Esynit?', 'Esynit es una app para firmar PDF en el iPhone. Abre el documento que necesita tu firma, colocala, rellena las fechas, los nombres y los datos que pida y devuelve el PDF terminado, normalmente en menos de un minuto. No hay cuenta que crear y el proceso de firma ocurre entero en tu telefono.'],
        ['Como firmo un PDF con Esynit?', 'Abre el PDF en Esynit desde Archivos o desde un adjunto del correo, toca el punto que pide tu firma y colocala. Anade la fecha, tu nombre, una direccion o una marca de verificacion igual, un toque cada vez. Cuando el formulario este completo, exportalo y devuelvelo por Mail, Mensajes o la app que ya uses.'],
        ['Puedo usar mi firma real?', 'Si. Dibujala con el dedo, escribela en uno de los estilos manuscritos o fotografia la que ya usas: Esynit quita el papel de detras y deja solo la tinta. Tu firma queda guardada para la proxima vez y puedes rehacerla o sustituirla cuando quieras; nunca se bloquea.'],
        ['Es Esynit privada?', 'Si. Tus documentos, tu firma y los datos que guardas se quedan en tu iPhone. No hay cuenta, no se sube nada y Pretty Toolkit no ve ningun documento. La app solo registra estadisticas de uso anonimas, por ejemplo que pantallas se abren, que nunca se vinculan contigo ni incluyen nada de tus documentos.'],
        ['Funciona Esynit sin conexion?', 'Del todo. Todo el proceso, importar un documento, firmarlo, rellenarlo y exportar el PDF terminado, ocurre en tu dispositivo sin ninguna conexion. Puedes firmar en un avion y compartirlo nada mas aterrizar.'],
        ['Puedo corregir un error despues de firmar?', 'Si. Todo lo que colocas se puede mover, redimensionar, editar o deshacer, y un documento ya exportado se reabre totalmente editable: un digito mal nunca significa repetir el formulario entero. Tu trabajo se guarda de forma continua, aunque cierres la app a medias.'],
        ['Tiene validez legal un documento firmado en Esynit?', 'Esynit coloca tu firma en el documento y la aplana en la pagina. No emite certificados ni es un servicio de firma electronica cualificada o certificada. Que un documento firmado se acepte depende de la ley que se te aplique y de las partes implicadas: comprueba que exige tu documento antes de confiar en el.'],
      ],
    },
    swipeve: {
      tagline: 'Un deslizamiento y el espacio vuelve.',
      description: 'Un limpiador de fotos que te devuelve el almacenamiento sin jugar con tus recuerdos. Swipeve encuentra las tomas casi identicas, las capturas de pantalla y los videos pesados escondidos en tu biblioteca, y los dejas ir mes a mes con un deslizamiento: todo ocurre en tu iPhone y nada se va sin tu permiso.',
      features: [
        ['Mira adonde se fue el espacio de verdad', 'Swipeve lee tu biblioteca real y muestra los gigabytes atrapados en rafagas casi identicas, duplicados exactos, capturas de pantalla, tus archivos mas pesados y tus videos mas largos. Tus cifras, medidas sobre tus propias fotos, antes de decidir nada.'],
        ['Un mes, un par de minutos', 'Enfrenta un solo mes en lugar de once anos. Guarda o deja ir con un deslizamiento, mira como se tachan los meses detras de ti y para cuando quieras: tu sitio sigue ahi cuando vuelvas.'],
        ['La que se queda ya esta elegida', 'En cada serie casi identica se elige por ti la mejor toma y se muestra a pantalla completa: te quedas con la buena y dejas ir las casi copias. Si no estas de acuerdo, cambia con un toque.'],
        ['Videos mas ligeros, nada perdido', 'Aligera los videos que mas sitio ocupan, con la fecha y los detalles copiados exactamente. La copia mas ligera se crea y se comprueba antes de dejar ir el original, asi que nada se cambia a ciegas.'],
        ['Nada desaparece a tus espaldas', 'Cada borrado pasa por la confirmacion de Apple, que dice cuantas fotos y cuanto espacio exactamente. Despues todo espera 30 dias en Eliminados recientemente, asi que cambiar de idea no cuesta nada.'],
        ['Nunca sale de tu iPhone', 'Analizar, comparar, revisar y borrar ocurre en tu dispositivo. Sin cuenta, sin inicio de sesion y sin subir una sola foto. En modo avion un mes se limpia igual que con Wi-Fi.'],
      ],
      faqs: [
        ['Que es Swipeve?', 'Swipeve es una app de limpieza del almacenamiento de fotos para iPhone. Analiza tu biblioteca real, encuentra las tomas similares, los duplicados exactos, las capturas de pantalla, los archivos mas pesados y los videos mas grandes, y los dejas ir mes a mes con un deslizamiento. Cada borrado pasa por la confirmacion de Apple y sigue recuperable 30 dias en Eliminados recientemente.'],
        ['Cuanto espacio voy a recuperar?', 'Depende de tu biblioteca, y Swipeve no lo adivina. Analiza tus fotos reales, te muestra los gigabytes que hay de verdad en cada categoria antes de que toques nada y despues solo informa del espacio realmente recuperado.'],
        ['Puedo recuperar una foto si cambio de idea?', 'Si. Swipeve borra solo a traves de iOS, que mueve las fotos a Eliminados recientemente en la app Fotos. Ahi esperan 30 dias y puedes restaurarlas desde Fotos durante ese plazo.'],
        ['Swipeve borra algo por su cuenta?', 'Nunca. Nada se va sin una confirmacion que dice cuantos elementos y cuanto espacio exactamente, y todo lo que decides conservar se recuerda para no volver a proponertelo. Los favoritos y tus albumes con nombre quedan protegidos antes incluso del primer analisis.'],
        ['Mis fotos son privadas?', 'Si. Tus fotos nunca salen de tu iPhone. Analizar, comparar, revisar y borrar ocurre en tu dispositivo, no hay cuenta ni inicio de sesion y no se sube ni una sola imagen. La app funciona sin ninguna conexion.'],
        ['Que le pasa a un video cuando Swipeve lo aligera?', 'Se crea una copia mas ligera con la fecha y los detalles del original copiados exactamente, y se comprueba que existe antes de dejar ir el original. El original pasa entonces a Eliminados recientemente como todo lo demas, asi que sigue recuperable 30 dias.'],
      ],
    },
  },
    delayo: {
      tagline: 'Una pulsacion y ganas tiempo.',
      description: 'Llega el antojo, pulsas un boton y empieza una espera. Al final fumas o lo dejas pasar: las dos respuestas valen aqui. La espera se alarga a su propio ritmo, tu curva ensena el control que vuelve, y todo se queda en tu telefono.',
      features: [
        ['Una pulsacion, en el momento justo', 'Llega el antojo, pulsas una vez y la espera ya corre. Sin preguntas antes, sin ajustes, sin nada por medio. Cigarrillos, vapeo, snus o bolsitas: la app habla de tu habito como lo haces tu.'],
        ['La espera se alarga sola', 'Nunca tienes que decidir cuanto aguantar. La siguiente espera se ajusta a la ultima que terminaste de verdad, asi que el hueco entre antojos se abre poco a poco en vez de todo de golpe.'],
        ['Fumar o dejarlo pasar. Sin sermones.', 'Dos respuestas al final de una espera, un toque cada una, registradas con la misma calma. Fuma antes si lo necesitas: nada se rine, nada se aplaude, y no hay ninguna racha esperando a romperse.'],
        ['Mira como vuelve tu control', 'Una curva dibujada con tus propias pulsaciones: cuanto aguantas ahora y cuantos antojos trajo el dia. Tu espera mas larga queda como tu record. Los numeros de otros no aparecen por ningun lado.'],
        ['Listo para dejarlo? Activalo.', 'El modo dejarlo del todo convierte la misma pantalla en tu contador de dias sin fumar, y cada insignia que llega sale de tu propio historial, no se regala por aparecer.'],
        ['Nunca sale de tu telefono', 'Cada respuesta, cada antojo y cada espera se guarda en tu dispositivo y en ningun otro sitio. Sin cuenta, sin inicio de sesion, sin subir nada. Delayo funciona igual sin ninguna conexion.'],
      ],
      faqs: [
        ['Que es Delayo?', 'Delayo es un boton que te hace ganar tiempo. Cuando llega el antojo lo pulsas, empieza una espera y al final fumas o registras que paso. La espera crece a su propio ritmo y tu curva ensena cuanto mas aguantas que antes. Sirve para cigarrillos, vapeo y snus o bolsitas.'],
        ['Cuanto dura la espera?', 'Empieza corta, a proposito. A partir de ahi cada nueva espera se ajusta a la ultima que terminaste de verdad, asi que el ritmo sigue lo que puedes hacer y no un plan sobre el papel. Si fumas antes, el nivel simplemente se queda donde esta.'],
        ['Que pasa si fumo antes de que acabe?', 'Pulsas una vez, queda registrado y ya esta. Fumar antes siempre esta disponible, nunca se trata como un fracaso y no hay ninguna racha que perder. La siguiente espera arranca desde donde estas.'],
        ['Delayo sirve para vapeo o snus?', 'Si. Eliges cigarrillos, vapeo, o snus y bolsitas al configurar la app, y el texto cambia en todas partes para encajar con lo que usas de verdad.'],
        ['Tengo que dejarlo?', 'No. Delayo esta construido alrededor de esperar un poco mas que ayer, y esa es una forma completa de usarlo. El dia que decidas dejarlo, el modo dejarlo del todo esta ahi y cuenta tus dias sin fumar desde ese momento.'],
        ['Es privada mi informacion?', 'Si. Tus respuestas, tus antojos y tus esperas se quedan en tu telefono, en el almacenamiento propio de la app. No hay cuenta ni inicio de sesion, y no se envia nada ni a nosotros ni a nadie mas.'],
      ],
    },
    kantevo: {
      tagline: 'Una sola vuelta. El informe en mano.',
      description: 'El bano tiene tres cosas mal y una sola foto no puede ensenarlas. Haces cuatro, dibujas una flecha sobre el azulejo agrietado, pones el nombre de la estancia y sigues. Cuando llegas a la furgoneta la lista se ha numerado sola y el informe esta listo. Da la vuelta una vez, entregalo antes de irte y se tu quien entrega la lista que de verdad se atiende.',
      features: [
        ['Tantas fotos como pida el defecto', 'Haz varias seguidas sin salir del elemento, o trae cuantas quieras del carrete en una sola importacion. Nada de un defecto se queda sin registrar por falta de sitio.'],
        ['Marcalo en la foto, alli mismo', 'El lienzo de anotacion se abre con el disparador, no tres toques despues. Flecha, circulo, trazo a mano alzada y texto van directos sobre la imagen, en varios grosores, y puedes cambiarlos mas tarde.'],
        ['Una lista que se mantiene en orden sola', 'Los elementos se numeran solos. Borra uno y el resto se renumera. Arrastra uno y su numero le sigue. Busqueda, orden, seleccion multiple y borrado en bloque siguen rapidos con 300 elementos con fotos, sin cobertura.'],
        ['El informe que ibas a escribir esta noche', 'Hecho en el telefono, sin cobertura, como un PDF de verdad cuyo texto se puede seleccionar en lugar de una foto de una pagina: tu encabezado y tu pie, los numeros de pagina y saltos que nunca parten un elemento en dos. Fotos lo bastante grandes para servir de prueba. Lees cada pagina antes que nadie.'],
        ['Tu nombre en el documento', 'Tu logo con su propia forma, el nombre de tu empresa, un color de acento y una foto de portada. Firma una vez en Ajustes y tu firma va en cada informe, y quien lo recibe puede firmar en la entrega, para que lo que llega a sus manos parezca salido de una oficina y no de un telefono.'],
        ['Nunca sale de tu telefono', 'Se guarda mientras escribes, sin cuenta que crear y sin subir nada a nosotros. Tus fotos y tus informes se quedan en tu dispositivo y en tu propio iCloud Drive, y la ubicacion se quita de cada foto mientras no la actives tu mismo.'],
      ],
      faqs: [
        ['Que es Kantevo?', 'Kantevo es una app de lista de repasos y auditoria de obra para quien recorre la obra. Fotografias un defecto tantas veces como haga falta, lo marcas sobre la foto alli mismo, pones el nombre de la estancia, y la lista numerada se convierte en un informe PDF que puedes entregar antes de irte. Se hace en el telefono, sin cobertura y sin cuenta.'],
        ['Cuantas fotos admite un elemento?', 'Tantas como pida el defecto. Puedes hacer varias seguidas sin salir del elemento, o traer cuantas quieras del carrete en una sola importacion. No hay limite por elemento ni por importacion.'],
        ['Funciona Kantevo sin cobertura?', 'Si, del todo. La captura, la anotacion, la lista y el informe PDF final se hacen en el dispositivo. Nada espera a una conexion, porque nada se envia a ningun sitio.'],
        ['Puedo poner mi propia marca en el informe?', 'Si. Tu logo con su propia forma, el nombre de tu empresa, un color de acento y una foto de portada, mas una firma que dibujas una vez en Ajustes y se reutiliza en cada informe. Quien recibe el informe puede firmar en la entrega. Un campo que dejas vacio no imprime nada, asi que la portada nunca ensena un texto de relleno.'],
        ['Puede cada gremio recibir solo sus elementos?', 'Si. Pon un gremio en un elemento y exporta su lista por separado, para que el electricista lea electricidad y el yesero lea yeso. Cuando un elemento queda arreglado lo marcas y adjuntas la foto de despues, y el informe separa lo hecho de lo que sigue pendiente.'],
        ['Es privada mi informacion?', 'Si. Tus fotos y tus informes se quedan en tu dispositivo y en tu propio iCloud Drive, y no se sube nada a nosotros. No hay cuenta ni inicio de sesion, la ubicacion se quita de cada foto mientras no la actives tu mismo, y la etiqueta de privacidad de la App Store indica que no se recopilan datos.'],
      ],
    },
  de: {
    sincefy: {
      tagline: 'Countdowns, schoen gemacht.',
      description: 'Eine Countdown-App fuer wichtige Tage: Geburtstage, Hochzeiten, Reisen und Meilensteine. Schoen auf deinem Screen und spaeter als Erinnerung.',
      features: [
        ['Live-Countdowns', 'Widgets fuer Home Screen, Lock Screen und StandBy.'],
        ['Themes nach Geschmack', 'Mauve Themes, sanfte Fotohintergruende und Farben pro Ereignis.'],
        ['Weiterzaehlen danach', 'Nach dem Datum wird der Countdown zur Erinnerung.'],
        ['Lock-Screen-Widgets', 'Rechteckige und runde Widgets fuer schnelle Blicke.'],
        ['Sanfte Erinnerungen', 'Optionale lokale Hinweise vor dem Ereignis.'],
        ['Sorgfaeltig gestaltet', 'Elegante Ziffern, VoiceOver, Dynamic Type, Haptik und Reduce Motion.'],
      ],
      faqs: [
        ['Was ist Sincefy?', 'Sincefy ist eine Countdown-App fuer iPhone mit schoenen Widgets fuer wichtige Daten.'],
        ['Wie funktionieren die Widgets?', 'Fuege ein Sincefy Widget in iOS hinzu und waehle den Countdown. Es aktualisiert sich automatisch.'],
        ['Funktioniert Sincefy offline?', 'Ja. Countdowns, Themes und Fotos bleiben auf deinem Geraet.'],
        ['Ist Sincefy privat?', 'Ja. Namen, Daten und Fotos werden nicht auf unsere Server geladen.'],
        ['Kann es nach dem Datum weiterzaehlen?', 'Ja. Nach dem Ereignis wird daraus ein Zaehler seit diesem Tag.'],
        ['Welche iPhones werden unterstuetzt?', 'Moderne iPhones mit aktuellen iOS-Versionen.'],
      ],
    },
    luxira: {
      tagline: 'Schoen scannen.',
      description: 'Ein QR- und Barcode-Scanner, der so elegant ist wie der Rest deines iPhones. Scannen, erstellen und organisieren.',
      features: [
        ['Sofort scannen', 'QR-Codes und 9 Barcode-Formate in Echtzeit.'],
        ['QR-Code-Ersteller', 'QR-Codes fuer Links, Text, WLAN, Kontakte und soziale Plattformen.'],
        ['Verlauf und Favoriten', 'Jeder Scan bleibt auffindbar mit Suche und Favoriten.'],
        ['Galerie und manuelle Eingabe', 'Scanne aus Fotos oder gib Codes manuell ein.'],
        ['Teilen und exportieren', 'Teile Scans und speichere erstellte QR-Codes.'],
        ['Sorgfaeltiges Design', 'Sanfte Palette, Haptik, Dynamic Type und VoiceOver.'],
      ],
      faqs: [
        ['Was ist Luxira?', 'Luxira ist ein QR- und Barcode-Scanner fuer iPhone, der Codes in Echtzeit liest.'],
        ['Ist Luxira kostenlos?', 'Ja. Kernfunktionen sind kostenlos, mit optionalem Premium-Upgrade.'],
        ['Funktioniert Luxira offline?', 'Ja. Scannen, Erstellen und Verlauf laufen auf dem Geraet.'],
        ['Wie erstelle ich einen QR-Code?', 'Oeffne Create, waehle Inhalt und Stil und speichere oder teile den Code.'],
        ['Ist Luxira sicher?', 'Ja. Scan-Daten bleiben auf deinem iPhone.'],
        ['Kann ich Screenshots scannen?', 'Ja. Waehle ein Bild ueber den iOS-Fotoauswahldialog.'],
        ['Welche Formate werden unterstuetzt?', 'QR-Codes und 9 gaengige Barcode-Formate.'],
        ['Hat Luxira Accessibility?', 'Ja. Dynamic Type, VoiceOver und Haptik sind enthalten.'],
      ],
    },
    sopora: {
      tagline: 'Schlaf, einfach notiert.',
      description: 'Ein ruhiges Schlafjournal fuer Naechte, die du verstehen moechtest. Notiere Schlafzeit, Gefuehl und Faktoren.',
      features: [
        ['Manuelles Schlafjournal', 'Schlafenszeit, Aufwachzeit und Erholung in Sekunden erfassen.'],
        ['Immer editierbar', 'Zeiten korrigieren, Notizen ergaenzen oder Naechte loeschen.'],
        ['Alltagsfaktoren', 'Koffein, Stress, Sport, Bildschirme, Reisen und mehr markieren.'],
        ['Sanfte Muster', 'Dauer, Erholung und Zusammenhaenge ohne falsche Praezision.'],
        ['Deine Daten', 'CSV/JSON exportieren und Sopora Backups wiederherstellen.'],
        ['Privat gestaltet', 'Kein Mikrofon, kein Zwangskonto, keine erfundenen Schlafphasen.'],
      ],
      faqs: [
        ['Was ist Sopora?', 'Sopora ist ein einfaches Schlafjournal fuer iPhone.'],
        ['Trackt Sopora automatisch?', 'Nein. Sopora ist bewusst manuell, privat und editierbar.'],
        ['Kann ich alte Eintraege bearbeiten?', 'Ja. Jeder Eintrag kann spaeter geaendert werden.'],
        ['Was sind Alltagsfaktoren?', 'Tags wie Koffein, Stress oder Bildschirmzeit, um Muster zu erkennen.'],
        ['Ist Sopora privat?', 'Ja. Eintraege, Notizen und Erinnerungen bleiben auf deinem Geraet.'],
        ['Gibt es Erinnerungen?', 'Ja, optionale lokale Erinnerungen.'],
      ],
    },
    logfd: {
      tagline: 'Notieren. Dort lassen.',
      description: 'Ein ruhiges Tagebuch fuer Essen und Einnahmen im Alltag. Schreib auf, was du gegessen, getrunken oder getan hast.',
      features: [
        ['Schnell frei notieren', 'Mahlzeit, Getraenk, Supplement, Medikament oder Training mit Zeitstempel.'],
        ['Einfache Kategorien', 'Der Tag bleibt klar mit Food, Drink und Other.'],
        ['Dein Tag im Kontext', 'Vergangene Tage mit Kalender ansehen.'],
        ['Wichtiges finden', 'Suche und Filter ohne Tabellengefuehl.'],
        ['Export bei Bedarf', 'PDF- oder CSV-Exporte erstellen.'],
        ['Ruhig gestaltet', 'Keine Kalorien, kein Urteil.'],
      ],
      faqs: [
        ['Was ist logfd?', 'logfd ist ein einfaches Tagebuch fuer Essen und Einnahmen auf iPhone.'],
        ['Was kann ich notieren?', 'Essen, Getraenke, Supplements, Medikamente und Bewegung.'],
        ['Zaehlt logfd Kalorien?', 'Nein. Es ist ein freies Tagebuch, kein Kalorienzaehler.'],
        ['Kann ich suchen oder exportieren?', 'Ja. Suche, Kalenderverlauf und PDF/CSV-Export sind vorgesehen.'],
        ['Ist logfd privat?', 'Ja. Das Tagebuch ist darauf ausgelegt, auf deinem Geraet zu bleiben.'],
      ],
    },
    bpivy: {
      tagline: 'Dein Blutdruck, schoen notiert.',
      description: 'Ein ruhiges Blutdrucktagebuch fuer Werte, die du mit deinem eigenen Messgeraet misst. Trends, Erinnerungen und Exporte fuer den Arzt.',
      features: [
        ['Manuell eintragen', 'Notiere Systole, Diastole, Puls, Uhrzeit, Arm, Position und Notizen von deinem eigenen Messgeraet.'],
        ['Klare Kategorien', 'Lesbare Blutdruckkategorien neben jedem Wert, nie nur ueber Farbe vermittelt.'],
        ['Verlauf und Kalender', 'Gehe zu frueheren Tagen zurueck und sieh, wann Werte erfasst wurden.'],
        ['Ruhige Trends', 'Durchschnitte, Verteilungen und sanfte Diagramme ohne Alarmgefuehl.'],
        ['Export fuer den Arzt', 'Erstelle klare PDF- oder CSV-Berichte zum Aufbewahren oder Teilen beim Termin.'],
        ['Privat und sorgsam', 'Werte bleiben auf deinem Geraet. BPIVY ist ein Tagebuch, keine medizinische Beratung.'],
      ],
      faqs: [
        ['Was ist BPIVY?', 'BPIVY ist ein Blutdrucktagebuch fuer iPhone. Du misst mit deinem eigenen Messgeraet und traegst die Werte in die App ein.'],
        ['Misst BPIVY Blutdruck?', 'Nein. BPIVY misst keinen Blutdruck und macht dein Telefon nicht zu einem Medizinprodukt.'],
        ['Kann ich Werte mit meinem Arzt teilen?', 'Ja. BPIVY ist fuer klare PDF- und CSV-Exporte gedacht, die du zum Termin mitnehmen kannst.'],
        ['Gibt es Erinnerungen?', 'Ja, optionale lokale Erinnerungen koennen dich ans Eintragen erinnern.'],
        ['Ist BPIVY privat?', 'Ja. Werte, Notizen, Erinnerungen und Exporte bleiben unter deiner Kontrolle auf deinem Geraet.'],
        ['Ist BPIVY medizinische Beratung?', 'Nein. BPIVY ist ein persoenliches Tagebuch, keine Diagnose, Behandlung oder Notfallhilfe. Besprich Werte immer mit Fachpersonal.'],
      ],
    },
    raheva: {
      tagline: 'Dein Zyklus, diskret notiert.',
      description: 'Ein schneller, privater Perioden-Tracker ohne Huerden. App oeffnen, den Tag in Sekunden eintragen und sehen, wann die naechste Periode erwartet wird.',
      features: [
        ['Eintrag in fuenf Sekunden', 'Raheva oeffnen, den Tag markieren, fertig. Keine Pop-ups, keine Frageboegen.'],
        ['Wissen, was kommt', 'Sieh auf einen Blick, wann die naechste Periode erwartet wird, mit optionalem Widget fuer die verbleibenden Tage. Prognosen werden auf deinem Geraet berechnet.'],
        ['Kalender und Verlauf', 'Blaettere durch vergangene Zyklen mit einem klaren Kalender und finde die Details eines Tages wieder.'],
        ['Symptome auf deine Art', 'Halte Symptome und kurze Notizen fest und passe die Liste an dein Tracking an.'],
        ['Export fuer den Arzttermin', 'Erstelle eine klare Uebersicht deiner Zyklen zum Aufbewahren oder Mitnehmen.'],
        ['Diskret by Design', 'Gedecktes Design, sanfte Worte und vage Erinnerungen auf dem Sperrbildschirm. Dein Verlauf bleibt auf deinem Geraet.'],
      ],
      faqs: [
        ['Was ist Raheva?', 'Raheva ist ein schneller, privater Perioden-Tracker fuer iPhone. Trage deinen Tag in Sekunden ein und sieh, wann die naechste Periode erwartet wird, ohne Konto und ohne lange Einrichtung.'],
        ['Sagt Raheva meine naechste Periode voraus?', 'Ja. Raheva schaetzt den erwarteten Termin aus deinem Verlauf. Prognosen werden auf deinem Geraet berechnet und werden mit der Zeit stabiler.'],
        ['Kann ich Symptome und Notizen festhalten?', 'Ja. Markiere Symptome, ergaenze kurze Notizen und behalte die Details eines Tages bei deinem Zyklus.'],
        ['Ist Raheva privat?', 'Ja. Deine Zyklusdaten bleiben auf deinem Geraet und werden nicht an Pretty Toolkit Server gesendet.'],
        ['Kann ich Raheva zur Verhuetung nutzen?', 'Nein. Prognosen sind Schaetzungen, keine medizinische Beratung und keine Verhuetungsmethode. Besprich Fragen immer mit Fachpersonal.'],
        ['Hat Raheva ein Widget?', 'Ja. Ein optionales Widget kann die verbleibenden Tage bis zur naechsten Periode anzeigen.'],
      ],
    },
    postivo: {
      tagline: 'Fasten, ganz einfach.',
      description: 'Ein ruhiger Timer fuer intermittierendes Fasten. Starte dein Fasten mit einem Tippen, sieh in welcher Phase dein Koerper ist und beende es ohne schlechtes Gewissen: ohne Konto und komplett offline.',
      features: [
        ['Timer mit einem Tippen', 'Starte und stoppe dein Fasten mit einem einzigen Tippen. Waehle ein klassisches Fenster wie 16:8 oder dein eigenes, auch offene Fastenzeiten sind moeglich.'],
        ['Deine Phase kennen', 'Eine ruhige Zeitleiste zeigt, in welcher Phase dein Koerper mit den Stunden wahrscheinlich ist, mit klaren Erklaerungen und ehrlichen Einschraenkungen.'],
        ['Nie ein schlechtes Gewissen', 'Beende ein Fasten frueher und Postivo notiert einfach, was du gemacht hast. Keine gebrochenen Serien, keine beschaemenden Bildschirme.'],
        ['Gewicht, Wasser und Trends', 'Behalte Gewicht, BMI und das Wasser des Tages neben deinen Fastenzeiten im Blick, mit klaren Diagrammen, die auf deinem Geraet bleiben.'],
        ['Backups in deiner Hand', 'Dein Verlauf kann in deinem eigenen iCloud Drive gesichert oder als Datei exportiert werden. Stelle jederzeit wieder her, nichts liegt auf unseren Servern.'],
        ['Offline und privat', 'Der Timer braucht nie Internet. Ohne Konto bleibt dein Fastenverlauf auf deinem Geraet.'],
      ],
      faqs: [
        ['Was ist Postivo?', 'Postivo ist ein ruhiger Timer fuer intermittierendes Fasten fuer iPhone. Du startest mit einem Tippen, verfolgst den Fortschritt auf einem einfachen Ring und erfaehrst, in welcher Phase dein Koerper mit den Stunden wahrscheinlich ist. Es gibt kein Konto und die App funktioniert offline.'],
        ['Welche Fastenplaene unterstuetzt Postivo?', 'Alle Klassiker: 12:12, 14:10, 16:8, 20:4, dazu eigene Fenster, laengere und offene Fastenzeiten. Du kannst den Plan jederzeit aendern, und Postivo schlaegt einen Startpunkt vor, passend zu deinen ueblichen Essenszeiten.'],
        ['Was sind Fastenphasen?', 'Waehrend eines Fastens durchlaeuft der Koerper Phasen, etwa das Ende der Verdauung oder die zunehmende Fettverbrennung. Postivo zeigt eine ungefaehre Zeitleiste mit klaren Erklaerungen. Die Zeiten sind von Person zu Person verschieden, und die Phasen sind lehrreich, keine medizinische Messung.'],
        ['Ist Postivo privat?', 'Ja. Dein Fastenverlauf, dein Gewicht und deine Wassereintraege werden auf deinem Geraet gespeichert, und Postivo hat kein Konto. Die App sendet nur anonyme Nutzungsstatistiken, etwa welche Funktionen genutzt werden und dass ein Fasten gestartet oder beendet wurde, nie deine Gewichts- oder Wassereintraege. Optionale Backups gehen in dein eigenes iCloud Drive oder in eine Datei deiner Wahl, nie an Pretty Toolkit Server.'],
        ['Funktioniert Postivo mit Apple Health?', 'Ja, optional. Du kannst die Synchronisierung aktivieren, um Gewicht und abgeschlossene Fastenzeiten in Health zu speichern. Sie ist standardmaessig aus, fragt zuerst um Erlaubnis und laesst sich jederzeit abschalten.'],
        ['Ist intermittierendes Fasten das Richtige fuer mich?', 'Postivo ist ein Timer und Lernbegleiter, keine medizinische Beratung. Fasten ist nicht fuer alle geeignet, etwa nicht in der Schwangerschaft, unter 18 Jahren oder bei bestimmten Erkrankungen. Sprich mit einer Fachperson, bevor du deine Ernaehrung umstellst.'],
      ],
    },
    balanza: {
      tagline: 'Deine Zahl, ganz ruhig.',
      description: 'Ein BMI-Rechner und Gewichts-Tracker fuer ruhige Klarheit. Deine Zahl in zehn Sekunden, dein Verlauf in einer Linie und genau, wie weit es noch ist: kostenlos, ohne Konto, und nichts davon verlaesst dein iPhone.',
      features: [
        ['Deine Zahl in zehn Sekunden', 'Gib Groesse und Gewicht ein und dein BMI steht da. Ohne Konto, ohne Anmeldung, ohne Einrichtungsfragen: Du oeffnest die App und hast deine Antwort, in Kilogramm, Pfund oder Stones.'],
        ['Ein Wert, kein Urteil', 'Balanza zeigt, wo du stehst, ganz ohne Belehrung. Die Kategorie steht still neben deiner Zahl, und du kannst sie ganz ausblenden, wenn du lieber nur die Zahl beobachtest.'],
        ['Sieh den Abstand schrumpfen', 'Lege das Gewicht fest, auf das du zugehst, nach oben oder nach unten, und jeder Eintrag aktualisiert eine klare Zeile: wie viel noch fehlt. Erreicht? Dann uebernimmt der Halten-Modus, und Bleiben zaehlt genauso als Erfolg.'],
        ['Aus Wochen voller Zweifel wird eine klare Linie', 'Ein Gewicht einzutragen dauert Sekunden, den Rest macht das Diagramm: Du fragst dich nicht mehr, ob es wirkt, du siehst es. Eine taegliche Erinnerung gibt es, wenn du willst, ausgeschaltet bis du sie aktivierst, zu der Zeit, die du waehlst.'],
        ['Dein Verlauf ueberlebt dein naechstes iPhone', 'Das automatische Backup in deiner eigenen iCloud bringt jeden Eintrag auf ein neues Telefon zurueck, und ein CSV-Export mit einem Tippen gibt dir eine Kopie, die dir gehoert und die du auch wieder importieren kannst.'],
        ['Nur deins, immer', 'Balanza erhebt nichts. Kein Konto, keine Analysen, kein Tracking: Dein Gewicht, dein Ziel und dein Verlauf bleiben auf deinen Geraeten und in deiner eigenen iCloud.'],
      ],
      faqs: [
        ['Was ist Balanza?', 'Balanza ist ein kostenloser BMI-Rechner und Gewichts-Tracker fuer iPhone. Du gibst Groesse und Gewicht ein und bekommst deine Zahl sofort, ohne Konto und ohne Anmeldung. Wenn du weitermachst, wird daraus ein ruhiges Gewichtstagebuch: ein Ziel, das naeher rueckt, ein Verlaufsdiagramm und ein Halten-Modus fuer die Zeit, in der Bleiben das Ziel ist.'],
        ['Wie berechnet Balanza den BMI, und was bedeuten die Kategorien?', 'Balanza nutzt die Standardformel, dein Gewicht geteilt durch das Quadrat deiner Groesse, und ordnet das Ergebnis den ueblichen Bereichen zu. Diese Bereiche sind eine grobe Orientierung, kein Urteil ueber dich: Sie sagen nichts ueber Muskelmasse, Koerperbau oder Alter. Wenn du die Kategorie lieber nicht siehst, blende sie aus und behalte nur deine Zahl.'],
        ['Kann ich mein Gewicht ueber die Zeit verfolgen?', 'Ja. Ein Gewicht einzutragen dauert Sekunden, und Balanza behaelt den ganzen Verlauf: ein Verlaufsdiagramm, deinen BMI zu jedem Zeitpunkt und einen klaren Countdown zu dem Gewicht, auf das du zugehst, nach oben oder nach unten. Ist es erreicht, beobachtet der Halten-Modus deinen Bereich statt der Distanz.'],
        ['Ist Balanza privat?', 'Ja, vollstaendig. Balanza erhebt nichts: kein Konto, keine Nutzungsstatistiken, kein Tracking. Deine Groesse, dein Gewicht, dein Ziel und dein Verlauf liegen auf deinem Geraet und in deiner eigenen iCloud, auf die nur du zugreifst. Das Datenschutzmanifest der App weist null erhobene Datenarten aus.'],
        ['Komme ich an meine Daten, und kann ich sie auf ein neues Telefon bringen?', 'Beides. Das iCloud-Backup laeuft automatisch in deinem eigenen Konto, eine Anmeldung auf einem neuen iPhone holt deinen Verlauf zurueck. Und wenn du eine eigene Kopie willst, exportierst du mit einem Tippen alles als CSV-Datei, die du behalten, in einer Tabelle oeffnen oder spaeter wieder in Balanza importieren kannst.'],
        ['Ist Balanza kostenlos?', 'Ja. Alles hier Beschriebene funktioniert ab dem ersten Start, es gibt nichts freizuschalten.'],
        ['Soll ich Gesundheitsentscheidungen auf meinen BMI stuetzen?', 'Nein. Balanza ist ein allgemeines Orientierungs- und Tracking-Werkzeug, kein Medizinprodukt, und nichts in der App ist eine Diagnose oder medizinische Beratung. Der BMI ist ein grober Wert, der Muskelmasse, Koerperbau, Alter und deine individuelle Gesundheit nicht beruecksichtigt. Sprich mit einer qualifizierten Fachperson, bevor du Entscheidungen ueber deine Gesundheit triffst.'],
      ],
    },
    esynit: {
      tagline: 'Unterschrieben und heute noch zurueck.',
      description: 'Unterschreibe ein PDF auf deinem iPhone und schicke es noch am selben Abend zurueck. Zeichne, tippe oder fotografiere deine Unterschrift, fuelle Datum und Angaben mit einem Tippen aus und teile ein fertiges, flach gerechnetes PDF: alles auf deinem Telefon, ohne Konto, und nichts davon verlaesst das Geraet.',
      features: [
        ['Unterschrieben, bevor der Tag endet', 'Das Dokument landet in deinem Postfach, du oeffnest es, unterschreibst und es ist schon wieder unterwegs. Ohne Drucker, ohne Scanner und ohne zu warten, bis du wieder an einem Schreibtisch sitzt.'],
        ['Deine Unterschrift, gespeichert und bereit', 'Zeichne sie, tippe sie in einer Handschrift oder fotografiere die, die du ohnehin nutzt: Esynit loest sie sauber vom Papier. Einmal gespeichert, auf jedem Dokument bereit, und jederzeit neu zu machen.'],
        ['Datum, Namen und Angaben mit einem Tippen', 'Tippe dorthin, wo das Formular ein Datum, einen Namen, eine Adresse oder ein Haekchen will, und es steht da, im Datumsformat deiner Sprache und mit deinen gespeicherten Angaben in Reichweite. Kein Zoomen mehr auf ein winziges Feld.'],
        ['Nichts, was du unterschreibst, verlaesst dein iPhone', 'Kein Konto, kein Upload, kein Server. Der ganze Weg bis zur Unterschrift funktioniert im Flugmodus, weil deine Dokumente einfach dort bleiben, wo sie schon sind.'],
        ['Die Unterschrift gehoert zur Seite', 'Beim Export wird alles fest in das Dokument gerechnet: Was du geschickt hast, ist genau das, was geoeffnet wird, deine Unterschrift in die Seite gezeichnet und nicht darauf gelegt.'],
        ['Ein Tippfehler kostet dich nicht das Formular', 'Jede Aenderung speichert sich von selbst, das Widerrufen reicht so weit zurueck wie noetig, und ein bereits unterschriebenes Dokument oeffnet sich wieder voll bearbeitbar. Papierkram blockiert deinen Abend nicht mehr.'],
      ],
      faqs: [
        ['Was ist Esynit?', 'Esynit ist eine App zum Unterschreiben von PDFs auf dem iPhone. Oeffne das Dokument, das deine Unterschrift braucht, setze sie, fuelle Datum, Namen und Angaben aus und schicke das fertige PDF zurueck, meist in unter einer Minute. Es gibt kein Konto, und der ganze Weg bis zur Unterschrift laeuft auf deinem Telefon.'],
        ['Wie unterschreibe ich ein PDF mit Esynit?', 'Oeffne das PDF in Esynit aus der Dateien-App oder aus einem Mail-Anhang, tippe auf die Stelle, die deine Unterschrift braucht, und setze sie. Datum, Name, Adresse oder Haekchen kommen genauso dazu, ein Tippen pro Angabe. Ist das Formular fertig, exportierst du es und schickst es ueber Mail, Nachrichten oder die App zurueck, die du ohnehin nutzt.'],
        ['Kann ich meine echte Unterschrift verwenden?', 'Ja. Zeichne sie mit dem Finger, tippe sie in einer der Handschriften oder fotografiere die, die du ohnehin nutzt: Esynit entfernt das Papier dahinter und behaelt nur die Tinte. Deine Unterschrift bleibt fuer das naechste Mal gespeichert und laesst sich jederzeit neu zeichnen oder ersetzen, sie wird nie gesperrt.'],
        ['Ist Esynit privat?', 'Ja. Deine Dokumente, deine Unterschrift und die gespeicherten Angaben bleiben auf deinem iPhone. Es gibt kein Konto, nichts wird hochgeladen, und Pretty Toolkit sieht kein einziges Dokument. Die App erfasst nur anonyme Nutzungsstatistiken, etwa welche Bildschirme geoeffnet werden, die nie mit dir verknuepft sind und nie etwas aus deinen Dokumenten enthalten.'],
        ['Funktioniert Esynit offline?', 'Vollstaendig. Der ganze Ablauf, ein Dokument importieren, unterschreiben, ausfuellen und das fertige PDF exportieren, laeuft auf deinem Geraet ganz ohne Internet. Du kannst im Flugzeug unterschreiben und nach der Landung teilen.'],
        ['Kann ich einen Fehler nach dem Unterschreiben korrigieren?', 'Ja. Alles, was du setzt, laesst sich verschieben, skalieren, aendern oder widerrufen, und ein bereits exportiertes Dokument oeffnet sich wieder voll bearbeitbar: Eine falsche Ziffer bedeutet nie, das ganze Formular neu auszufuellen. Deine Arbeit speichert sich laufend, auch wenn du die App mittendrin schliesst.'],
        ['Ist ein in Esynit unterschriebenes Dokument rechtsverbindlich?', 'Esynit setzt deine Unterschrift in das Dokument und rechnet sie fest in die Seite. Die App stellt keine Zertifikate aus und ist kein qualifizierter oder zertifizierter Signaturdienst. Ob ein unterschriebenes Dokument akzeptiert wird, haengt vom geltenden Recht und den beteiligten Parteien ab: Pruefe, was dein Dokument verlangt, bevor du dich darauf verlaesst.'],
      ],
    },
    swipeve: {
      tagline: 'Einmal wischen, Platz zurueck.',
      description: 'Ein Fotoreiniger, der dir deinen Speicher zurueckgibt, ohne mit deinen Erinnerungen zu spielen. Swipeve findet die fast identischen Aufnahmen, die Bildschirmfotos und die schweren Videos in deiner Mediathek, und du laesst sie Monat fuer Monat mit einem Wischen ziehen: alles auf deinem iPhone, und nichts geht ohne dein Wort.',
      features: [
        ['Sieh, wohin der Platz wirklich ging', 'Swipeve liest deine echte Mediathek und zeigt die Gigabyte, die in fast identischen Serien, exakten Duplikaten, Bildschirmfotos, deinen groessten Dateien und deinen laengsten Videos festsitzen. Deine Zahlen, an deinen eigenen Fotos gemessen, bevor du irgendetwas entscheidest.'],
        ['Ein Monat, ein paar Minuten', 'Nimm dir einen einzigen Monat vor statt elf Jahre. Behalten oder ziehen lassen mit einem Wischen, die Monate hinter dir abgehakt, und aufhoeren wann du willst: Deine Stelle wartet auf dich.'],
        ['Das Bild zum Behalten ist schon gewaehlt', 'In jeder fast identischen Serie wird die beste Aufnahme fuer dich gewaehlt und gross gezeigt: Du behaeltst die gute und laesst die Beinahe-Kopien ziehen. Anderer Meinung? Ein Tippen genuegt.'],
        ['Kleinere Videos, nichts verloren', 'Mach die Videos kleiner, die am meisten Platz kosten, mit Datum und Details exakt uebernommen. Die kleinere Kopie wird erstellt und geprueft, bevor das Original geht, es wird also nichts auf Vertrauen getauscht.'],
        ['Nichts verschwindet hinter deinem Ruecken', 'Jedes Loeschen laeuft ueber Apples eigene Bestaetigung, die genau nennt, wie viele Fotos und wie viel Platz. Danach wartet alles 30 Tage in Zuletzt geloescht: Es sich anders zu ueberlegen kostet nichts.'],
        ['Verlaesst nie dein iPhone', 'Scannen, Vergleichen, Durchsehen und Loeschen passieren auf deinem Geraet. Kein Konto, keine Anmeldung, kein einziges hochgeladenes Foto. Im Flugmodus raeumt sich ein Monat genau wie im WLAN.'],
      ],
      faqs: [
        ['Was ist Swipeve?', 'Swipeve ist eine App, die Fotospeicher auf dem iPhone frei raeumt. Sie scannt deine echte Mediathek, findet aehnliche Aufnahmen, exakte Duplikate, Bildschirmfotos, die groessten Dateien und die laengsten Videos, und du laesst sie Monat fuer Monat mit einem Wischen ziehen. Jedes Loeschen laeuft ueber Apples eigene Bestaetigung und bleibt 30 Tage in Zuletzt geloescht wiederherstellbar.'],
        ['Wie viel Platz bekomme ich zurueck?', 'Das haengt von deiner Mediathek ab, und Swipeve raet nicht. Die App scannt deine echten Fotos, zeigt dir die tatsaechlichen Gigabyte in jeder Kategorie, bevor du irgendetwas anfasst, und meldet danach nur den wirklich zurueckgewonnenen Platz.'],
        ['Bekomme ich ein Foto zurueck, wenn ich es mir anders ueberlege?', 'Ja. Swipeve loescht ausschliesslich ueber iOS, das die Fotos in Zuletzt geloescht in der Fotos-App legt. Dort warten sie 30 Tage, und du kannst sie in dieser Zeit aus Fotos wiederherstellen.'],
        ['Loescht Swipeve etwas von selbst?', 'Nie. Nichts geht ohne eine Bestaetigung, die genau nennt, wie viele Objekte und wie viel Platz, und alles, was du behalten willst, wird gemerkt und dir nie wieder vorgelegt. Favoriten und deine benannten Alben sind schon vor dem ersten Scan geschuetzt.'],
        ['Sind meine Fotos privat?', 'Ja. Deine Fotos verlassen dein iPhone nie. Scannen, Vergleichen, Durchsehen und Loeschen laufen auf deinem Geraet, es gibt kein Konto und keine Anmeldung, und kein einziges Bild wird irgendwohin geladen. Die App funktioniert ganz ohne Verbindung.'],
        ['Was passiert mit einem Video, das Swipeve kleiner macht?', 'Es entsteht eine kleinere Kopie, mit Datum und Details des Originals exakt uebernommen, und ihr Vorhandensein wird geprueft, bevor das Original geht. Das Original wandert dann wie alles andere in Zuletzt geloescht und bleibt 30 Tage wiederherstellbar.'],
      ],
    },
    delayo: {
      tagline: 'Einmal druecken, Zeit gewonnen.',
      description: 'Das Verlangen kommt, du drueckst einen Knopf, und eine Wartezeit beginnt. Am Ende rauchst du oder laesst es vorbeiziehen: Beide Antworten sind hier in Ordnung. Die Wartezeit waechst in ihrem eigenen Tempo, deine Kurve zeigt die Kontrolle, die zurueckkommt, und alles bleibt auf deinem Telefon.',
      features: [
        ['Ein Druck, im selben Moment', 'Das Verlangen kommt, du drueckst einmal, und die Wartezeit laeuft schon. Keine Frage vorweg, keine Einstellung, nichts im Weg. Zigaretten, Vape, Snus oder Beutel: Die App spricht ueber deine Gewohnheit so, wie du es tust.'],
        ['Die Wartezeit dehnt sich von selbst', 'Du musst nie entscheiden, wie lange du durchhaeltst. Die naechste Wartezeit richtet sich nach der letzten, die du wirklich zu Ende gebracht hast, so oeffnet sich der Abstand Stueck fuer Stueck statt auf einmal.'],
        ['Rauchen oder vorbeiziehen lassen. Ohne Predigt.', 'Zwei Antworten am Ende einer Wartezeit, je ein Tippen, beide gleich ruhig festgehalten. Rauch frueher, wenn es sein muss: Nichts wird getadelt, nichts beklatscht, und keine Serie wartet darauf, zu reissen.'],
        ['Sieh deine Kontrolle zurueckkommen', 'Eine Kurve, gezeichnet aus deinen eigenen Druecken: wie lange du jetzt wartest und wie viele Verlangen der Tag gebracht hat. Deine laengste Wartezeit bleibt dein Rekord. Die Zahlen anderer tauchen nirgends auf.'],
        ['Bereit aufzuhoeren? Schalt es ein.', 'Der Modus ganz aufhoeren macht aus demselben Bildschirm deine Zaehlung rauchfreier Tage, und jedes Abzeichen kommt aus deinem eigenen Verlauf, nicht dafuer, dass du da warst.'],
        ['Verlaesst nie dein Telefon', 'Jede Antwort, jedes Verlangen und jede Wartezeit liegt auf deinem Geraet und sonst nirgends. Kein Konto, keine Anmeldung, nichts hochgeladen. Delayo verhaelt sich ganz ohne Verbindung genauso.'],
      ],
      faqs: [
        ['Was ist Delayo?', 'Delayo ist ein Knopf, der dir Zeit verschafft. Wenn das Verlangen kommt, drueckst du ihn, eine Wartezeit startet, und am Ende rauchst du oder haeltst fest, dass sie vorbei ist. Die Wartezeit waechst in ihrem eigenen Tempo, und deine Kurve zeigt, wie viel laenger du jetzt durchhaeltst als vorher. Zigaretten, Vape sowie Snus und Beutel werden unterstuetzt.'],
        ['Wie lang ist die Wartezeit?', 'Sie faengt absichtlich kurz an. Danach richtet sich jede neue Wartezeit nach der letzten, die du wirklich zu Ende gebracht hast, das Tempo folgt also dem, was du tatsaechlich kannst, und keinem Plan auf dem Papier. Rauchst du frueher, bleibt die Stufe einfach, wo sie ist.'],
        ['Was passiert, wenn ich vor dem Ende rauche?', 'Du tippst einmal, es wird festgehalten, und das war es. Frueher zu rauchen ist immer moeglich, es gilt nie als Versagen, und es gibt keine Serie zu verlieren. Die naechste Wartezeit macht dort weiter, wo du bist.'],
        ['Funktioniert Delayo fuer Vape oder Snus?', 'Ja. Beim Einrichten waehlst du Zigaretten, Vape, oder Snus und Beutel, und die Formulierungen aendern sich ueberall passend zu dem, was du wirklich nutzt.'],
        ['Muss ich aufhoeren?', 'Nein. Delayo ist darauf gebaut, ein wenig laenger zu warten als gestern, und das ist eine vollstaendige Art, es zu nutzen. Wenn du entscheidest aufzuhoeren, ist der Modus ganz aufhoeren da und zaehlt deine rauchfreien Tage ab diesem Moment.'],
        ['Sind meine Daten privat?', 'Ja. Deine Antworten, dein Verlangen und deine Wartezeiten bleiben auf deinem Telefon, im eigenen Speicher der App. Es gibt kein Konto und keine Anmeldung, und nichts wird an uns oder an sonst jemanden gesendet.'],
      ],
    },
    kantevo: {
      tagline: 'Einmal durchgehen. Bericht uebergeben.',
      description: 'Das Bad hat drei Maengel, und ein einzelnes Foto kann sie nicht zeigen. Du machst vier, ziehst einen Pfeil auf die gerissene Fliese, benennst den Raum und gehst weiter. Bis du am Transporter bist, hat sich die Liste selbst nummeriert und der Bericht steht. Geh einmal durch, uebergib ihn, bevor du faehrst, und sei der, dessen Liste wirklich abgearbeitet wird.',
      features: [
        ['So viele Fotos, wie der Mangel braucht', 'Mach mehrere hintereinander, ohne den Eintrag zu verlassen, oder hol beliebig viele in einem Zug aus deiner Mediathek. Nichts an einem Mangel bleibt unerfasst, weil der Platz ausgegangen ist.'],
        ['Markiere es auf dem Foto, direkt vor Ort', 'Die Markierflaeche oeffnet sich mit dem Ausloeser, nicht drei Taps spaeter. Pfeil, Kreis, freie Linie und getippter Text liegen direkt auf dem Bild, in mehreren Stiftstaerken, und lassen sich spaeter wieder aendern.'],
        ['Eine Liste, die sich selbst in Ordnung haelt', 'Eintraege nummerieren sich selbst. Loesch einen und der Rest nummeriert sich neu. Zieh einen und seine Nummer geht mit. Suche, Sortierung, Mehrfachauswahl und Sammelloeschen bleiben bei 300 Eintraegen mit Fotos fluessig, ganz ohne Empfang.'],
        ['Der Bericht, den du heute Abend schreiben wolltest', 'Auf dem Telefon erstellt, ohne Empfang, als echtes PDF, dessen Text sich markieren laesst statt als Bild einer Seite: deine Kopf- und Fusszeile, Seitenzahlen und Umbrueche, die nie einen Eintrag ueber zwei Seiten reissen. Fotos gross genug, um als Beleg zu taugen. Du liest jede Seite, bevor sie jemand anders sieht.'],
        ['Dein Name auf dem Dokument', 'Dein Logo in seiner eigenen Form, dein Firmenname, eine Akzentfarbe und ein Titelfoto. Unterschreib einmal in den Einstellungen, und deine Unterschrift steht auf jedem Bericht, und wer ihn bekommt, kann bei der Uebergabe unterschreiben, damit das, was in seinen Haenden landet, nach Buero aussieht und nicht nach Telefon.'],
        ['Verlaesst nie dein Telefon', 'Gespeichert, waehrend du tippst, ohne Konto und ohne dass etwas zu uns hochgeladen wird. Deine Fotos und Berichte bleiben auf deinem Geraet und in deinem eigenen iCloud Drive, und der Standort wird aus jedem Foto entfernt, solange du ihn nicht selbst einschaltest.'],
      ],
      faqs: [
        ['Was ist Kantevo?', 'Kantevo ist eine App fuer Maengellisten und Baubegehungen, fuer die Person, die den Rundgang macht. Du fotografierst einen Mangel so oft wie noetig, markierst ihn direkt vor Ort auf dem Foto, benennst den Raum, und die nummerierte Liste wird zu einem PDF-Bericht, den du vor dem Gehen uebergeben kannst. Alles entsteht auf dem Telefon, ohne Empfang und ohne Konto.'],
        ['Wie viele Fotos passen zu einem Eintrag?', 'So viele, wie der Mangel braucht. Du kannst mehrere hintereinander machen, ohne den Eintrag zu verlassen, oder beliebig viele in einem einzigen Import aus der Mediathek holen. Es gibt keine Grenze je Eintrag und keine je Import.'],
        ['Funktioniert Kantevo ohne Empfang?', 'Ja, vollstaendig. Aufnahme, Markierung, Liste und der fertige PDF-Bericht entstehen auf dem Geraet. Nichts wartet auf eine Verbindung, weil nichts irgendwohin gesendet wird.'],
        ['Kann ich meine eigene Marke auf den Bericht setzen?', 'Ja. Dein Logo in seiner eigenen Form, dein Firmenname, eine Akzentfarbe und ein Titelfoto, dazu eine Unterschrift, die du einmal in den Einstellungen zeichnest und auf jedem Bericht wiederverwendest. Wer den Bericht bekommt, kann bei der Uebergabe unterschreiben. Ein Feld, das du leer laesst, druckt nichts, auf dem Deckblatt steht also nie ein Platzhalter.'],
        ['Bekommt jedes Gewerk nur seine eigenen Eintraege?', 'Ja. Setz ein Gewerk auf einen Eintrag und exportiere dessen Liste allein, damit der Elektriker Elektrik liest und der Verputzer Putz. Ist ein Eintrag behoben, hakst du ihn ab und haengst das Nachher-Foto an, und der Bericht trennt Erledigtes von noch Offenem.'],
        ['Sind meine Daten privat?', 'Ja. Deine Fotos und Berichte bleiben auf deinem Geraet und in deinem eigenen iCloud Drive, und nichts wird zu uns hochgeladen. Es gibt kein Konto und keine Anmeldung, der Standort wird aus jedem Foto entfernt, solange du ihn nicht selbst einschaltest, und das Datenschutzlabel im App Store weist keine Datenerfassung aus.'],
      ],
    },
  },
};

function localizeFeatures(app: App, locale: Locale): Feature[] {
  if (locale === 'en') return app.features;
  const copy = appCopy[locale][app.slug];
  return app.features.map((feature, index) => ({
    ...feature,
    title: copy?.features[index]?.[0] ?? feature.title,
    description: copy?.features[index]?.[1] ?? feature.description,
  }));
}

function localizeFaqs(app: App, locale: Locale): Faq[] | undefined {
  if (locale === 'en') return app.faqs;
  const copy = appCopy[locale][app.slug];
  return app.faqs?.map((faq, index) => ({
    question: copy?.faqs[index]?.[0] ?? faq.question,
    answer: copy?.faqs[index]?.[1] ?? faq.answer,
  }));
}

function localizePrivacySections(app: App, locale: Locale): PrivacySection[] | undefined {
  if (!app.privacy) return undefined;
  if (locale === 'en') return app.privacy.sections;

  const templates: Record<Exclude<Locale, 'en'>, Record<string, string>> = {
    fr: {
      default: `<p>Cette section explique comment ${app.name} traite ces donnees. Les informations personnelles restent sur votre appareil lorsque c est possible, et aucun contenu prive n est vendu ou utilise a des fins publicitaires.</p>`,
      data: `<p>Les donnees creees dans ${app.name} sont stockees localement sur votre appareil. Pretty Toolkit n a pas acces au contenu que vous saisissez dans l app, et ce contenu n est pas envoye a nos serveurs.</p>`,
      notifications: `<p>Les rappels sont optionnels et planifies localement sur votre appareil. Vous pouvez les modifier ou les desactiver dans l app ou dans les reglages iOS.</p>`,
      collection: `<p>${app.name} ne collecte pas d informations directement identifiantes comme votre nom, email, numero de telephone ou identifiant Apple. Des donnees anonymes limitees peuvent etre utilisees pour ameliorer la fiabilite et comprendre l usage des fonctionnalites, sans contenu personnel.</p>`,
      payments: `<p>Les abonnements ou achats optionnels sont geres par l App Store d Apple. Pretty Toolkit ne recoit pas vos informations de paiement.</p>`,
      services: `<p>${app.name} peut utiliser des frameworks Apple et Mixpanel pour des analyses anonymes limitees. Aucun contenu personnel de l app n est transmis a des services publicitaires ou a des courtiers de donnees.</p>`,
      sharing: `<p>Nous ne vendons pas et ne louons pas vos donnees personnelles. Lorsque vous partagez ou exportez quelque chose, cela se fait uniquement vers la destination que vous choisissez via iOS.</p>`,
      tracking: `<p>${app.name} ne vous suit pas entre les apps et sites web d autres entreprises, et ne partage pas vos donnees a des fins de suivi publicitaire.</p>`,
      children: `<p>${app.name} ne s adresse pas aux enfants de moins de 13 ans. Nous ne collectons pas sciemment d informations personnelles d enfants.</p>`,
      rights: `<p>Comme les donnees principales restent localement sur votre appareil, supprimer l app supprime ces donnees de notre portee. Pour demander la suppression de donnees analytiques anonymes, contactez aboyahyadev@icloud.com.</p>`,
      disclaimer: `<p>${app.name} est un journal personnel ou un outil utilitaire, pas un dispositif medical. Il ne remplace pas l avis d un professionnel qualifie.</p>`,
      changes: `<p>Nous pouvons mettre cette politique a jour. Les changements seront publies sur cette page avec une date de revision mise a jour.</p>`,
      contact: `<p>Pour toute question sur cette politique, contactez-nous a aboyahyadev@icloud.com ou consultez la page support.</p>`,
    },
    es: {
      default: `<p>Esta seccion explica como ${app.name} trata estos datos. La informacion personal permanece en tu dispositivo siempre que es posible, y el contenido privado no se vende ni se usa para publicidad.</p>`,
      data: `<p>Los datos creados en ${app.name} se guardan localmente en tu dispositivo. Pretty Toolkit no tiene acceso al contenido que escribes en la app y no lo sube a sus servidores.</p>`,
      notifications: `<p>Los recordatorios son opcionales y se programan localmente en tu dispositivo. Puedes cambiarlos o desactivarlos en la app o en Ajustes de iOS.</p>`,
      collection: `<p>${app.name} no recopila informacion directamente identificable como nombre, email, telefono o Apple ID. Puede usar datos anonimos limitados para mejorar fiabilidad y entender uso de funciones, sin contenido personal.</p>`,
      payments: `<p>Las suscripciones o compras opcionales son gestionadas por App Store. Pretty Toolkit no recibe tu informacion de pago.</p>`,
      services: `<p>${app.name} puede usar frameworks de Apple y Mixpanel para analiticas anonimas limitadas. El contenido personal de la app no se envia a servicios publicitarios ni intermediarios de datos.</p>`,
      sharing: `<p>No vendemos ni alquilamos tus datos personales. Cuando compartes o exportas algo, se envia solo al destino que eliges mediante iOS.</p>`,
      tracking: `<p>${app.name} no te rastrea entre apps y sitios web de otras empresas, ni comparte datos para seguimiento publicitario.</p>`,
      children: `<p>${app.name} no esta dirigida a menores de 13 anos. No recopilamos conscientemente informacion personal de menores.</p>`,
      rights: `<p>Como los datos principales permanecen localmente en tu dispositivo, eliminar la app elimina esos datos de nuestro alcance. Para borrar datos analiticos anonimos, contacta con aboyahyadev@icloud.com.</p>`,
      disclaimer: `<p>${app.name} es un diario personal o una herramienta utilitaria, no un dispositivo medico. No sustituye el consejo de un profesional cualificado.</p>`,
      changes: `<p>Podemos actualizar esta politica. Los cambios se publicaran en esta pagina con una fecha revisada.</p>`,
      contact: `<p>Si tienes preguntas sobre esta politica, contactanos en aboyahyadev@icloud.com o visita la pagina de soporte.</p>`,
    },
    de: {
      default: `<p>Dieser Abschnitt erklaert, wie ${app.name} mit diesen Daten umgeht. Persoenliche Informationen bleiben wann immer moeglich auf deinem Geraet; private Inhalte werden nicht verkauft oder fuer Werbung genutzt.</p>`,
      data: `<p>Daten, die du in ${app.name} erstellst, werden lokal auf deinem Geraet gespeichert. Pretty Toolkit hat keinen Zugriff auf deine App-Inhalte und laedt sie nicht auf eigene Server hoch.</p>`,
      notifications: `<p>Erinnerungen sind optional und werden lokal auf deinem Geraet geplant. Du kannst sie in der App oder in den iOS-Einstellungen aendern oder deaktivieren.</p>`,
      collection: `<p>${app.name} erhebt keine direkt identifizierenden Informationen wie Name, E-Mail, Telefonnummer oder Apple-ID. Begrenzte anonyme Daten koennen genutzt werden, um Zuverlaessigkeit und Funktionen zu verbessern, ohne persoenliche Inhalte.</p>`,
      payments: `<p>Optionale Abos oder Kaeufe werden ueber den App Store abgewickelt. Pretty Toolkit erhaelt keine Zahlungsinformationen.</p>`,
      services: `<p>${app.name} kann Apple-Frameworks und Mixpanel fuer begrenzte anonyme Analysen verwenden. Persoenliche App-Inhalte werden nicht an Werbedienste oder Datenhaendler gesendet.</p>`,
      sharing: `<p>Wir verkaufen oder vermieten deine personenbezogenen Daten nicht. Wenn du etwas teilst oder exportierst, geschieht das nur an das Ziel, das du in iOS auswaehlst.</p>`,
      tracking: `<p>${app.name} verfolgt dich nicht ueber Apps und Websites anderer Unternehmen hinweg und teilt keine Daten fuer Werbetracking.</p>`,
      children: `<p>${app.name} richtet sich nicht an Kinder unter 13 Jahren. Wir erheben wissentlich keine personenbezogenen Daten von Kindern.</p>`,
      rights: `<p>Da die wichtigsten Daten lokal auf deinem Geraet bleiben, entfernt das Loeschen der App diese Daten aus unserem Einflussbereich. Fuer die Loeschung anonymer Analysedaten kontaktiere aboyahyadev@icloud.com.</p>`,
      disclaimer: `<p>${app.name} ist ein persoenliches Journal oder Utility-Werkzeug, kein medizinisches Geraet. Es ersetzt keine Beratung durch qualifizierte Fachleute.</p>`,
      changes: `<p>Wir koennen diese Richtlinie aktualisieren. Aenderungen werden auf dieser Seite mit aktualisiertem Datum veroeffentlicht.</p>`,
      contact: `<p>Bei Fragen zu dieser Richtlinie kontaktiere uns unter aboyahyadev@icloud.com oder besuche die Support-Seite.</p>`,
    },
  };

  const headingLabels: Record<Exclude<Locale, 'en'>, Record<string, string>> = {
    fr: {
      data: 'Donnees de l app',
      notifications: 'Notifications',
      collection: 'Collecte de donnees',
      payments: 'Abonnements et paiements',
      services: 'Services tiers',
      sharing: 'Partage des donnees',
      tracking: 'Suivi',
      children: 'Confidentialite des enfants',
      rights: 'Vos droits et suppression',
      disclaimer: 'Avertissement sante et bien-etre',
      changes: 'Modifications de cette politique',
      contact: 'Contact',
    },
    es: {
      data: 'Datos de la app',
      notifications: 'Notificaciones',
      collection: 'Recopilacion de datos',
      payments: 'Suscripciones y pagos',
      services: 'Servicios de terceros',
      sharing: 'Compartir datos',
      tracking: 'Seguimiento',
      children: 'Privacidad infantil',
      rights: 'Tus derechos y eliminacion',
      disclaimer: 'Aviso de salud y bienestar',
      changes: 'Cambios en esta politica',
      contact: 'Contacto',
    },
    de: {
      data: 'App-Daten',
      notifications: 'Benachrichtigungen',
      collection: 'Datenerhebung',
      payments: 'Abonnements und Zahlungen',
      services: 'Dienste Dritter',
      sharing: 'Datenweitergabe',
      tracking: 'Tracking',
      children: 'Datenschutz von Kindern',
      rights: 'Deine Rechte und Loeschung',
      disclaimer: 'Hinweis zu Gesundheit und Wohlbefinden',
      changes: 'Aenderungen dieser Richtlinie',
      contact: 'Kontakt',
    },
  };

  const keyFor = (heading: string) => {
    const lower = heading.toLowerCase();
    if (/notification|reminder/.test(lower)) return 'notifications';
    if (/collection/.test(lower)) return 'collection';
    if (/subscription|payment/.test(lower)) return 'payments';
    if (/third-party|services/.test(lower)) return 'services';
    if (/sharing/.test(lower)) return 'sharing';
    if (/tracking/.test(lower)) return 'tracking';
    if (/disclaimer|medical|health|wellness/.test(lower)) return 'disclaimer';
    if (/children/.test(lower)) return 'children';
    if (/rights|deletion/.test(lower)) return 'rights';
    if (/changes/.test(lower)) return 'changes';
    if (/contact/.test(lower)) return 'contact';
    if (/data|journal|history|camera|photo|factor|search|export|backup|diary|sleep|qr|categories/.test(lower)) return 'data';
    return 'default';
  };

  // Per-app corrections where a shared template would be untrue for that app.
  // Balanza collects nothing at all, so the generic "limited anonymous data /
  // Mixpanel" wording must never appear on its localized privacy pages.
  // Esynit needs the documents-never-leave-the-phone promise stated plainly, and
  // its disclaimer is about legal status, not health.
  const appTemplateOverrides: Record<string, Record<Exclude<Locale, 'en'>, Record<string, string>>> = {
    esynit: {
      fr: {
        data: `<p>Les documents que vous importez, votre signature, vos paraphes, tout ce que vous placez sur une page et les informations que vous choisissez d enregistrer sont stockes localement sur votre appareil. ${app.name} ne les envoie pas a nos serveurs, nous n y avons pas acces et il n existe aucun compte. L import, la signature, le remplissage et l export se font sur votre appareil, sans aucune connexion.</p>`,
        collection: `<p>${app.name} ne collecte pas d informations directement identifiantes comme votre nom, email, numero de telephone ou identifiant Apple. Il n y a ni compte ni connexion. Les seules donnees qui nous parviennent sont des statistiques d usage anonymes, qui n incluent jamais vos documents ni ce que vous y saisissez.</p>`,
        disclaimer: `<p>${app.name} place votre signature dans le document et l aplatit dans la page. L app ne delivre aucun certificat, ne verifie aucune identite et ne se prononce pas sur la valeur juridique d un document signe avec elle. Ce n est pas un service de signature electronique qualifiee ou certifiee. L acceptation d un document depend du droit applicable et des parties concernees.</p>`,
        payments: `<p>Les abonnements sont geres par l App Store d Apple, qui traite tous les paiements et renouvellements. Pretty Toolkit ne recoit pas vos informations de paiement ni votre identifiant Apple.</p>`,
        default: `<p>${app.name} utilise Mixpanel pour comprendre l usage de l app de maniere agregee, par exemple quels ecrans sont ouverts et quelles fonctions sont utilisees. Ces donnees sont enregistrees sous un identifiant anonyme aleatoire : comme l app n a aucun compte, elles ne peuvent jamais etre reliees a votre nom ou a votre identite. Elles n incluent jamais vos documents, leur nom, leur contenu, votre signature ni les informations que vous enregistrez. Aucun SDK publicitaire, aucun courtier de donnees, aucun suivi entre apps.</p>`,
      },
      es: {
        data: `<p>Los documentos que importas, tu firma, tus iniciales, todo lo que colocas en una pagina y los datos que decides guardar se almacenan localmente en tu dispositivo. ${app.name} no los sube a nuestros servidores, no tenemos acceso a ellos y no existe ninguna cuenta. Importar, firmar, rellenar y exportar ocurre en tu dispositivo, sin ninguna conexion.</p>`,
        collection: `<p>${app.name} no recopila informacion directamente identificable como nombre, email, telefono o Apple ID. No hay cuenta ni inicio de sesion. Los unicos datos que nos llegan son estadisticas de uso anonimas, que nunca incluyen tus documentos ni lo que escribes en ellos.</p>`,
        disclaimer: `<p>${app.name} coloca tu firma en el documento y la aplana en la pagina. La app no emite certificados, no verifica identidades y no afirma nada sobre la validez legal de un documento firmado con ella. No es un servicio de firma electronica cualificada o certificada. Que un documento se acepte depende de la ley aplicable y de las partes implicadas.</p>`,
        payments: `<p>Las suscripciones las gestiona la App Store de Apple, que se encarga de todos los pagos y renovaciones. Pretty Toolkit no recibe tu informacion de pago ni tu Apple ID.</p>`,
        default: `<p>${app.name} usa Mixpanel para entender como se usa la app de forma agregada, por ejemplo que pantallas se abren y que funciones se utilizan. Esos datos se registran bajo un identificador anonimo aleatorio: como la app no tiene cuentas, nunca pueden vincularse con tu nombre ni con tu identidad. Nunca incluyen tus documentos, su nombre, su contenido, tu firma ni los datos que guardas. Sin SDK publicitarios, sin intermediarios de datos y sin seguimiento entre apps.</p>`,
      },
      de: {
        data: `<p>Die Dokumente, die du importierst, deine Unterschrift, deine Initialen, alles, was du auf einer Seite platzierst, und die Angaben, die du speicherst, liegen lokal auf deinem Geraet. ${app.name} laedt nichts davon auf unsere Server, wir haben keinen Zugriff darauf und es gibt kein Konto. Importieren, Unterschreiben, Ausfuellen und Exportieren geschieht auf deinem Geraet, ganz ohne Verbindung.</p>`,
        collection: `<p>${app.name} erhebt keine direkt identifizierenden Informationen wie Name, E-Mail, Telefonnummer oder Apple-ID. Es gibt kein Konto und keine Anmeldung. Die einzigen Daten, die uns erreichen, sind anonyme Nutzungsstatistiken, die nie deine Dokumente oder das darin Geschriebene enthalten.</p>`,
        disclaimer: `<p>${app.name} setzt deine Unterschrift in das Dokument und rechnet sie fest in die Seite. Die App stellt keine Zertifikate aus, prueft keine Identitaeten und trifft keine Aussage ueber die Rechtswirkung eines damit unterschriebenen Dokuments. Sie ist kein qualifizierter oder zertifizierter Signaturdienst. Ob ein Dokument akzeptiert wird, haengt vom geltenden Recht und den beteiligten Parteien ab.</p>`,
        payments: `<p>Abonnements werden ueber den App Store von Apple abgewickelt, der alle Zahlungen und Verlaengerungen uebernimmt. Pretty Toolkit erhaelt weder deine Zahlungsinformationen noch deine Apple-ID.</p>`,
        default: `<p>${app.name} nutzt Mixpanel, um die Nutzung der App in aggregierter Form zu verstehen, etwa welche Bildschirme geoeffnet und welche Funktionen genutzt werden. Diese Daten werden unter einer zufaelligen anonymen Kennung erfasst: Da die App keine Konten hat, koennen sie nie mit deinem Namen oder deiner Identitaet verknuepft werden. Sie enthalten nie deine Dokumente, deren Namen oder Inhalte, deine Unterschrift oder die von dir gespeicherten Angaben. Kein Werbe-SDK, keine Datenhaendler, kein Tracking ueber Apps hinweg.</p>`,
      },
    },
    balanza: {
      fr: {
        collection: `<p>${app.name} ne collecte rien. Aucun compte, aucune adresse email, aucun identifiant d appareil et aucune statistique d usage. Le manifeste de confidentialite de l app declare zero type de donnee collecte.</p>`,
        services: `<p>${app.name} n utilise que des frameworks Apple : stockage sur l appareil, preferences, notifications locales et sauvegarde dans votre propre iCloud. Aucun service tiers, aucun SDK d analyse et aucun courtier de donnees.</p>`,
        rights: `<p>Vos donnees restent sur votre appareil et dans votre propre iCloud : supprimer l app efface les donnees locales, et la sauvegarde iCloud comme les fichiers CSV exportes sont a vous de garder ou d effacer. Il n y a aucun compte a fermer ni copie chez nous, car nous n avons jamais rien recu. Pour toute question, ecrivez a aboyahyadev@icloud.com.</p>`,
        disclaimer: `<p>${app.name} est un outil general de depistage et de suivi, pas un dispositif medical. L IMC est une mesure large qui ne tient pas compte de la masse musculaire, de la morphologie ou de l age, et rien dans l app n est un diagnostic ou un avis medical. Parlez a un professionnel qualifie avant toute decision concernant votre sante.</p>`,
        children: `<p>${app.name} est classee 17+ et destinee aux adultes. L app ne s adresse pas aux enfants et ne collecte sciemment aucune information personnelle, d eux comme de quiconque.</p>`,
      },
      es: {
        collection: `<p>${app.name} no recopila nada. Sin cuenta, sin email, sin identificador de dispositivo y sin estadisticas de uso. El manifiesto de privacidad de la app declara cero tipos de datos recopilados.</p>`,
        services: `<p>${app.name} solo usa frameworks de Apple: almacenamiento en el dispositivo, preferencias, notificaciones locales y copia de seguridad en tu propio iCloud. Ningun servicio de terceros, ningun SDK de analitica y ningun intermediario de datos.</p>`,
        rights: `<p>Tus datos se quedan en tu dispositivo y en tu propio iCloud: eliminar la app borra los datos locales, y tanto la copia en iCloud como los archivos CSV exportados son tuyos para guardarlos o borrarlos. No hay cuenta que cerrar ni copia en nuestro poder, porque nunca recibimos nada. Si tienes dudas, escribe a aboyahyadev@icloud.com.</p>`,
        disclaimer: `<p>${app.name} es una herramienta general de cribado y seguimiento, no un dispositivo medico. El IMC es una medida amplia que no tiene en cuenta la masa muscular, la complexion ni la edad, y nada en la app es un diagnostico ni consejo medico. Habla con un profesional cualificado antes de tomar decisiones sobre tu salud.</p>`,
        children: `<p>${app.name} tiene clasificacion 17+ y esta pensada para adultos. No esta dirigida a menores y no recopila conscientemente informacion personal, ni de ellos ni de nadie.</p>`,
      },
      de: {
        collection: `<p>${app.name} erhebt nichts. Kein Konto, keine E-Mail-Adresse, keine Geraete-ID und keine Nutzungsstatistiken. Das Datenschutzmanifest der App weist null erhobene Datenarten aus.</p>`,
        services: `<p>${app.name} nutzt ausschliesslich Apple-Frameworks: Speicherung auf dem Geraet, Einstellungen, lokale Mitteilungen und Backup in deiner eigenen iCloud. Keine Drittanbieterdienste, kein Analyse-SDK und keine Datenhaendler.</p>`,
        rights: `<p>Deine Daten bleiben auf deinem Geraet und in deiner eigenen iCloud: Das Loeschen der App entfernt die lokalen Daten, und das iCloud-Backup wie auch exportierte CSV-Dateien gehoeren dir. Es gibt kein Konto zu schliessen und keine Kopie bei uns, denn wir haben nie etwas erhalten. Bei Fragen schreib an aboyahyadev@icloud.com.</p>`,
        disclaimer: `<p>${app.name} ist ein allgemeines Orientierungs- und Tracking-Werkzeug, kein Medizinprodukt. Der BMI ist ein grober Wert, der Muskelmasse, Koerperbau und Alter nicht beruecksichtigt, und nichts in der App ist eine Diagnose oder medizinische Beratung. Sprich mit einer qualifizierten Fachperson, bevor du Entscheidungen ueber deine Gesundheit triffst.</p>`,
        children: `<p>${app.name} ist mit 17+ bewertet und fuer Erwachsene gedacht. Die App richtet sich nicht an Kinder und erhebt wissentlich keine personenbezogenen Daten, weder von ihnen noch von sonst jemandem.</p>`,
      },
    },
    swipeve: {
      fr: {
        data: `<p>Les photos et videos de votre bibliotheque sont lues sur votre appareil via PhotoKit, le framework d Apple, pour trouver les prises presque identiques, les doublons exacts, les captures d ecran et les fichiers les plus lourds. Tout ce que ${app.name} en deduit reste local : rien n est envoye a nos serveurs, nous n avons aucun acces a votre bibliotheque et il n existe aucun compte. L analyse, la comparaison, la revue, l allegement d une video et la suppression se font sur votre appareil, sans aucune connexion. La suppression passe uniquement par la confirmation d iOS, donc vos photos partent dans Suppressions recentes et y restent recuperables 30 jours.</p>`,
        collection: `<p>${app.name} ne collecte pas d informations directement identifiantes comme votre nom, email, numero de telephone ou identifiant Apple. Il n y a ni compte ni connexion. Les seules donnees qui nous parviennent sont des statistiques d usage anonymes, qui n incluent jamais une photo, une video, un nom de fichier, un nom d album ni le moindre identifiant de votre bibliotheque.</p>`,
        default: `<p>${app.name} utilise Mixpanel pour comprendre de maniere agregee le parcours d introduction et l ecran d achat. Les evenements forment une liste fixe, construite uniquement a partir de valeurs fermees choisies par l app : le debut et la fin du parcours, l autorisation photo accordee, la fin d une premiere analyse, l affichage de l ecran d achat, un achat commence, un achat termine et le resultat d une restauration. L evenement d analyse ne transmet que des tranches larges, jamais vos gigaoctets ni le nombre de vos photos, et rien n est envoye pendant la revue ou la suppression.</p><p>Aucune photo, video, nom de fichier, nom d album ni identifiant de bibliotheque n entre jamais dans un evenement. Aucune identite non plus : ${app.name} n appelle ni identify ni les profils Mixpanel, n utilise pas l identifiant publicitaire et desactive les evenements automatiques du SDK. Ces statistiques sont enregistrees sous un identifiant aleatoire genere a chaque installation et ne peuvent jamais etre reliees a vous. Aucun SDK publicitaire, aucun courtier de donnees, aucun suivi entre apps.</p>`,
        notifications: `<p>${app.name} envoie une seule notification optionnelle, au sujet de votre abonnement, et rien d autre. L autorisation n est demandee qu au moment ou un achat d abonnement est confirme : sans achat, la question ne vous est jamais posee. Le rappel est planifie localement sur votre appareil, ne contient rien de votre bibliotheque et est annule automatiquement si le statut de votre abonnement change. Vous pouvez desactiver les notifications de l app a tout moment dans les reglages iOS.</p>`,
        rights: `<p>Tout reste sur votre appareil, donc vous gardez la main : les photos supprimees attendent 30 jours dans Suppressions recentes et se restaurent depuis Photos, et supprimer l app efface tout ce qu elle conservait, y compris la memoire de vos choix. Les statistiques anonymes ne peuvent pas remonter jusqu a vous, ce qui signifie aussi que nous ne pouvons ni retrouver ni supprimer celles d une personne en particulier : aucun identifiant ne les relie a vous. Pour toute question, ecrivez a aboyahyadev@icloud.com, nous repondons sous 30 jours.</p>`,
      },
      es: {
        data: `<p>Las fotos y videos de tu biblioteca se leen en tu dispositivo mediante PhotoKit, el framework de Apple, para encontrar tomas casi identicas, duplicados exactos, capturas de pantalla y los archivos mas pesados. Todo lo que ${app.name} deduce se queda en local: nada se sube a nuestros servidores, no tenemos acceso a tu biblioteca y no existe ninguna cuenta. Analizar, comparar, revisar, aligerar un video y borrar ocurre en tu dispositivo, sin ninguna conexion. El borrado pasa unicamente por la confirmacion de iOS, asi que tus fotos van a Eliminados recientemente y siguen recuperables durante 30 dias.</p>`,
        collection: `<p>${app.name} no recopila informacion directamente identificable como nombre, email, telefono o Apple ID. No hay cuenta ni inicio de sesion. Los unicos datos que nos llegan son estadisticas de uso anonimas, que nunca incluyen una foto, un video, un nombre de archivo, un nombre de album ni ningun identificador de tu biblioteca.</p>`,
        default: `<p>${app.name} usa Mixpanel para entender de forma agregada el recorrido de bienvenida y la pantalla de compra. Los eventos son una lista fija construida solo con valores cerrados que elige la propia app: el inicio y el final del recorrido, el permiso de fotos concedido, que un primer analisis termino, la aparicion de la pantalla de compra, una compra iniciada, una compra completada y el resultado de una restauracion. El evento de analisis solo envia rangos amplios, nunca tus gigabytes ni el numero de tus fotos, y no se envia nada mientras revisas o borras.</p><p>Ninguna foto, video, nombre de archivo, nombre de album ni identificador de biblioteca forma parte jamas de un evento. Tampoco hay identidad: ${app.name} nunca llama a identify ni a los perfiles de Mixpanel, no usa el identificador publicitario y desactiva los eventos automaticos del SDK. Esas estadisticas se registran bajo un identificador aleatorio generado en cada instalacion y nunca pueden vincularse contigo. Sin SDK publicitarios, sin intermediarios de datos y sin seguimiento entre apps.</p>`,
        notifications: `<p>${app.name} envia una sola notificacion opcional, sobre tu suscripcion, y nada mas. El permiso se pide solo en el momento en que se confirma una compra de suscripcion: si no compras, nunca se te pregunta. El recordatorio se programa localmente en tu dispositivo, no contiene nada de tu biblioteca y se cancela automaticamente si cambia el estado de tu suscripcion. Puedes desactivar las notificaciones de la app cuando quieras en Ajustes de iOS.</p>`,
        rights: `<p>Todo se queda en tu dispositivo, asi que mantienes el control: las fotos borradas esperan 30 dias en Eliminados recientemente y se restauran desde Fotos, y eliminar la app borra todo lo que guardaba, incluida la memoria de tus decisiones. Las estadisticas anonimas no pueden rastrearse hasta ti, lo que tambien significa que no podemos localizar ni borrar las de una persona concreta: ningun identificador las conecta contigo. Si tienes cualquier duda, escribe a aboyahyadev@icloud.com y responderemos en 30 dias.</p>`,
      },
      de: {
        data: `<p>Die Fotos und Videos deiner Mediathek werden auf deinem Geraet ueber Apples PhotoKit gelesen, um fast identische Aufnahmen, exakte Duplikate, Bildschirmfotos und die groessten Dateien zu finden. Alles, was ${app.name} dabei ermittelt, bleibt lokal: Nichts wird auf unsere Server geladen, wir haben keinen Zugriff auf deine Mediathek und es gibt kein Konto. Scannen, Vergleichen, Durchsehen, Verkleinern und Loeschen laufen auf deinem Geraet, ganz ohne Verbindung. Geloescht wird ausschliesslich ueber Apples eigene Bestaetigung, deine Fotos landen also in Zuletzt geloescht und bleiben dort 30 Tage wiederherstellbar.</p>`,
        collection: `<p>${app.name} erhebt keine direkt identifizierenden Informationen wie Name, E-Mail, Telefonnummer oder Apple-ID. Es gibt kein Konto und keine Anmeldung. Die einzigen Daten, die uns erreichen, sind anonyme Nutzungsstatistiken, die nie ein Foto, ein Video, einen Dateinamen, einen Albumnamen oder eine Kennung aus deiner Mediathek enthalten.</p>`,
        default: `<p>${app.name} nutzt Mixpanel, um in aggregierter Form zu verstehen, wie der Einstieg und der Kaufbildschirm genutzt werden. Die Ereignisse sind eine feste Liste aus geschlossenen Werten, die die App selbst waehlt: Start und Ende des Einstiegs, die erteilte Fotoberechtigung, dass ein erster Scan fertig war, das Erscheinen des Kaufbildschirms, ein begonnener Kauf, ein abgeschlossener Kauf und das Ergebnis einer Wiederherstellung. Das Scan-Ereignis sendet nur breite Spannen, nie deine Gigabyte und nie die Anzahl deiner Fotos, und waehrend des Durchsehens oder Loeschens wird gar nichts gesendet.</p><p>Kein Foto, kein Video, kein Dateiname, kein Albumname und keine Mediathek-Kennung ist jemals Teil eines Ereignisses. Auch keine Identitaet: ${app.name} ruft weder identify noch die Profile von Mixpanel auf, nutzt die Werbekennung nicht und schaltet die automatischen Ereignisse des SDK ab. Diese Statistiken werden unter einer zufaelligen, pro Installation erzeugten Kennung erfasst und koennen nie mit dir verknuepft werden. Kein Werbe-SDK, keine Datenhaendler, kein Tracking ueber Apps hinweg.</p>`,
        notifications: `<p>${app.name} sendet genau eine optionale Mitteilung zu deinem Abo und sonst nichts. Die Berechtigung wird nur in dem Moment angefragt, in dem ein Abokauf bestaetigt wird: Ohne Kauf wirst du nie gefragt. Die Erinnerung wird lokal auf deinem Geraet geplant, enthaelt nichts aus deiner Mediathek und wird automatisch abgebrochen, wenn sich dein Abostatus aendert. Du kannst Mitteilungen fuer die App jederzeit in den iOS-Einstellungen abschalten.</p>`,
        rights: `<p>Alles bleibt auf deinem Geraet, du behaeltst also die Kontrolle: Geloeschte Fotos warten 30 Tage in Zuletzt geloescht und lassen sich aus Fotos wiederherstellen, und das Loeschen der App entfernt alles, was sie gespeichert hatte, samt der Erinnerung an deine Entscheidungen. Anonyme Statistiken lassen sich nicht zu dir zurueckverfolgen, was auch bedeutet, dass wir die einer bestimmten Person weder finden noch loeschen koennen: Es gibt keine Kennung, die sie mit dir verbindet. Bei Fragen schreib an aboyahyadev@icloud.com, wir antworten innerhalb von 30 Tagen.</p>`,
      },
    },
    delayo: {
      fr: {
        data: `<p>Vos reponses de configuration, chaque envie que vous enregistrez, chaque attente et chaque issue sont stockees sur votre appareil, dans l espace de stockage de ${app.name}. Pretty Toolkit n y a aucun acces, rien n est envoye a nos serveurs et il n existe aucun compte. Si vous sauvegardez votre iPhone, ces donnees font partie de cette sauvegarde, qui reste entre vous et Apple. Supprimer l app efface tout ce qu elle conservait.</p>`,
        collection: `<p>${app.name} ne collecte rien. Nous ne recevons ni votre nom, ni votre email, ni votre numero de telephone, ni votre identifiant Apple, et pas davantage vos envies, vos attentes ou vos reponses. La version 1.0 ne contient aucun SDK d analyse : aucune statistique d usage ne quitte votre appareil, pas meme anonyme.</p>`,
        notifications: `<p>${app.name} envoie deux notifications locales et rien d autre : une a la fin d une attente que vous avez lancee, et un rappel au sujet de votre essai. Les deux sont planifiees sur votre appareil, aucune ne transporte autre chose, et rien n arrive depuis un serveur. Vous pouvez desactiver les notifications de l app a tout moment dans les reglages iOS.</p>`,
        services: `<p>${app.name} n utilise que des frameworks Apple, dont UserNotifications pour les deux rappels ci-dessus et StoreKit pour les achats, regis par la politique de confidentialite d Apple. L app ne contient aucun SDK tiers : ni analyse, ni publicite, ni rapport de plantage, ni courtier de donnees.</p>`,
        rights: `<p>Tout reste sur votre appareil, vous gardez donc la main : supprimer ${app.name} efface chaque reponse, chaque envie et chaque attente qu elle conservait. Nous ne detenons aucune donnee vous concernant, il n y a donc rien a retrouver, exporter ou supprimer sur demande. Pour toute question, ecrivez a aboyahyadev@icloud.com, nous repondons sous 30 jours.</p>`,
      },
      es: {
        data: `<p>Tus respuestas de configuracion, cada antojo que registras, cada espera y cada resultado se guardan en tu dispositivo, en el almacenamiento propio de ${app.name}. Pretty Toolkit no tiene acceso a nada de eso, nada se sube a nuestros servidores y no existe ninguna cuenta. Si haces copia de seguridad de tu iPhone, estos datos van en esa copia, que queda entre tu y Apple. Eliminar la app borra todo lo que guardaba.</p>`,
        collection: `<p>${app.name} no recopila nada. No recibimos tu nombre, email, telefono ni Apple ID, y tampoco tus antojos, tus esperas o tus respuestas. La version 1.0 no incluye ningun SDK de analitica: no sale ninguna estadistica de uso de tu dispositivo, ni siquiera anonima.</p>`,
        notifications: `<p>${app.name} envia dos notificaciones locales y nada mas: una cuando termina una espera que iniciaste y un recordatorio sobre tu prueba. Las dos se programan en tu dispositivo, ninguna lleva nada mas y nada llega desde un servidor. Puedes desactivar las notificaciones de la app cuando quieras en Ajustes de iOS.</p>`,
        services: `<p>${app.name} usa solo frameworks de Apple, entre ellos UserNotifications para los dos recordatorios anteriores y StoreKit para las compras, regidos por la politica de privacidad de Apple. La app no incluye ningun SDK de terceros: ni analitica, ni publicidad, ni informes de fallos, ni intermediarios de datos.</p>`,
        rights: `<p>Todo se queda en tu dispositivo, asi que mantienes el control: eliminar ${app.name} borra cada respuesta, cada antojo y cada espera que guardaba. No tenemos ningun dato tuyo, asi que no hay nada que buscar, exportar ni borrar a peticion. Si tienes cualquier duda, escribe a aboyahyadev@icloud.com y responderemos en 30 dias.</p>`,
      },
      de: {
        data: `<p>Deine Antworten aus der Einrichtung, jedes festgehaltene Verlangen, jede Wartezeit und jeder Ausgang liegen auf deinem Geraet, im eigenen Speicher von ${app.name}. Pretty Toolkit hat darauf keinen Zugriff, nichts wird auf unsere Server geladen, und es gibt kein Konto. Wenn du dein iPhone sicherst, sind diese Daten Teil dieser Sicherung, die zwischen dir und Apple bleibt. Das Loeschen der App entfernt alles, was sie gespeichert hatte.</p>`,
        collection: `<p>${app.name} erhebt nichts. Wir erhalten weder deinen Namen, deine E-Mail, deine Telefonnummer noch deine Apple-ID, und auch nicht dein Verlangen, deine Wartezeiten oder deine Antworten. Version 1.0 enthaelt kein Analyse-SDK: Es verlaesst keine Nutzungsstatistik dein Geraet, auch keine anonyme.</p>`,
        notifications: `<p>${app.name} sendet zwei lokale Mitteilungen und sonst nichts: eine, wenn eine von dir gestartete Wartezeit endet, und eine Erinnerung zu deiner Testphase. Beide werden auf deinem Geraet geplant, keine traegt darueber hinaus etwas mit sich, und nichts kommt von einem Server. Du kannst Mitteilungen fuer die App jederzeit in den iOS-Einstellungen abschalten.</p>`,
        services: `<p>${app.name} nutzt ausschliesslich Apple-Frameworks, darunter UserNotifications fuer die beiden Erinnerungen oben und StoreKit fuer Kaeufe, geregelt durch Apples Datenschutzrichtlinie. In der App steckt kein SDK von Dritten: keine Analyse, keine Werbung, keine Absturzberichte, keine Datenhaendler.</p>`,
        rights: `<p>Alles bleibt auf deinem Geraet, du behaeltst also die Kontrolle: Das Loeschen von ${app.name} entfernt jede Antwort, jedes Verlangen und jede Wartezeit, die sie gespeichert hatte. Wir halten keine Daten ueber dich, es gibt also nichts nachzuschlagen, zu exportieren oder auf Anfrage zu loeschen. Bei Fragen schreib an aboyahyadev@icloud.com, wir antworten innerhalb von 30 Tagen.</p>`,
      },
    },
    kantevo: {
      fr: {
        data: `<p>Chaque photo que vous prenez ou importez, chaque annotation que vous tracez dessus, chaque element, piece, etage, corps de metier et note que vous saisissez, votre identite visuelle, votre signature et chaque rapport PDF produit par ${app.name} sont stockes sur votre appareil, dans l espace de stockage de l app. Pretty Toolkit n y a aucun acces, rien n est envoye a nos serveurs et il n existe aucun compte. La sauvegarde va dans votre propre iCloud Drive, sur votre compte iCloud, et Export et Import dans les reglages vous permettent de deplacer cette copie vous-meme. Supprimer l app efface tout ce qu elle conservait sur l appareil.</p>`,
        collection: `<p>${app.name} ne collecte rien. Nous ne recevons ni votre nom, ni votre email, ni votre numero de telephone, ni votre identifiant Apple, et pas davantage vos photos, vos rapports ou ce que vous saisissez dans un element. La version 1.0 ne contient aucun SDK d analyse : aucune statistique d usage ne quitte votre appareil, pas meme anonyme, et l etiquette de confidentialite de l App Store indique qu aucune donnee n est collectee. L app n effectue aucun appel reseau en dehors de StoreKit d Apple, qui gere les achats.</p>`,
        services: `<p>${app.name} n utilise que des frameworks Apple : StoreKit pour les achats et iCloud Drive pour la sauvegarde conservee sur votre propre compte iCloud, le tout regi par la politique de confidentialite d Apple. L app ne contient aucun SDK tiers : ni analyse, ni publicite, ni rapport de plantage, ni courtier de donnees.</p>`,
        rights: `<p>Tout reste sur votre appareil, vous gardez donc la main : supprimer ${app.name} efface chaque photo, chaque element et chaque rapport qu elle conservait, et une sauvegarde placee dans votre propre iCloud Drive vous appartient et se supprime quand vous le decidez. Nous ne detenons aucune donnee vous concernant, il n y a donc rien a retrouver, exporter ou supprimer sur demande. Pour toute question, ecrivez a aboyahyadev@icloud.com, nous repondons sous 30 jours.</p>`,
        default: `<p>${app.name} retire par defaut les donnees GPS de chaque photo : les coordonnees qu un appareil photo inscrit habituellement dans l image sont supprimees avant que la photo soit enregistree dans l app ou placee dans un rapport. Enregistrer un lieu est un choix explicite : le reglage est desactive au premier lancement, et l activer enregistre le lieu dans l app, sur votre appareil, et nulle part ailleurs. Active ou non, rien de votre position ne nous est jamais transmis.</p>`,
      },
      es: {
        data: `<p>Cada foto que haces o importas, cada anotacion que dibujas encima, cada elemento, estancia, planta, gremio y nota que escribes, tu marca, tu firma y cada informe PDF que ${app.name} genera se guardan en tu dispositivo, en el almacenamiento propio de la app. Pretty Toolkit no tiene acceso a nada de eso, nada se sube a nuestros servidores y no existe ninguna cuenta. La copia de seguridad va a tu propio iCloud Drive, en tu cuenta de iCloud, y Exportar e Importar en Ajustes te dejan mover esa copia tu mismo. Eliminar la app borra todo lo que guardaba en el dispositivo.</p>`,
        collection: `<p>${app.name} no recopila nada. No recibimos tu nombre, email, telefono ni Apple ID, y tampoco tus fotos, tus informes ni lo que escribes en un elemento. La version 1.0 no incluye ningun SDK de analitica: no sale ninguna estadistica de uso de tu dispositivo, ni siquiera anonima, y la etiqueta de privacidad de la App Store indica que no se recopilan datos. La app no hace ninguna llamada de red salvo a StoreKit de Apple, que gestiona las compras.</p>`,
        services: `<p>${app.name} usa solo frameworks de Apple: StoreKit para las compras e iCloud Drive para la copia que se queda en tu propia cuenta de iCloud, todo ello regido por la politica de privacidad de Apple. La app no incluye ningun SDK de terceros: ni analitica, ni publicidad, ni informes de fallos, ni intermediarios de datos.</p>`,
        rights: `<p>Todo se queda en tu dispositivo, asi que mantienes el control: eliminar ${app.name} borra cada foto, cada elemento y cada informe que guardaba, y una copia de seguridad en tu propio iCloud Drive es tuya y la borras cuando quieras. No tenemos ningun dato tuyo, asi que no hay nada que buscar, exportar ni borrar a peticion. Si tienes cualquier duda, escribe a aboyahyadev@icloud.com y responderemos en 30 dias.</p>`,
        default: `<p>${app.name} quita por defecto los datos de GPS de cada foto: las coordenadas que una camara suele escribir dentro de la imagen se eliminan antes de que la foto se guarde en la app o se coloque en un informe. Registrar una ubicacion es una decision explicita: el ajuste esta desactivado la primera vez que abres la app, y activarlo guarda la ubicacion dentro de la app, en tu dispositivo, y en ningun otro sitio. Este activado o no, nada sobre donde estas nos llega jamas.</p>`,
      },
      de: {
        data: `<p>Jedes Foto, das du aufnimmst oder importierst, jede Markierung darauf, jeder Eintrag, jeder Raum, jedes Geschoss, jedes Gewerk und jede Notiz, die du erfasst, deine Marke, deine Unterschrift und jeder PDF-Bericht, den ${app.name} erstellt, liegen auf deinem Geraet, im eigenen Speicher der App. Pretty Toolkit hat darauf keinen Zugriff, nichts wird auf unsere Server geladen, und es gibt kein Konto. Die Sicherung geht in dein eigenes iCloud Drive, in deinen eigenen iCloud-Account, und Export und Import in den Einstellungen lassen dich diese Kopie selbst bewegen. Das Loeschen der App entfernt alles, was sie auf dem Geraet gespeichert hatte.</p>`,
        collection: `<p>${app.name} erhebt nichts. Wir erhalten weder deinen Namen, deine E-Mail, deine Telefonnummer noch deine Apple-ID, und auch nicht deine Fotos, deine Berichte oder das, was du in einen Eintrag schreibst. Version 1.0 enthaelt kein Analyse-SDK: Es verlaesst keine Nutzungsstatistik dein Geraet, auch keine anonyme, und das Datenschutzlabel im App Store weist keine Datenerfassung aus. Ausser Apples StoreKit, das Kaeufe abwickelt, macht die App keine Netzwerkaufrufe.</p>`,
        services: `<p>${app.name} nutzt ausschliesslich Apple-Frameworks: StoreKit fuer Kaeufe und iCloud Drive fuer die Sicherung in deinem eigenen iCloud-Account, alles geregelt durch Apples Datenschutzrichtlinie. In der App steckt kein SDK von Dritten: keine Analyse, keine Werbung, keine Absturzberichte, keine Datenhaendler.</p>`,
        rights: `<p>Alles bleibt auf deinem Geraet, du behaeltst also die Kontrolle: Das Loeschen von ${app.name} entfernt jedes Foto, jeden Eintrag und jeden Bericht, die sie gespeichert hatte, und eine Sicherung in deinem eigenen iCloud Drive gehoert dir und wird geloescht, wann du willst. Wir halten keine Daten ueber dich, es gibt also nichts nachzuschlagen, zu exportieren oder auf Anfrage zu loeschen. Bei Fragen schreib an aboyahyadev@icloud.com, wir antworten innerhalb von 30 Tagen.</p>`,
        default: `<p>${app.name} entfernt standardmaessig die GPS-Daten aus jedem Foto: Die Koordinaten, die eine Kamera sonst in das Bild schreibt, werden geloescht, bevor das Foto in der App gespeichert oder in einen Bericht gesetzt wird. Einen Ort festzuhalten ist eine ausdrueckliche Entscheidung: Die Einstellung ist beim ersten Start aus, und wer sie einschaltet, haelt den Ort in der App fest, auf dem Geraet und sonst nirgends. Ob ein- oder ausgeschaltet, nichts ueber deinen Aufenthaltsort erreicht uns jemals.</p>`,
      },
    },
  };

  // Headings that must differ per app for the same key. Esynit's disclaimer is
  // about legal status, not health, and its one `default`-keyed section is the
  // anonymous-analytics disclosure, and the shared labels would mislabel both.
  const appHeadingOverrides: Record<string, Record<Exclude<Locale, 'en'>, Record<string, string>>> = {
    esynit: {
      fr: { disclaimer: 'Avertissement sur la signature', default: 'Statistiques d usage anonymes' },
      es: { disclaimer: 'Aviso sobre la firma', default: 'Estadisticas de uso anonimas' },
      de: { disclaimer: 'Hinweis zur Unterschrift', default: 'Anonyme Nutzungsstatistiken' },
    },
    swipeve: {
      fr: { default: 'Statistiques d usage anonymes' },
      es: { default: 'Estadisticas de uso anonimas' },
      de: { default: 'Anonyme Nutzungsstatistiken' },
    },
    kantevo: {
      fr: { default: 'Localisation' },
      es: { default: 'Ubicacion' },
      de: { default: 'Standort' },
    },
  };

  const localeTemplates = {
    ...templates[locale],
    ...(appTemplateOverrides[app.slug]?.[locale] ?? {}),
  };

  const localeHeadings = {
    ...headingLabels[locale],
    ...(appHeadingOverrides[app.slug]?.[locale] ?? {}),
  };

  return app.privacy.sections.map((section) => {
    const key = keyFor(section.heading);
    return {
      heading: localeHeadings[key] ?? section.heading,
      content: localeTemplates[key] ?? localeTemplates.default,
    };
  });
}

export function getLocalizedApp(app: App, locale: Locale): App {
  if (locale === 'en') return app;
  const copy = appCopy[locale][app.slug];
  return {
    ...app,
    tagline: copy?.tagline ?? app.tagline,
    description: copy?.description ?? app.description,
    features: localizeFeatures(app, locale),
    faqs: localizeFaqs(app, locale),
    privacy: app.privacy
      ? {
          lastUpdated: app.privacy.lastUpdated,
          intro:
            locale === 'fr'
              ? `Cette politique explique comment ${app.name} collecte, utilise et protege vos informations. ${app.name} est publiee par Pretty Toolkit.`
              : locale === 'es'
                ? `Esta politica explica como ${app.name} recopila, usa y protege tu informacion. ${app.name} es publicada por Pretty Toolkit.`
                : `Diese Richtlinie erklaert, wie ${app.name} deine Informationen erhebt, nutzt und schuetzt. ${app.name} wird von Pretty Toolkit veroeffentlicht.`,
          sections: localizePrivacySections(app, locale) ?? app.privacy.sections,
        }
      : undefined,
  };
}

export function getLocalizedApps(locale: Locale): App[] {
  return apps.map((app) => getLocalizedApp(app, locale));
}

export function getSupportFaqs(locale: Locale): Faq[] {
  return ui[locale].support.faqs.map(([question, answer]) => ({ question, answer }));
}

export function getGeneralPrivacySections(locale: Locale): PrivacySection[] {
  return ui[locale].privacy.sections.map(([heading, content]) => ({ heading, content: `<p>${content}</p>` }));
}
