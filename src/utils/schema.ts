/**
 * Centralized JSON-LD Structured Data (@graph) for MedicExpress.
 * Covers MedicalBusiness / MedicalOrganization, MedicalProcedure, Service, Offer / AggregateOffer
 * with official COP pricing and Bogotá D.C. & Sabana coverage.
 */

export const BOGOTA_LOCALITIES_AREA_SERVED = [
  { '@type': 'City', name: 'Bogotá D.C.', sameAs: 'https://es.wikipedia.org/wiki/Bogot%C3%A1' },
  { '@type': 'AdministrativeArea', name: 'Usaquén, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Chapinero, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Suba, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Teusaquillo, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Fontibón, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Engativá, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Kennedy, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Barrios Unidos, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Puente Aranda, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Cedritos, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Salitre, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Modelia, Bogotá' },
  { '@type': 'AdministrativeArea', name: 'Colina Campestre, Bogotá' },
  { '@type': 'City', name: 'Chía' },
  { '@type': 'City', name: 'Cajicá' },
  { '@type': 'City', name: 'Cota' },
  { '@type': 'City', name: 'Mosquera' },
  { '@type': 'City', name: 'Funza' },
  { '@type': 'City', name: 'Soacha' },
];

export interface MedicExpressOfferItem {
  name: string;
  description: string;
  price?: number;
  lowPrice?: number;
  highPrice?: number;
  priceCurrency: 'COP';
}

