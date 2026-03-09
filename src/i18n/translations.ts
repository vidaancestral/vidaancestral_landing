export const SUPPORTED_LANGS = ['en', 'es'] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

/** Flat key → translated string */
export const t: Record<Lang, Record<string, string>> = {
  en: {
    // Navbar
    'nav.home':     'Home',
    'nav.rituals':  'Rituals',
    'nav.readings': 'Readings',
    'nav.shop':     'Shop',
    'nav.contact':  'Contact',
    'nav.cta':      'Book Your Reading',

    // Hero
    'hero.overline': '✦ &nbsp; Sacred Ancestral Wisdom &nbsp; ✦',
    'hero.line1':    'Awaken your energy,',
    'hero.line2':    'through ancestral wisdom.',
    'hero.sub':      'Rituals, protection, spiritual guidance and conscious expansion.',
    'hero.btn1':     'Explore Rituals',
    'hero.btn2':     'Book a Reading',

    // Services
    'services.overline':  '✦ &nbsp; What We Offer &nbsp; ✦',
    'services.title':     'Spiritual Offerings',
    'services.subtitle':  'Every service is a doorway. Choose the one your soul is calling you toward.',
    'services.rituals.title':     'Personalized Rituals',
    'services.rituals.desc':      'Rituals crafted exclusively for you. Sacred ceremonies aligned with your intention, your moment, and your energy.',
    'services.rituals.cta':       'Book a Ritual',
    'services.riego.title':       'Energy Irrigations',
    'services.riego.desc':        'Purify and renew your energetic field with sacred plant-based cleansings that restore your natural luminous flow.',
    'services.riego.cta':         'Restore Your Flow',
    'services.esoteric.title':    'Esoteric Products',
    'services.esoteric.desc':     'Handpicked items charged with intention — candles, incense, oils, and tools for your spiritual practice.',
    'services.esoteric.cta':      'Shop the Collection',
    'services.baths.title':       'Spiritual Baths',
    'services.baths.desc':        'Sacred baths prepared with flowers, herbs, and prayers to cleanse your aura and elevate your vibration.',
    'services.baths.cta':         'Elevate Your Aura',
    'services.essences.title':    'Energy Essences',
    'services.essences.desc':     'Vibrational essences infused with healing frequencies to support your emotional and spiritual balance.',
    'services.essences.cta':      'Explore Essences',
    'services.tarot.title':       'Tarot Reading',
    'services.tarot.desc':        'Discover the messages the universe is sending you. Let the cards reveal what your soul already knows.',
    'services.tarot.cta':         'Consult the Cards',
    'services.channeling.title':  'Spiritual Channeling',
    'services.channeling.desc':   'Connect with higher dimensions through channeled messages that bring clarity, healing, and divine guidance.',
    'services.channeling.cta':    'Open the Channel',
    'services.religious.title':   'Religious Products',
    'services.religious.desc':    'Sacred images, candles, rosaries, and devotional items to honor your faith and deepen your spiritual practice.',
    'services.religious.cta':     'View Products',

    // Manifesto
    'manifesto.overline':       '✦ &nbsp; The Truth &nbsp; ✦',
    'manifesto.phrase':         'Energy<br/>never lies.',
    'manifesto.response':       '&ldquo;You only need to learn<br/><em>how to listen.</em>&rdquo;',
    'manifesto.pillar1.title':  'Authentic Guidance',
    'manifesto.pillar1.text':   'Rooted in ancestral tradition. Every reading and ritual is offered with integrity and sacred intention.',
    'manifesto.pillar2.title':  'Conscious Practice',
    'manifesto.pillar2.text':   "We don't perform rituals for show. We co-create them with you — aligned to the cycles of your energy.",
    'manifesto.pillar3.title':  'Soul Alignment',
    'manifesto.pillar3.text':   'Deep integration of the spiritual with the everyday. We walk with you toward your most aligned self.',

    // Journey
    'journey.overline':      '✦ &nbsp; Your Path &nbsp; ✦',
    'journey.title':         'The Spiritual Journey',
    'journey.card1.title':   'Set Your Intention',
    'journey.card1.desc':    'Every ritual begins with a clear and sacred intention. Before the ceremony, we create space for you to arrive fully — to voice what you seek, and to open your energy to receive.',
    'journey.card1.tag1':    'Clarity',
    'journey.card1.tag2':    'Presence',
    'journey.card1.tag3':    'Openness',
    'journey.card2.title':   'Activate the Ritual',
    'journey.card2.desc':    'Guided by sacred symbols, ancestral chants, and the elements, we open the portal. The ritual activates a field of high vibrational energy aligned with your intention.',
    'journey.card2.tag1':    'Activation',
    'journey.card2.tag2':    'Ceremony',
    'journey.card2.tag3':    'Flow',
    'journey.card3.title':   'Manifest Alignment',
    'journey.card3.desc':    'The energy moves. What was blocked is now flowing. Carrying the frequency of your ritual, you return to daily life as a more aligned, expanded, and luminous version of yourself.',
    'journey.card3.tag1':    'Manifestation',
    'journey.card3.tag2':    'Expansion',
    'journey.card3.tag3':    'Integration',

    // Testimonials
    'testimonials.overline':  '✦ &nbsp; Voices of Light &nbsp; ✦',
    'testimonials.title':     'What the Community Says',
    'testimonials.subtitle':  'Transformations shared by souls who chose to trust the energy.',

    // Final CTA
    'finalCta.overline':   '✦ &nbsp; One Last Invitation &nbsp; ✦',
    'finalCta.headline1':  'Your energy',
    'finalCta.headline2':  'brought you here.',
    'finalCta.sub':        'Trust it.',
    'finalCta.btn':        'Book Your Session',
    'finalCta.footnote':   'No prior experience required. Only your open heart.',

    // Footer
    'footer.tagline':    'Eternal Wisdom. Present Energy.',
    'footer.navigate':   'Navigate',
    'footer.offerings':  'Offerings',
    'footer.connect':    'Connect',
    'footer.nav.home':       'Home',
    'footer.nav.rituals':    'Rituals',
    'footer.nav.readings':   'Readings',
    'footer.nav.shop':       'Shop',
    'footer.nav.contact':    'Contact',
    'footer.svc.rituals':    'Personalized Rituals',
    'footer.svc.riego':      'Energy Irrigations',
    'footer.svc.esoteric':   'Esoteric Products',
    'footer.svc.baths':      'Spiritual Baths',
    'footer.svc.essences':   'Energy Essences',
    'footer.svc.tarot':      'Tarot Reading',
    'footer.svc.channeling': 'Spiritual Channeling',
    'footer.svc.religious':  'Religious Products',
    'footer.hours':    'Mon – Sat · 9am – 7pm',
    'footer.bookBtn':  'Book a Session →',
    'footer.copy':     '© 2026 Vida Ancestral — All rights reserved.',
    'footer.privacy':  'Privacy Policy',
    'footer.terms':    'Terms of Service',
  },

  es: {
    // Navbar
    'nav.home':     'Inicio',
    'nav.rituals':  'Rituales',
    'nav.readings': 'Lecturas',
    'nav.shop':     'Tienda',
    'nav.contact':  'Contacto',
    'nav.cta':      'Reservar Lectura',

    // Hero
    'hero.overline': '✦ &nbsp; Sabiduría Ancestral Sagrada &nbsp; ✦',
    'hero.line1':    'Despierta tu energía,',
    'hero.line2':    'a través de la sabiduría ancestral.',
    'hero.sub':      'Rituales, protección, guía espiritual y expansión consciente.',
    'hero.btn1':     'Explorar Rituales',
    'hero.btn2':     'Reservar Lectura',

    // Services
    'services.overline':  '✦ &nbsp; Lo Que Ofrecemos &nbsp; ✦',
    'services.title':     'Ofrendas Espirituales',
    'services.subtitle':  'Cada servicio es una puerta. Elige aquella hacia la que tu alma te llama.',
    'services.rituals.title':     'Rituales Personalizados',
    'services.rituals.desc':      'Rituales creados exclusivamente para ti. Ceremonias sagradas alineadas con tu intención, tu momento y tu energía.',
    'services.rituals.cta':       'Reservar un Ritual',
    'services.riego.title':       'Riegos Energéticos',
    'services.riego.desc':        'Purifica y renueva tu campo energético con limpiezas sagradas de plantas que restauran tu flujo luminoso natural.',
    'services.riego.cta':         'Restaurar tu Flujo',
    'services.esoteric.title':    'Productos Esotéricos',
    'services.esoteric.desc':     'Artículos seleccionados y cargados con intención — velas, inciensos, aceites y herramientas para tu práctica espiritual.',
    'services.esoteric.cta':      'Ver la Colección',
    'services.baths.title':       'Baños Espirituales',
    'services.baths.desc':        'Baños sagrados preparados con flores, hierbas y oraciones para limpiar tu aura y elevar tu vibración.',
    'services.baths.cta':         'Elevar tu Aura',
    'services.essences.title':    'Esencias Energéticas',
    'services.essences.desc':     'Esencias vibracionales infundidas con frecuencias sanadoras para apoyar tu equilibrio emocional y espiritual.',
    'services.essences.cta':      'Explorar Esencias',
    'services.tarot.title':       'Lecturas de Tarot',
    'services.tarot.desc':        'Descubre los mensajes que el universo te envía. Deja que las cartas revelen lo que tu alma ya sabe.',
    'services.tarot.cta':         'Consultar las Cartas',
    'services.channeling.title':  'Canalizaciones Espirituales',
    'services.channeling.desc':   'Conéctate con dimensiones superiores a través de mensajes canalizados que traen claridad, sanación y guía divina.',
    'services.channeling.cta':    'Abrir el Canal',
    'services.religious.title':   'Productos Religiosos',
    'services.religious.desc':    'Imágenes sagradas, velas, rosarios y artículos devocionales para honrar tu fe y profundizar tu práctica espiritual.',
    'services.religious.cta':     'Ver Productos',

    // Manifesto
    'manifesto.overline':       '✦ &nbsp; La Verdad &nbsp; ✦',
    'manifesto.phrase':         'La energía<br/>nunca miente.',
    'manifesto.response':       '&ldquo;Solo necesitas aprender<br/><em>a escucharla.</em>&rdquo;',
    'manifesto.pillar1.title':  'Guía Auténtica',
    'manifesto.pillar1.text':   'Arraigada en la tradición ancestral. Cada lectura y ritual se ofrece con integridad e intención sagrada.',
    'manifesto.pillar2.title':  'Práctica Consciente',
    'manifesto.pillar2.text':   'No realizamos rituales por apariencias. Los co-creamos contigo — alineados con los ciclos de tu energía.',
    'manifesto.pillar3.title':  'Alineamiento del Alma',
    'manifesto.pillar3.text':   'Integración profunda de lo espiritual con lo cotidiano. Caminamos contigo hacia tu ser más alineado.',

    // Journey
    'journey.overline':      '✦ &nbsp; Tu Camino &nbsp; ✦',
    'journey.title':         'El Viaje Espiritual',
    'journey.card1.title':   'Establece tu Intención',
    'journey.card1.desc':    'Todo ritual comienza con una intención clara y sagrada. Antes de la ceremonia, creamos un espacio para que llegues plenamente — para expresar lo que buscas y abrir tu energía a recibirlo.',
    'journey.card1.tag1':    'Claridad',
    'journey.card1.tag2':    'Presencia',
    'journey.card1.tag3':    'Apertura',
    'journey.card2.title':   'Activa el Ritual',
    'journey.card2.desc':    'Guiados por símbolos sagrados, cantos ancestrales y los elementos, abrimos el portal. El ritual activa un campo de alta energía vibracional alineado con tu intención.',
    'journey.card2.tag1':    'Activación',
    'journey.card2.tag2':    'Ceremonia',
    'journey.card2.tag3':    'Flujo',
    'journey.card3.title':   'Manifiesta el Alineamiento',
    'journey.card3.desc':    'La energía se mueve. Lo que estaba bloqueado ahora fluye. Llevando la frecuencia de tu ritual, regresas a la vida diaria como una versión más alineada, expandida y luminosa de ti mismo.',
    'journey.card3.tag1':    'Manifestación',
    'journey.card3.tag2':    'Expansión',
    'journey.card3.tag3':    'Integración',

    // Testimonials
    'testimonials.overline':  '✦ &nbsp; Voces de Luz &nbsp; ✦',
    'testimonials.title':     'Lo Que Dice la Comunidad',
    'testimonials.subtitle':  'Transformaciones compartidas por almas que eligieron confiar en la energía.',

    // Final CTA
    'finalCta.overline':   '✦ &nbsp; Una Última Invitación &nbsp; ✦',
    'finalCta.headline1':  'Tu energía',
    'finalCta.headline2':  'te trajo hasta aquí.',
    'finalCta.sub':        'Confía en ella.',
    'finalCta.btn':        'Reservar tu Sesión',
    'finalCta.footnote':   'No se requiere experiencia previa. Solo tu corazón abierto.',

    // Footer
    'footer.tagline':    'Sabiduría Eterna. Energía Presente.',
    'footer.navigate':   'Navegar',
    'footer.offerings':  'Ofrendas',
    'footer.connect':    'Conectar',
    'footer.nav.home':       'Inicio',
    'footer.nav.rituals':    'Rituales',
    'footer.nav.readings':   'Lecturas',
    'footer.nav.shop':       'Tienda',
    'footer.nav.contact':    'Contacto',
    'footer.svc.rituals':    'Rituales Personalizados',
    'footer.svc.riego':      'Riegos Energéticos',
    'footer.svc.esoteric':   'Productos Esotéricos',
    'footer.svc.baths':      'Baños Espirituales',
    'footer.svc.essences':   'Esencias Energéticas',
    'footer.svc.tarot':      'Lecturas de Tarot',
    'footer.svc.channeling': 'Canalizaciones Espirituales',
    'footer.svc.religious':  'Productos Religiosos',
    'footer.hours':    'Lun – Sáb · 9am – 7pm',
    'footer.bookBtn':  'Reservar Sesión →',
    'footer.copy':     '© 2026 Vida Ancestral — Todos los derechos reservados.',
    'footer.privacy':  'Política de Privacidad',
    'footer.terms':    'Términos de Servicio',
  },
};

/** Detect the best language from browser + localStorage */
export function detectLang(): Lang {
  if (typeof window === 'undefined') return DEFAULT_LANG;
  const stored = localStorage.getItem('vida-lang') as Lang | null;
  if (stored && SUPPORTED_LANGS.includes(stored)) return stored;
  const browser = (navigator.language || '').slice(0, 2).toLowerCase() as Lang;
  return SUPPORTED_LANGS.includes(browser) ? browser : DEFAULT_LANG;
}

/** Apply translations to all [data-i18n] elements */
export function applyTranslations(lang: Lang) {
  const texts = t[lang] ?? t[DEFAULT_LANG];
  document.querySelectorAll<HTMLElement>('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n')!;
    if (key in texts) el.innerHTML = texts[key];
  });
  document.documentElement.lang = lang;
  document.documentElement.setAttribute('data-lang', lang);
  localStorage.setItem('vida-lang', lang);
  window.dispatchEvent(new CustomEvent('vida:lang', { detail: lang }));
}
