export const STORE = {
  name: "Xander's Desserts",
  slogan: 'Freshness you feel, flavor you remember',
  tagline: 'Dulzura en cada detalle',
  /** Número de WhatsApp con código de país (+591 Bolivia). Único punto de cambio. */
  whatsapp: '59175003276',
  phoneDisplay: '75003276',
  instagram: { handle: '@xandersdessert', url: 'https://www.instagram.com/xandersdessert/' },
  instagramLight: { handle: '@xanders.desserts.light', url: 'https://www.instagram.com/xanders.desserts.light/' },
  tiktok: { handle: '@xanders.desserts', url: 'https://www.tiktok.com/@xanders.desserts' },
  byOrderNotice: 'Pedidos únicamente por encargo',
  christmasClosing:
    'Elaborados con mucho cariño, chocolate y ese toque especial que hace más dulce la Navidad.',
  maxMessageLength: 2000,
  cartKey: 'xander.cart',
} as const;
