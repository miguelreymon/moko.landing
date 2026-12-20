export interface MoveItem {
  id: string;
  label: string;
  description: string;
  image: string;
  alt: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface GameItem {
  id: string;
  title: string;
  description: string;
  image: string;
  alt: string;
  variant: 'c1' | 'c2' | 'c3' | 'c4';
}

export interface AudienceTab {
  id: string;
  label: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

export interface VoiceBubble {
  speaker: 'me' | 'moko';
  text: string;
  label?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

/**
 * Configuración central de la landing de Moko.
 * Edita este archivo para cambiar textos, enlaces, juegos, emails o el endpoint
 * de la lista de espera sin necesidad de tocar los componentes.
 *
 * En Vercel también puedes definir variables de entorno opcionales:
 * - VITE_GAME_URL
 * - VITE_CONTACT_EMAIL
 * - VITE_WAITLIST_ENDPOINT
 * - VITE_PRIVACY_URL
 */
export const SITE_CONFIG = {
  branding: {
    logoImage: '/assets/aistudio/logoo_62afaecc.png',
    logoAlt: 'Moko',
  },

  links: {
    gameUrl: import.meta.env.VITE_GAME_URL || 'https://playmoko.es',
    gameDomainLabel: 'playmoko.es',
    contactEmail: import.meta.env.VITE_CONTACT_EMAIL || 'hola@playmoko.es',
    /** Endpoint de Formspree / Brevo / tu API. Si queda vacío, abre el correo. */
    waitlistEndpoint: import.meta.env.VITE_WAITLIST_ENDPOINT || '',
    waitlistSource: 'info.playmoko.es',
    privacyUrl: import.meta.env.VITE_PRIVACY_URL || '#',
  },

  share: {
    title: 'Moko',
    text: 'Abre este enlace en la tele y a jugar con el cuerpo:',
    copiedToast: 'Enlace copiado',
    fallbackToast: 'Escribe playmoko.es en tu tele',
  },

  hero: {
    titleLine1: 'Tu TV ya es una consola.',
    titleLine2: 'Solo te falta moverte.',
    subtitle:
      'Sin mandos, sin comprar nada y sin instalar. Pones Moko en la tele, apoyas el móvil y juegas con todo el cuerpo.',
    ctaLabel: 'Jugar gratis',
    shareLabel: 'Mándame el enlace para la tele',
    signCaption: 'Escribe en el navegador de tu TV',
    mascotsAriaLabel:
      'Los tres Moko, azul, rojo y amarillo, asomando por una colina',
  },

  movesSection: {
    heading: 'Tu cuerpo es el mando',
    subtitle: 'Muévete y Moko te copia en la tele.',
    defaultLabel: 'TU MÓVIL VE',
    defaultDescription: 'Desliza y toca un gesto para ver qué hace Moko.',
    items: [
      {
        id: 'derecha',
        label: 'DERECHA',
        description: 'Te mueves a la derecha y Moko corre hacia la derecha.',
        image: '/images/move-derecha.webp',
        alt: 'Moko corre a la derecha',
      },
      {
        id: 'izquierda',
        label: 'IZQUIERDA',
        description: 'Te mueves a la izquierda y Moko va contigo.',
        image: '/images/move-izquierda.webp',
        alt: 'Moko corre a la izquierda',
      },
      {
        id: 'agachate',
        label: 'AGÁCHATE',
        description: 'Te agachas de verdad y Moko esquiva por debajo.',
        image: '/images/move-agachate.webp',
        alt: 'Moko agachado',
      },
      {
        id: 'lanzar',
        label: 'LANZAR',
        description: 'Lanzas con el brazo y la bola sale disparada.',
        image: '/images/move-lanzar.webp',
        alt: 'Moko lanza una bola',
      },
      {
        id: 'mas',
        label: 'Y MÁS',
        description:
          'Saltar, dar puñetazos, subir las manos, correr en el sitio o quedarte congelado.',
        image: '/images/move-mas.webp',
        alt: 'Moko con los brazos abiertos',
      },
    ] satisfies MoveItem[],
  },

  howToPlaySection: {
    heading: 'Tele para ver. Móvil para jugar.',
    roomCodeBadge: 'Sala 4 7 1 9',
    tvImage: '/images/tv-menu.webp',
    tvImageAlt: 'Menú de juegos de Moko en una tele',
    phoneAriaLabel: 'Pantalla del móvil con tu silueta en puntos',
    phoneBadge: 'te ve así',
    steps: [
      {
        title: 'Abre playmoko.es en la tele',
        description:
          'Vale una tele con navegador, un Chromecast o un ordenador conectado.',
      },
      {
        title: 'Escanea el QR con tu móvil',
        description: 'O escribe el código de 4 cifras que sale en pantalla.',
      },
      {
        title: 'Apoya el móvil y muévete',
        description:
          'Hace de cámara y de mando. Tú saltas, te agachas y corres.',
      },
    ] satisfies StepItem[],
    note: '¿Sin tele? También puedes jugar en un ordenador, tablet o directamente en el móvil, aunque para los niños la experiencia en pantalla grande es mucho mejor.',
  },

  gamesSection: {
    heading: 'Más de 20 juegos. Ninguno sentado.',
    categories: ['Deportes', 'Aventuras', 'Música', 'Puzle'],
    games: [
      {
        id: 'huida-jurasica',
        title: 'Huida jurásica',
        description: 'Corre en el sitio para que el T-Rex no te alcance.',
        image: '/images/game-huida-jurasica.webp',
        alt: 'Un niño huye de un T-Rex por un puente en la jungla',
        variant: 'c1',
      },
      {
        id: 'super-portero',
        title: 'Súper portero',
        description: 'Tus manos son los guantes. Para todos los balones.',
        image: '/images/game-super-portero.webp',
        alt: 'Moko de portero parando un balón',
        variant: 'c2',
      },
      {
        id: 'topo-loco',
        title: 'Topo loco',
        description: 'Golpea a los Moko antes de que se escondan.',
        image: '/images/game-topo-loco.webp',
        alt: 'Moko asomando de agujeros en el césped',
        variant: 'c3',
      },
      {
        id: 'moko-disco',
        title: 'Moko Disco',
        description: 'Imita los pasos de baile y suma puntos.',
        image: '/images/game-moko-disco.webp',
        alt: 'Moko bailando en una pista de discoteca',
        variant: 'c4',
      },
      {
        id: 'limpia-pantalla',
        title: 'Limpia pantalla',
        description: 'Quita el slime a manotazos. Haz combos.',
        image: '/images/game-limpia-pantalla.webp',
        alt: 'Una pantalla cubierta de slime verde',
        variant: 'c3',
      },
      {
        id: 'speed-run',
        title: 'Speed Run',
        description: 'Salta, agáchate y esquiva hasta la meta.',
        image: '/images/game-speed-run.webp',
        alt: 'Moko azul y Moko rojo corriendo entre nubes',
        variant: 'c1',
      },
      {
        id: 'pose-dojo',
        title: 'Pose Dojo',
        description: 'Copia la pose antes de que acabe el tiempo.',
        image: '/images/game-pose-dojo.webp',
        alt: 'Dos Moko con kimono copiando una pose',
        variant: 'c2',
      },
      {
        id: 'concurso-saltos',
        title: 'Concurso de saltos',
        description: '¿Quién salta más en medio minuto?',
        image: '/images/game-concurso-saltos.webp',
        alt: 'Moko azul y Moko rojo saltando',
        variant: 'c4',
      },
    ] satisfies GameItem[],
  },

  whoSection: {
    heading: 'Juega con quien tengas cerca',
    pill: '¿Quién juega?',
    tablistAriaLabel: 'Con quién juegas',
    tabs: [
      {
        id: 'familia',
        label: 'Familia',
        title: 'La tarde de lluvia, resuelta.',
        description:
          'Peques y mayores juegan a la vez, en el salón y sin tocar ningún mando. Gastan energía y se ríen un rato largo.',
        image: '/images/game-super-portero.webp',
        alt: 'Moko de portero',
      },
      {
        id: 'duelo',
        label: 'Duelo',
        title: 'Azul contra rojo.',
        description:
          'Dos jugadores en la misma pantalla, sin pantalla partida. Cada uno con su color y su marcador.',
        image: '/images/game-concurso-saltos.webp',
        alt: 'Moko azul y Moko rojo compitiendo',
      },
      {
        id: 'online',
        label: 'Online',
        title: 'Otras familias, juego seguro.',
        description:
          'Juega con otras familias online de forma segura, sin chats abiertos ni vídeo compartido: solo se envían los puntos del movimiento.',
        image: '/images/game-speed-run.webp',
        alt: 'Moko azul y Moko rojo jugando juntos',
      },
    ] satisfies AudienceTab[],
  },

  voiceAndPrivacySection: {
    heading: 'Hasta le hablas a la tele',
    subtitle:
      'Si no quieres soltar nada, díselo en voz alta. Te entiende en español.',
    bubbles: [
      { speaker: 'me', text: '«¡Pausa!»' },
      { speaker: 'moko', label: 'En la tele', text: 'El juego se pausa.' },
      { speaker: 'me', text: '«Seguir jugando»' },
      { speaker: 'moko', label: 'En la tele', text: 'El juego sigue.' },
      { speaker: 'me', text: '«Sí»' },
      { speaker: 'moko', label: 'En la tele', text: 'Empieza otra partida.' },
    ] satisfies VoiceBubble[],
    hint: 'También entiende «Salir del juego» y «No» al terminar la partida.',
    notNeededHeading: 'Lo que no vas a necesitar',
    notNeededItems: ['Mandos', 'Consola', 'Cámara especial', 'Descargas'],
    privacyPill: 'Tu privacidad',
    privacyTitle: 'Tu cámara no sube vídeo',
    privacyDescription:
      'El móvil te analiza él mismo. A la tele solo viajan unos puntos del cuerpo, no tu vídeo.',
  },

  premiumSection: {
    heading: 'Hoy es gratis',
    tag: 'Muy pronto',
    title: 'Moko Premium',
    description:
      'Moko es gratis y ya puedes jugar. Estamos preparando una versión Premium con más cosas. Apúntate y te avisamos antes que a nadie.',
    perks: [
      'Mundos nuevos llenos de aventuras, pruebas y sorpresas para jugar en familia.',
    ],
    finePrint: '',
    emailLabel: 'Tu email',
    emailPlaceholder: 'tu@email.com',
    submitLabel: 'Avisadme',
    privacyNote:
      'Solo usaremos tu email para avisarte del Premium. Puedes darte de baja cuando quieras.',
    successMessage: '¡Hecho! Te avisaremos cuando salga.',
    invalidEmailToast: 'Revisa tu email',
    errorToast: 'No se pudo enviar. Inténtalo otra vez',
  },

  faqSection: {
    heading: 'Preguntas frecuentes',
    subtitle: 'Todo lo que quieres saber antes de saltar.',
    items: [
      {
        id: 'mandos-app',
        question: '¿Necesito consola, mandos o instalar alguna app?',
        answer:
          'No. Solo necesitas abrir playmoko.es en el navegador de la tele (o un ordenador) y escanear el QR con tu móvil. Sin descargas, sin cables y sin registrarte.',
      },
      {
        id: 'dispositivos',
        question: '¿Qué tele o dispositivo me sirve?',
        answer:
          'Funciona en Smart TV con navegador, Chromecast, un ordenador conectado a la tele o una pizarra digital en clase. Si no tienes tele, también puedes jugar en un portátil, tablet o móvil con cámara.',
      },
      {
        id: 'solo-movil',
        question: '¿Puedo jugar solo con el móvil, sin tele?',
        answer:
          'Sí, puedes jugar directamente desde el móvil usando su cámara, pero la experiencia no es la misma para los niños. En una pantalla pequeña cuesta más ver los detalles y moverse con libertad, así que siempre recomendamos jugarlo en la tele, un ordenador o una tablet.',
      },
      {
        id: 'privacidad',
        question: '¿La cámara del móvil graba o sube vídeo?',
        answer:
          'Nunca. Tu móvil analiza el movimiento en el propio dispositivo y a la tele solo envía unos puntos de la postura. No se guarda ni se sube ningún vídeo.',
      },
      {
        id: 'espacio-luz',
        question: '¿Cuánto espacio y luz necesito para que me detecte bien?',
        answer:
          'Con unos dos metros libres delante del móvil y una luz normal de salón ya funciona estupendo. Procura apoyar el móvil estable y que se vea bien tu cuerpo entero.',
      },
      {
        id: 'dos-jugadores',
        question: '¿Pueden jugar dos personas a la vez?',
        answer:
          'Sí. Hay juegos en modo duelo para jugar dos en la misma pantalla (azul contra rojo), cada uno con su color y su marcador, además de juegos para mover a toda la clase.',
      },
      {
        id: 'gratis',
        question: '¿Moko es gratis?',
        answer:
          'Sí, puedes jugar gratis ahora mismo a más de 20 juegos. Más adelante llegará Moko Premium con mundos nuevos y entrenos, pero la versión gratuita seguirá disponible.',
      },
    ] satisfies FaqItem[],
  },

  finalCta: {
    heading: 'playmoko.es',
    subtitle: 'Gratis, sin registrarte y en menos de un minuto.',
    ctaLabel: 'Jugar gratis',
    shareLabel: 'Mándame el enlace',
    copyLabel: 'Copiar playmoko.es',
    mascotsAriaLabel: 'Los tres Moko despidiéndose',
    tagline: 'Juega a lo grande.',
    privacyLinkLabel: 'Privacidad',
    contactLinkLabel: 'Contacto',
  },
} as const;