export const MEDICEXPRESS_OFFERS_BY_SLUG: Record<string, MedicExpressOfferItem[]> = {
  'teleconsulta-medica-colombia': [
    {
      name: 'Teleconsulta de medicina general (Colombia)',
      description: 'Consulta médica virtual por videollamada con médico general. No emite incapacidades médicas.',
      price: 50000,
      priceCurrency: 'COP',
    },
    {
      name: 'Teleconsulta con especialista (Colombia)',
      description: 'Orientación clínica virtual por videollamada con especialista disponible.',
      price: 160000,
      priceCurrency: 'COP',
    },
  ],
  'medico-a-domicilio-colombia': [
    {
      name: 'Consulta médica domiciliaria en Bogotá',
      description: 'Valoración médica presencial en casa en Bogotá coordinada con SMD Vital.',
      price: 140000,
      priceCurrency: 'COP',
    },
    {
      name: 'Valoración médica prioritaria a domicilio en Bogotá',
      description: 'Atención médica domiciliaria prioritaria en Bogotá.',
      price: 170000,
      priceCurrency: 'COP',
    },
  ],
  'enfermeria-a-domicilio-colombia': [
    {
      name: 'Inyectología a domicilio en Bogotá (sin ampolla)',
      description: 'Aplicación intramuscular, subcutánea o endovenosa en Bogotá.',
      price: 110000,
      priceCurrency: 'COP',
    },
    {
      name: 'Turno de enfermería a domicilio 6 horas en Bogotá',
      description: 'Cuidado integral de enfermería por turno de 6 horas en Bogotá.',
      price: 130000,
      priceCurrency: 'COP',
    },
    {
      name: 'Turno de enfermería a domicilio 8 horas diurno en Bogotá',
      description: 'Cuidado integral de enfermería por turno diurno de 8 horas en Bogotá.',
      price: 145000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/servicio-medico-a-domicilio': [
    {
      name: 'Consulta médica convencional a domicilio en Bogotá',
      description: 'Valoración médica convencional en casa en Bogotá con examen físico completo y formulación.',
      price: 140000,
      priceCurrency: 'COP',
    },
    {
      name: 'Valoración médica prioritaria a domicilio en Bogotá',
      description: 'Valoración médica prioritaria el mismo día en Bogotá con examen físico completo.',
      price: 170000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/valoracion-medica-a-domicilio': [
    {
      name: 'Consulta médica convencional a domicilio en Bogotá',
      description: 'Valoración médica convencional en casa en Bogotá con examen físico completo.',
      price: 140000,
      priceCurrency: 'COP',
    },
    {
      name: 'Valoración médica prioritaria a domicilio en Bogotá',
      description: 'Valoración médica prioritaria el mismo día en Bogotá con examen físico completo.',
      price: 170000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/teleconsulta-medica': [
    {
      name: 'Teleconsulta de medicina general',
      description: 'Consulta médica virtual por videollamada con médico general (no emite incapacidades médicas).',
      price: 50000,
      priceCurrency: 'COP',
    },
    {
      name: 'Teleconsulta con especialista',
      description: 'Consulta virtual con especialista disponible.',
      price: 160000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/terapias-respiratorias': [
    {
      name: 'Terapia respiratoria a domicilio en Bogotá',
      description: 'Sesión todo incluido de terapia respiratoria y nebulizaciones a domicilio en Bogotá.',
      price: 140000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/suero-multivitaminico': [
    {
      name: 'Suero de Hidratación & Recuperación (todo incluido)',
      description: 'Hidratación intravenosa a domicilio todo incluido en Bogotá.',
      price: 165000,
      priceCurrency: 'COP',
    },
    {
      name: 'Sueroterapia Formulada — Defensas & Energía (todo incluido)',
      description: 'Sueroterapia formulada a domicilio todo incluido en Bogotá.',
      price: 220000,
      priceCurrency: 'COP',
    },
    {
      name: 'Sueroterapia Avanzada — Premium Revitalización / Alivio (todo incluido)',
      description: 'Paquete avanzado todo incluido de sueroterapia a domicilio en Bogotá.',
      price: 270000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/cura-de-heridas-simples-y-complejas': [
    {
      name: 'Curación básica / cura de heridas a domicilio',
      description: 'Curación en Bogotá desde $150.000 COP previa valoración con foto. Incluye instrumental clínico esterilizado e insumos descartables.',
      lowPrice: 150000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/sutura-y-retiro-de-puntos': [
    {
      name: 'Retiro de puntos a domicilio',
      description: 'Retiro aséptico de puntos quirúrgicos en Bogotá. Incluye instrumental clínico esterilizado e insumos descartables.',
      price: 125000,
      priceCurrency: 'COP',
    },
    {
      name: 'Sutura de heridas a domicilio',
      description: 'Sutura menor con anestesia local a domicilio en Bogotá (previa valoración médica con foto).',
      lowPrice: 150000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/retiro-y-colocacion-de-sonda-vesical': [
    {
      name: 'Cambio de sonda vesical Foley (kit propio del paciente)',
      description: 'Cambio estéril de sonda Foley en casa cuando el paciente cuenta con su kit.',
      price: 150000,
      priceCurrency: 'COP',
    },
    {
      name: 'Cambio de sonda vesical Foley (con kit látex)',
      description: 'Cambio estéril de sonda Foley a domicilio en Bogotá con kit látex incluido.',
      price: 180000,
      priceCurrency: 'COP',
    },
    {
      name: 'Cambio de sonda vesical Foley (100% silicona)',
      description: 'Cambio estéril de sonda Foley a domicilio en Bogotá con sonda 100% silicona.',
      price: 230000,
      priceCurrency: 'COP',
    },
    {
      name: 'Retiro de sonda vesical a domicilio',
      description: 'Retiro seguro de sonda vesical en casa con vigilancia post-procedimiento.',
      price: 130000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-medicos/lavado-de-oido': [
    {
      name: 'Lavado de oídos a domicilio (uno o ambos oídos + otoscopia)',
      description: 'Tarifa única en Bogotá: cubre uno o ambos oídos + otoscopia. En el 99% de los casos el cerumen queda 100% extraído en la primera visita.',
      price: 140000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-de-enfermeria/enfermeria-a-nivel-domiciliario-y-hospitalario': [
    {
      name: 'Turno de enfermería 4 horas',
      description: 'Cuidado de enfermería domiciliaria por 4 horas en Bogotá.',
      price: 110000,
      priceCurrency: 'COP',
    },
    {
      name: 'Turno de enfermería 6 horas',
      description: 'Cuidado de enfermería domiciliaria por 6 horas en Bogotá.',
      price: 130000,
      priceCurrency: 'COP',
    },
    {
      name: 'Turno de enfermería 8 horas diurno',
      description: 'Cuidado de enfermería diurno por 8 horas en Bogotá.',
      price: 145000,
      priceCurrency: 'COP',
    },
    {
      name: 'Turno de enfermería 8 horas nocturno',
      description: 'Cuidado y vigilancia nocturna por 8 horas en Bogotá.',
      price: 165000,
      priceCurrency: 'COP',
    },
    {
      name: 'Turno de enfermería 12 horas diurno',
      description: 'Cuidado de enfermería diurno por 12 horas en Bogotá.',
      price: 175000,
      priceCurrency: 'COP',
    },
    {
      name: 'Turno de enfermería 12 horas nocturno',
      description: 'Cuidado y vigilancia nocturna por 12 horas en Bogotá.',
      price: 200000,
      priceCurrency: 'COP',
    },
    {
      name: 'Turno de enfermería 24 horas (2 relevos de 12h)',
      description: 'Cobertura continua de 24 horas en Bogotá con dos relevos de 12 horas.',
      price: 350000,
      priceCurrency: 'COP',
    },
    {
      name: 'Paquete recurrente 24 horas (7+ días, por día)',
      description: 'Plan recurrente oficial de 7+ días continuos en Bogotá con dos relevos de 12 horas.',
      price: 330000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-de-enfermeria/inyectologia-a-domicilio': [
    {
      name: 'Inyectología a domicilio (sin ampolla)',
      description: 'Aplicación IM/SC/IV todo incluido en Bogotá. Posible sin orden médica con firma móvil de Acta de Consentimiento Informado.',
      price: 110000,
      priceCurrency: 'COP',
    },
    {
      name: 'Inyectología a domicilio (con ampolla básica)',
      description: 'Aplicación a domicilio con ampolla básica incluida previa validación clínica.',
      price: 135000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-de-enfermeria/toma-de-signos-vitales': [
    {
      name: 'Toma de signos vitales a domicilio',
      description: 'Monitoreo de presión arterial, frecuencia cardíaca, temperatura y oximetría en Bogotá.',
      price: 115000,
      priceCurrency: 'COP',
    },
  ],
  'servicios-de-enfermeria/acompanamiento-a-citas-medicas': [
    {
      name: 'Acompañamiento a citas médicas y procedimientos (bloque 4 horas)',
      description: 'Acompañamiento por profesional de enfermería en Bogotá por bloque de hasta 4 horas.',
      price: 110000,
      priceCurrency: 'COP',
    },
  ],
};

export function buildMedicExpressOffersSchema(slug: string, pageUrl: string) {
  const items = MEDICEXPRESS_OFFERS_BY_SLUG[slug];
  if (!items || items.length === 0) return undefined;

  const offerNodes = items.map((offer) => {
    if (offer.lowPrice && offer.highPrice && !offer.price) {
      return {
        '@type': 'AggregateOffer',
        name: offer.name,
        description: offer.description,
        lowPrice: offer.lowPrice,
        highPrice: offer.highPrice,
        priceCurrency: offer.priceCurrency,
        url: pageUrl,
      };
    }
    return {
      '@type': 'Offer',
      name: offer.name,
      description: offer.description,
      price: offer.price ?? offer.lowPrice,
      priceCurrency: offer.priceCurrency,
      availability: 'https://schema.org/InStock',
      url: pageUrl,
    };
  });

  if (offerNodes.length === 1) {
    return offerNodes[0];
  }

  const prices = items.flatMap((o) => [o.price, o.lowPrice, o.highPrice]).filter((v): v is number => typeof v === 'number');
  return {
    '@type': 'AggregateOffer',
    lowPrice: Math.min(...prices),
    highPrice: Math.max(...prices),
    priceCurrency: 'COP',
    offerCount: offerNodes.length,
    offers: offerNodes,
  };
}

export function buildMedicExpressCatalogOffers(siteUrl: string) {
  const clean = siteUrl.replace(/\/$/, '');
  return [
    { name: 'Lavado de oídos a domicilio', price: 140000, path: '/servicios-medicos/lavado-de-oido/' },
    { name: 'Inyectología a domicilio (sin ampolla)', price: 110000, path: '/servicios-de-enfermeria/inyectologia-a-domicilio/' },
    { name: 'Inyectología a domicilio (con ampolla básica)', price: 135000, path: '/servicios-de-enfermeria/inyectologia-a-domicilio/' },
    { name: 'Suero de Hidratación & Recuperación', price: 165000, path: '/servicios-medicos/suero-multivitaminico/' },
    { name: 'Sueroterapia Formulada (Defensas & Energía)', price: 220000, path: '/servicios-medicos/suero-multivitaminico/' },
    { name: 'Sueroterapia Avanzada (Premium)', price: 270000, path: '/servicios-medicos/suero-multivitaminico/' },
    { name: 'Curación de heridas a domicilio', price: 150000, path: '/servicios-medicos/cura-de-heridas-simples-y-complejas/' },
    { name: 'Sutura de heridas a domicilio', price: 150000, path: '/servicios-medicos/sutura-y-retiro-de-puntos/' },
    { name: 'Retiro de puntos a domicilio', price: 125000, path: '/servicios-medicos/sutura-y-retiro-de-puntos/' },
    { name: 'Cambio de sonda vesical Foley (kit látex)', price: 180000, path: '/servicios-medicos/retiro-y-colocacion-de-sonda-vesical/' },
    { name: 'Cambio de sonda vesical Foley (kit propio)', price: 150000, path: '/servicios-medicos/retiro-y-colocacion-de-sonda-vesical/' },
    { name: 'Cambio de sonda vesical Foley (100% silicona)', price: 230000, path: '/servicios-medicos/retiro-y-colocacion-de-sonda-vesical/' },
    { name: 'Retiro de sonda vesical a domicilio', price: 130000, path: '/servicios-medicos/retiro-y-colocacion-de-sonda-vesical/' },
    { name: 'Acompañamiento a citas médicas (4h)', price: 110000, path: '/servicios-de-enfermeria/acompanamiento-a-citas-medicas/' },
    { name: 'Turno de enfermería 6 horas', price: 130000, path: '/servicios-de-enfermeria/enfermeria-a-nivel-domiciliario-y-hospitalario/' },
    { name: 'Turno de enfermería 8 horas diurno', price: 145000, path: '/servicios-de-enfermeria/enfermeria-a-nivel-domiciliario-y-hospitalario/' },
    { name: 'Turno de enfermería 12 horas diurno', price: 175000, path: '/servicios-de-enfermeria/enfermeria-a-nivel-domiciliario-y-hospitalario/' },
    { name: 'Turno de enfermería 12 horas nocturno', price: 200000, path: '/servicios-de-enfermeria/enfermeria-a-nivel-domiciliario-y-hospitalario/' },
    { name: 'Turno de enfermería 24 horas', price: 350000, path: '/servicios-de-enfermeria/enfermeria-a-nivel-domiciliario-y-hospitalario/' },
    { name: 'Paquete recurrente enfermería 24h (7+ días, por día)', price: 330000, path: '/servicios-de-enfermeria/enfermeria-a-nivel-domiciliario-y-hospitalario/' },
    { name: 'Consulta médica domiciliaria', price: 140000, path: '/servicios-medicos/valoracion-medica-a-domicilio/' },
    { name: 'Valoración médica prioritaria', price: 170000, path: '/servicios-medicos/valoracion-medica-a-domicilio/' },
    { name: 'Teleconsulta de medicina general', price: 50000, path: '/servicios-medicos/teleconsulta-medica/' },
    { name: 'Terapia respiratoria a domicilio', price: 140000, path: '/servicios-medicos/terapias-respiratorias/' },
    { name: 'Toma de signos vitales a domicilio', price: 115000, path: '/servicios-de-enfermeria/toma-de-signos-vitales/' },
  ].map((item) => ({
    '@type': 'Offer',
    name: item.name,
    price: item.price,
    priceCurrency: 'COP',
    availability: 'https://schema.org/InStock',
    url: `${clean}${item.path}`,
  }));
}
