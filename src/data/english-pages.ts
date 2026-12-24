export type MxEnglishPage = {
  slug: string;
  city: string;
  isPilot?: boolean;
  serviceCode: string;
  esAlternatePath: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  h1: string;
  intro: string;
  priceHighlight: string;
  priceSubtext: string;
  areas: string[];
  offerings: Array<{ name: string; copPrice: string; usdApprox: string; detail: string; serviceCode: string }>;
  faqs: Array<{ question: string; answer: string }>;
};

export const MX_ENGLISH_PAGES: MxEnglishPage[] = [
  {
    slug: 'iv-drip-bogota',
    city: 'Bogotá',
    serviceCode: 'sueroterapia_formulada',
    esAlternatePath: '/servicios-medicos/suero-multivitaminico/',
    metaTitle: 'On-Demand IV Drip Bogotá (No Membership) | MedicExpress',
    metaDescription:
      'Pay-per-visit mobile IV drip in Bogotá hotels & Airbnbs ($165k–$270k COP / ~$41–$68 USD). No membership, 24/7 English WhatsApp concierge, ReTHUS nurses & Bold cards.',
    badge: 'Bogotá On-Demand · No Membership · Hotels & Airbnbs',
    h1: 'On-Demand Mobile IV Drip in Bogotá — No Membership Needed',
    intro:
      'Need fast IV hydration for altitude, jet lag or recovery at your hotel or Airbnb in Bogotá without buying a monthly health plan? Book in English via WhatsApp 24/7 — coordinated by SMD Vital Bogotá with ReTHUS-certified Spanish-speaking nurses and international card payment (Bold) after completion.',
    priceHighlight: '$165,000 – $270,000 COP (~$41 – $68 USD)',
    priceSubtext: 'All-inclusive. Zero prepayment. Visa, Mastercard & Amex accepted via Bold link.',
    areas: ['Chicó & Zona T', 'Chapinero & Rosales', 'Usaquén & Santa Bárbara', 'Cedritos', 'Suba', 'Teusaquillo'],
    offerings: [
      { name: 'Hydration & Recovery IV Drip', copPrice: '$165,000 COP', usdApprox: '~$41 USD', detail: 'All-inclusive mobile IV hydration with sterile single-use supplies.', serviceCode: 'suero_hidratacion' },
      { name: 'Formulated IV Therapy (Immunity & Energy)', copPrice: '$220,000 COP', usdApprox: '~$55 USD', detail: 'Formulated IV drip after quick clinical screening (no prescription needed with mobile consent if no red flags).', serviceCode: 'sueroterapia_formulada' },
      { name: 'Advanced Premium IV Therapy', copPrice: '$270,000 COP', usdApprox: '~$68 USD', detail: 'Premium revitalization IV infusion delivered to your room.', serviceCode: 'sueroterapia_avanzada' }
    ],
    faqs: [
      { question: 'Do I need monthly membership or Colombian insurance?', answer: 'No. MedicExpress coordinates single pay-per-visit nursing care through SMD Vital Bogotá with zero upfront payment.' },
      { question: 'How does English communication work?', answer: 'Our 24/7 WhatsApp concierge handles everything in English (including live translation), while our ReTHUS-certified Colombian nurses perform the procedure on-site in Spanish.' }
    ]
  },
  {
    slug: 'ear-wax-removal-bogota',
    city: 'Bogotá',
    serviceCode: 'lavado_oidos',
    esAlternatePath: '/servicios-medicos/lavado-de-oido/',
    metaTitle: 'Mobile Ear Wax Removal Bogotá ($35 USD) | MedicExpress',
    metaDescription:
      'On-demand ear wax removal & otoscopy at your Bogotá hotel or home ($140,000 COP / ~$35 USD for 1 or both ears). 99% cleared 1st visit. English WhatsApp concierge.',
    badge: 'Bogotá On-Demand · 99% Cleared in First Visit',
    h1: 'Mobile Ear Wax Removal in Bogotá — Hotel & Home Visits',
    intro:
      'Blocked ear after flying into Bogotá? Book professional ear irrigation and otoscopy at your hotel or apartment for a fixed $140,000 COP (~$35 USD) covering one or both ears. Book in English on WhatsApp and pay by card after the visit.',
    priceHighlight: '$140,000 COP (~$35 USD)',
    priceSubtext: 'Fixed all-inclusive price for one or both ears + otoscopy. Pay via Bold card link at completion.',
    areas: ['Chicó & Zona T', 'Chapinero', 'Usaquén', 'Cedritos', 'Suba', 'Teusaquillo'],
    offerings: [
      { name: 'Ear Wax Removal (1 or both ears)', copPrice: '$140,000 COP', usdApprox: '~$35 USD', detail: 'Otoscopic check + gentle clinical ear cleaning at your hotel or home.', serviceCode: 'lavado_oidos' },
      { name: 'Vital Signs Check', copPrice: '$115,000 COP', usdApprox: '~$29 USD', detail: 'Oxygen saturation (altitude), blood pressure, heart rate and temperature.', serviceCode: 'signos_vitales' },
      { name: 'Respiratory Therapy / Nebulization', copPrice: '$140,000 COP', usdApprox: '~$35 USD', detail: 'Home respiratory session with sterile supplies.', serviceCode: 'terapia_respiratoria' }
    ],
    faqs: [
      { question: 'Does $140,000 COP cover both ears?', answer: 'Yes — one fixed fee covers otoscopy and cleaning of one or both ears during the same visit.' },
      { question: 'Can I pay with a foreign card?', answer: 'Yes. Zero prepayment — pay at completion via our Bold payment link (Visa, Mastercard, Amex).' }
    ]
  },
  {
    slug: 'home-nurse-post-op-bogota',
    city: 'Bogotá',
    serviceCode: 'enfermeria',
    esAlternatePath: '/servicios-de-enfermeria/enfermeria-a-nivel-domiciliario-y-hospitalario/',
    metaTitle: 'Home Nurse, Wound Care & Injections Bogotá | MedicExpress',
    metaDescription:
      'On-demand certified nursing in Bogotá without 7-day minimums: wound care ($150k), stitch removal ($125k), injections ($110k), Foley catheter & shifts 6h–24h. English WhatsApp.',
    badge: 'Bogotá · No 7-Day Minimum · ReTHUS-Certified Nurses',
    h1: 'On-Demand Home Nurse, Wound Care & Post-Op Shifts in Bogotá',
    intro:
      'Book certified ReTHUS nursing care on-demand in Bogotá without agency minimums or monthly plans: wound dressing, stitch removal, injections, Foley catheter changes and 6h–24h recovery shifts. English WhatsApp concierge 24/7 + Spanish-speaking nurses on-site.',
    priceHighlight: 'Procedures from $110,000 COP (~$28 USD) · Shifts 6h–24h',
    priceSubtext: 'No mandatory 7-day minimum. Optional 7+ day 24h plan: $330,000 COP/day (~$83 USD/day).',
    areas: ['Chapinero & Chicó', 'Usaquén', 'Cedritos', 'Suba', 'Teusaquillo', 'Chía (North Sabana + transport)'],
    offerings: [
      { name: 'Nursing Shifts (6h / 8h / 12h / 24h)', copPrice: '$130k – $350k COP', usdApprox: '~$33 – $88 USD', detail: 'Post-op, senior care & hospital escort. 7+ day 24h plan: $330k/day.', serviceCode: 'enfermeria' },
      { name: 'Wound Care & Stitch Removal', copPrice: 'Stitches $125k · Wounds $150k', usdApprox: '~$31 – $38 USD', detail: 'Sterilized clinical instruments and disposable supplies included.', serviceCode: 'cura_heridas' },
      { name: 'Home Injections & Foley Catheter', copPrice: 'Inj $110k · Catheter $150k–$230k', usdApprox: '~$28 – $58 USD', detail: 'Aseptic nursing procedures at your residence or hotel.', serviceCode: 'inyectologia' }
    ],
    faqs: [
      { question: 'Is there a 7-day minimum to hire a nurse?', answer: 'No. Book single procedures or single 4h, 6h, 8h, 12h or 24h shifts. The $330k/day rate applies if you choose a 7+ day 24h plan.' },
      { question: 'Do the nurses speak English?', answer: 'Our ReTHUS-certified nurses speak Spanish on-site while our 24/7 WhatsApp desk communicates and translates live in English, Portuguese or French.' }
    ]
  },
  {
    slug: 'medellin',
    city: 'Medellín',
    isPilot: true,
    serviceCode: 'enfermeria',
    esAlternatePath: '/ciudades/medellin/',
    metaTitle: 'Mobile IV Drip & Home Nurse Medellín (Pilot) | MedicExpress',
    metaDescription:
      'Scheduled pilot in Medellín (El Poblado, Laureles): mobile IV drip, ear wax removal ($140k), post-op nurse, wound care & injections without membership. English WhatsApp.',
    badge: 'Medellín Pilot · El Poblado, Laureles & Envigado',
    h1: 'Mobile IV Drip & Post-Op Home Nursing in Medellín (Pilot)',
    intro:
      'Pre-confirmed pilot nursing coverage in El Poblado, Laureles and Envigado for travelers, expats and medical-tourism recovery. Coordinate 24/7 in English on WhatsApp (Spanish-speaking ReTHUS nurses on-site) with zero upfront deposits.',
    priceHighlight: 'Ear Wax $140k · IV Drip $165k–$270k · Post-Op Care',
    priceSubtext: 'Pilot expansion city — availability confirmed via WhatsApp before booking. Pay by Bold international card.',
    areas: ['El Poblado', 'Provenza', 'Laureles', 'Manila', 'Envigado', 'Sabaneta'],
    offerings: [
      { name: 'Mobile IV Hydration & Recovery Drip', copPrice: '$165k – $270k COP', usdApprox: '~$41 – $68 USD', detail: 'Delivered to your hotel or Airbnb (subject to pilot availability).', serviceCode: 'sueroterapia_formulada' },
      { name: 'Ear Wax Removal + Otoscopy', copPrice: '$140,000 COP', usdApprox: '~$35 USD', detail: 'One or both ears cleaned safely at home/hotel.', serviceCode: 'lavado_oidos' },
      { name: 'Post-Op Nurse, Wounds & Stitches', copPrice: 'Stitches $125k · Wounds $150k · Shifts', usdApprox: '~$31 – $88 USD', detail: 'Post-surgery recovery nursing, injections and catheter care.', serviceCode: 'enfermeria' }
    ],
    faqs: [
      { question: 'How does the Medellín pilot work?', answer: 'Message us in English on WhatsApp with your neighborhood and service — we verify ReTHUS nurse availability before booking, with zero prepayment.' }
    ]
  },
  {
    slug: 'cartagena',
    city: 'Cartagena',
    isPilot: true,
    serviceCode: 'suero_hidratacion',
    esAlternatePath: '/ciudades/cartagena/',
    metaTitle: 'Hotel IV Drip & Nursing Care Cartagena (Pilot) | MedicExpress',
    metaDescription:
      'Scheduled pilot in Cartagena (Walled City, Bocagrande): mobile IV hydration drip, ear wax removal ($140k), injections & wound care. English WhatsApp concierge & Bold cards.',
    badge: 'Cartagena Pilot · Walled City & Bocagrande',
    h1: 'Mobile IV Drip & Hotel Nursing in Cartagena (Pilot)',
    intro:
      'Scheduled pilot coverage for hotels and Airbnbs in Cartagena’s Walled City, Bocagrande and Getsemaní. Book IV rehydration, ear cleaning, injections or wound dressing in English or Portuguese via WhatsApp and pay by Bold card after completion.',
    priceHighlight: 'IV Drip $165k–$270k · Ear Cleaning $140k COP',
    priceSubtext: 'Pilot city — availability confirmed via WhatsApp prior to booking. Visa/Mastercard/Amex accepted via Bold.',
    areas: ['Walled City', 'Bocagrande', 'Getsemaní', 'Castillogrande', 'El Laguito', 'Manga'],
    offerings: [
      { name: 'Hotel IV Hydration & Recovery Drip', copPrice: '$165k – $270k COP', usdApprox: '~$41 – $68 USD', detail: 'Rehydration and recovery infusion in your hotel/Airbnb.', serviceCode: 'suero_hidratacion' },
      { name: 'Ear Wax Removal (Flight / Beach)', copPrice: '$140,000 COP', usdApprox: '~$35 USD', detail: 'One or both ears cleared with sterile otoscopy.', serviceCode: 'lavado_oidos' },
      { name: 'Injections, Wound Care & Catheter', copPrice: '$110k – $230k COP', usdApprox: '~$28 – $58 USD', detail: 'Certified nursing procedures with sterile supplies.', serviceCode: 'inyectologia' }
    ],
    faqs: [
      { question: 'Can I book from my hotel in Cartagena without Colombian currency?', answer: 'Yes — message us on WhatsApp to confirm pilot slot availability and pay after completion with an international Visa, Mastercard or Amex via Bold.' }
    ]
  },
  {
    slug: 'cali',
    city: 'Cali',
    isPilot: true,
    serviceCode: 'enfermeria',
    esAlternatePath: '/ciudades/cali/',
    metaTitle: 'Post-Op Nurse & Wound Care in Cali (Pilot) | MedicExpress',
    metaDescription:
      'Scheduled pilot in Cali (Ciudad Jardín, Granada, Pance): post-op nursing shifts, wound dressing ($150k), stitch removal ($125k) & IV drip. English WhatsApp concierge.',
    badge: 'Cali Pilot · Post-Surgery Recovery & Home Care',
    h1: 'Post-Op Nurse & Home Nursing in Cali (Pilot)',
    intro:
      'Scheduled pilot home nursing in Cali for post-surgery recovery, wound care, stitch removal, IV drips and injections without agency minimums. English WhatsApp concierge 24/7 + Spanish-speaking ReTHUS nurses on-site.',
    priceHighlight: 'Stitches $125k · Wounds $150k · Post-Op Shifts',
    priceSubtext: 'Pilot city — availability confirmed on WhatsApp before booking. International cards via Bold.',
    areas: ['Ciudad Jardín', 'Pance', 'Granada', 'El Peñón', 'Santa Teresita', 'Valle del Lili'],
    offerings: [
      { name: 'Post-Op Nursing Shifts (6h–24h)', copPrice: '$130k – $350k COP', usdApprox: '~$33 – $88 USD', detail: 'Certified post-surgery home care shifts (7+ day 24h plan $330k/d).', serviceCode: 'enfermeria' },
      { name: 'Wound Care & Stitch Removal', copPrice: 'Stitches $125k · Wounds $150k', usdApprox: '~$31 – $38 USD', detail: 'Aseptic surgical dressing and suture removal.', serviceCode: 'cura_heridas' },
      { name: 'IV Drip & Home Injections', copPrice: 'Inj $110k · IV $165k–$270k', usdApprox: '~$28 – $68 USD', detail: 'Sterile mobile administration at your recovery home.', serviceCode: 'suero_hidratacion' }
    ],
    faqs: [
      { question: 'How do I check post-op nurse availability in Cali?', answer: 'Send us your recovery dates and sector in Cali via WhatsApp in English; we verify ReTHUS nurse availability before confirming.' }
    ]
  }
];
