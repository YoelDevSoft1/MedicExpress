export type LocalZone = {
  slug: string;
  name: string;
  shortName: string;
  areaType: 'AdministrativeArea' | 'City';
  metaTitle: string;
  metaDescription: string;
  h1: string;
  badge: string;
  intro: string;
  neighborhoods: string[];
  transportNote: string;
  isSabana?: boolean;
  faqs: Array<{ question: string; answer: string }>;
};

export const MEDICEXPRESS_ZONES: LocalZone[] = [
  {
    slug: 'chapinero',
    name: 'Chapinero y Chicó',
    shortName: 'Chapinero',
    areaType: 'AdministrativeArea',
    metaTitle: 'Salud a Domicilio Sin Afiliación Chapinero | MedicExpress',
    metaDescription:
      'Atención particular a domicilio en Chapinero y Chicó sin afiliación mensual ni anticipos: enfermería ReTHUS, lavado de oídos $140k, sueros y turnos CPP.',
    h1: 'Atención a Domicilio Sin Afiliación en Chapinero y Chicó',
    badge: 'Corredor de Oro · Atención Particular Rápida',
    intro:
      'Solicita enfermería certificada, lavado de oídos, sueroterapia, inyectología o cambio de sonda Foley en Chapinero y Chicó sin contratos anuales ni afiliaciones mensuales. Coordinación directa con SMD Vital Bogotá y profesionales con Registro ReTHUS vigente.',
    neighborhoods: ['Chicó Norte', 'Chicó Reservado', 'Rosales', 'El Nogal', 'Chapinero Alto', 'Quinta Camacho', 'El Retiro', 'Pardo Rubio'],
    transportNote: 'Cobertura directa en Chapinero y Chicó con tarifas oficiales CPP, sin mínimos obligatorios de días ni pagos anticipados.',
    faqs: [
      {
        question: '¿Necesito estar afiliado o pagar mensualidad para pedir atención en Chapinero?',
        answer: 'No. MedicExpress opera bajo modalidad particular on-demand coordinada con SMD Vital Bogotá: solicitas solo el procedimiento o turno que necesitas y pagas al finalizar por Llave Bre-B (@YOC738) o enlace Bold.',
      },
      {
        question: '¿Qué servicios tienen mayor disponibilidad hoy en Chicó y Rosales?',
        answer: 'Lavado de oídos ($140.000), turnos de enfermería 6h–24h ($130.000 a $350.000; paquete 7+ días $330.000/día), inyectología ($110.000/$135.000), sueroterapia ($165.000/$220.000/$270.000), curaciones ($150.000) y sonda Foley ($150.000/$180.000/$230.000).',
      },
    ],
  },
  {
    slug: 'usaquen',
    name: 'Usaquén',
    shortName: 'Usaquén',
    areaType: 'AdministrativeArea',
    metaTitle: 'Salud a Domicilio Sin Afiliación Usaquén | MedicExpress',
    metaDescription:
      'Procedimientos y enfermería a domicilio en Usaquén sin afiliación mensual: lavado de oídos $140k, inyectología $110k, sueros $165k y acompañamiento citas.',
    h1: 'Atención a Domicilio Sin Afiliación en Usaquén, Bogotá',
    badge: 'Corredor de Oro · Norte de Bogotá',
    intro:
      'Accede a procedimientos domiciliarios y enfermería certificada con Registro ReTHUS en Santa Bárbara, Santa Ana, Country y toda la localidad de Usaquén sin pagar pólizas ni esperas telefónicas largas. Coordinación directa por WhatsApp (texto o nota de voz) con SMD Vital Bogotá.',
    neighborhoods: ['Santa Bárbara', 'Santa Ana Oriental', 'Country', 'Bella Suiza', 'La Calleja', 'Usaquén Tradicional', 'Santa Paula', 'Multicentro'],
    transportNote: 'Cobertura directa en Usaquén con precios oficiales CPP confirmados antes de agendar y cero pagos anticipados.',
    faqs: [
      {
        question: '¿Puedo solicitar inyectología o suero sin orden médica en Usaquén?',
        answer: 'Sí, cuando no existen signos de alarma ni alergias conocidas, mediante firma móvil de Acta de Consentimiento Informado validada antes de la atención.',
      },
      {
        question: '¿Puedo contratar solo un turno de enfermería o exigen mínimo 7 días?',
        answer: 'No exigimos mínimo de 7 días. Puedes agendar desde un acompañamiento o turno de 4h ($110.000), 6h ($130.000), 8h ($145.000), 12h ($175.000) o 24h ($350.000); si eliges 7+ días continuos en 24h aplica la tarifa oficial de $330.000/día.',
      },
    ],
  },
  {
    slug: 'cedritos',
    name: 'Cedritos',
    shortName: 'Cedritos',
    areaType: 'AdministrativeArea',
    metaTitle: 'Enfermería y Procedimientos a Domicilio Cedritos | MedicExpress',
    metaDescription:
      'Atención particular a domicilio en Cedritos sin afiliación: lavado de oídos $140k (99% 1ra visita), sonda Foley $150k–$230k, retiro puntos $125k y turnos.',
    h1: 'Enfermería y Procedimientos a Domicilio en Cedritos',
    badge: 'Corredor de Oro · Sector Cedritos',
    intro:
      'Resuelve procedimientos puntuales y cuidados domiciliarios en Cedritos, Contador y Caobos con personal de enfermería certificado y calificado con Registro ReTHUS. Sin afiliación mensual, sin anticipos y con pago al terminar por Bre-B o Bold.',
    neighborhoods: ['Cedritos', 'Cedro Golf', 'Caobos Salazar', 'Contador', 'Belmira', 'Lisboa', 'Las Margaritas', 'Capri'],
    transportNote: 'Atención en Cedritos y sectores vecinos bajo tarifario oficial CPP coordinado por SMD Vital Bogotá.',
    faqs: [
      {
        question: '¿El lavado de oídos en Cedritos cubre ambos oídos?',
        answer: 'Sí. La tarifa oficial de $140.000 COP cubre valoración otoscópica y lavado de uno o ambos oídos en la misma visita; en el 99% de los casos el cerumen se extrae al 100% en la primera visita.',
      },
      {
        question: '¿Cómo confirmo disponibilidad hoy en Cedritos?',
        answer: 'Envía un mensaje o nota de voz por WhatsApp indicando tu dirección en Cedritos y el servicio; el equipo de SMD Vital Bogotá valida profesional con ReTHUS y horario exacto.',
      },
    ],
  },
  {
    slug: 'suba',
    name: 'Suba',
    shortName: 'Suba',
    areaType: 'AdministrativeArea',
    metaTitle: 'Salud y Enfermería a Domicilio en Suba | MedicExpress',
    metaDescription:
      'Atención particular en Suba (Colina, Niza, Mazurén) sin afiliación: inyectología $110k, curaciones $150k, retiro puntos $125k y lavado de oídos $140k.',
    h1: 'Salud y Enfermería a Domicilio en Suba, Bogotá',
    badge: 'Corredor de Oro · Noroccidente de Bogotá',
    intro:
      'Solicita inyectología, curaciones postoperatorias, retiro de puntos, lavado de oídos y turnos de enfermería en Colina Campestre, Niza, Mazurén y Suba sin afiliación mensual ni pagos por adelantado, coordinados por SMD Vital Bogotá.',
    neighborhoods: ['Colina Campestre', 'Niza', 'Mazurén', 'Prado Veraniego', 'Gratamira', 'San José de Bavaria', 'Ciudad Jardín Norte', 'Pontevedra'],
    transportNote: 'Cobertura operativa en toda la localidad de Suba con tarifas oficiales CPP y pago únicamente al finalizar.',
    faqs: [
      {
        question: '¿Las curaciones y retiro de puntos en Suba incluyen insumos?',
        answer: 'Sí. Incluyen instrumental clínico esterilizado e insumos descartables (el kit quirúrgico desechable sellado tiene costo adicional si se solicita).',
      },
      {
        question: '¿Qué medios de pago reciben en Suba?',
        answer: 'Solo Llave Bre-B (@YOC738) sin recargo o enlace Bold (tarjeta crédito/débito y PSE) al finalizar la atención. Sin pagos anticipados.',
      },
    ],
  },
  {
    slug: 'teusaquillo',
    name: 'Teusaquillo',
    shortName: 'Teusaquillo',
    areaType: 'AdministrativeArea',
    metaTitle: 'Enfermería y Salud a Domicilio Teusaquillo | MedicExpress',
    metaDescription:
      'Atención particular a domicilio en Teusaquillo (Galerías, Federmán, Parkway) sin afiliación: acompañamiento citas $110k, curaciones $150k y sueros.',
    h1: 'Enfermería y Salud a Domicilio en Teusaquillo',
    badge: 'Corredor de Oro · Centro-Occidente',
    intro:
      'Coordinamos acompañamiento a citas médicas, curaciones, retiro de puntos, lavado de oídos y turnos de enfermería en Teusaquillo con profesionales registrados en ReTHUS, sin afiliaciones y con atención rápida por WhatsApp.',
    neighborhoods: ['Nicolás de Federmán', 'Galerías', 'Parkway', 'La Soledad', 'Pablo VI', 'Quinta Paredes', 'Salitre Oriental', 'Palermo'],
    transportNote: 'Cobertura directa en Teusaquillo y zonas clínicas centrales bajo tarifario oficial CPP sin anticipos.',
    faqs: [
      {
        question: '¿Acompañan a controles médicos en clínicas cercanas a Teusaquillo?',
        answer: 'Sí. El bloque de 4 horas de acompañamiento de enfermería a citas médicas cuesta $110.000 COP (hora adicional $20.000 COP) con auxiliar certificada con ReTHUS.',
      },
      {
        question: '¿Quién coordina y presta el servicio?',
        answer: 'Solicitas desde MedicExpress y la operación clínica es coordinada directamente por el equipo de SMD Vital Bogotá con profesionales registrados en ReTHUS.',
      },
    ],
  },
  {
    slug: 'chia',
    name: 'Chía y Sabana Norte',
    shortName: 'Chía',
    areaType: 'City',
    metaTitle: 'Enfermería y Procedimientos a Domicilio Chía | MedicExpress',
    metaDescription:
      'Atención domiciliaria programada en Chía y Sabana Norte sin afiliación: turnos enfermería ReTHUS 12h/24h, lavado de oídos $140k, sondas y teleconsulta $50k.',
    h1: 'Enfermería y Procedimientos a Domicilio en Chía',
    badge: 'Sabana Norte · Cobertura Programada',
    intro:
      'Coordina turnos de enfermería 6h, 12h o 24h (incluyendo paquete recurrente 7+ días en $330.000/día), lavado de oídos, cambio de sonda Foley o teleconsulta ($50.000) en Chía y Sabana Norte con profesionales verificados en ReTHUS.',
    neighborhoods: ['Centro Chía', 'Fontanar', 'Sindamanoy', 'Yerbabuena', 'Fagua', 'Variante Cajicá', 'Cota (norte)'],
    transportNote: 'Regla Sabana Norte: aplican las tarifas oficiales CPP más el valor de transporte/desplazamiento del profesional a cargo de la familia, confirmado siempre por WhatsApp antes de agendar (sin anticipos).',
    isSabana: true,
    faqs: [
      {
        question: '¿Cuánto cuesta un servicio a domicilio en Chía?',
        answer: 'El valor corresponde a la tarifa oficial CPP del procedimiento o turno más el costo de transporte del profesional asumido por la familia, confirmado de manera transparente por WhatsApp antes de agendar.',
      },
      {
        question: '¿Ofrecen teleconsulta desde Chía o Cajicá sin esperar desplazamiento?',
        answer: 'Sí. La teleconsulta de medicina general cuesta $50.000 COP (no emite incapacidades) y la teleconsulta con especialista $160.000 COP.',
      },
    ],
  },
];
