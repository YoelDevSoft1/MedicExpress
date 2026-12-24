export type PilotCity = {
  slug: string;
  name: string;
  shortName: string;
  esEnSlug: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  badge: string;
  intro: string;
  neighborhoods: string[];
  transportNote: string;
  faqs: Array<{ question: string; answer: string }>;
};

export const MEDICEXPRESS_PILOT_CITIES: PilotCity[] = [
  {
    slug: 'medellin',
    name: 'Medellín y Valle de Aburrá',
    shortName: 'Medellín',
    esEnSlug: 'medellin',
    metaTitle: 'Enfermería y Sueroterapia Sin Afiliación Medellín | MedicExpress',
    metaDescription:
      'Piloto de enfermería particular en Medellín (El Poblado, Laureles) sin afiliación mensual: lavado de oídos $140k, sueroterapia, curaciones, sondas e inyectología.',
    h1: 'Enfermería a Domicilio Sin Afiliación en Medellín (Piloto)',
    badge: 'Fase Piloto Antioquia · Validación Previa por WhatsApp',
    intro:
      'Activamos piloto programado de enfermería y procedimientos a domicilio en Medellín (El Poblado, Laureles y Envigado) sin afiliaciones ni mínimos de días, con atención WhatsApp en español, inglés u otros idiomas y pago con tarjeta Bold o Bre-B al finalizar.',
    neighborhoods: ['El Poblado', 'Provenza', 'Laureles', 'Estadio', 'Envigado', 'Manila', 'Belén', 'Sabaneta'],
    transportNote:
      'Fase piloto en Medellín: confirma por WhatsApp disponibilidad de enfermera certificada con ReTHUS en tu barrio antes de agendar. Sin pagos anticipados.',
    faqs: [
      {
        question: '¿Tienen disponibilidad inmediata de enfermería en Medellín?',
        answer:
          'Medellín está en fase piloto programada. Escribe por WhatsApp en español o inglés indicando tu sector (El Poblado, Laureles, Envigado) y el procedimiento; confirmamos disponibilidad de enfermera con ReTHUS y horario antes de reservar.',
      },
      {
        question: '¿Pueden atender extranjeros en hoteles y Airbnb de El Poblado?',
        answer:
          'Sí, sujeto a validación previa. Nuestro asistente WhatsApp coordina y traduce en inglés u otros idiomas, aceptamos tarjeta internacional vía Bold y el personal de enfermería con ReTHUS realiza la atención en sitio en español.',
      },
    ],
  },
  {
    slug: 'cartagena',
    name: 'Cartagena de Indias',
    shortName: 'Cartagena',
    esEnSlug: 'cartagena',
    metaTitle: 'Sueroterapia y Enfermería a Domicilio Cartagena | MedicExpress',
    metaDescription:
      'Piloto particular en Cartagena (Centro, Bocagrande, Manga) sin afiliación: sueroterapia IV, lavado de oídos $140k, inyectología y curaciones en hotel o casa.',
    h1: 'Sueroterapia y Enfermería en Hoteles y Casa en Cartagena (Piloto)',
    badge: 'Fase Piloto Caribe · Hoteles, Airbnb y Residencias',
    intro:
      'Coordinación piloto programada de sueroterapia/hidratación IV, lavado de oídos, inyectología, curaciones y cambio de sonda en Cartagena (Centro Histórico, Bocagrande, Getsemaní y Manga), sin afiliación mensual y con soporte WhatsApp multi-idioma.',
    neighborhoods: ['Centro Histórico', 'Bocagrande', 'Getsemaní', 'Castillogrande', 'El Laguito', 'Manga', 'Marbella', 'Zona Norte'],
    transportNote:
      'Fase piloto en Cartagena: validamos disponibilidad de enfermería ReTHUS en tu hotel o residencia por WhatsApp antes de confirmar. Pago al finalizar por Bold (tarjeta internacional) o Bre-B.',
    faqs: [
      {
        question: '¿Atienden turistas en hoteles y apartamentos de Bocagrande o el Centro?',
        answer:
          'Sí, previa confirmación de disponibilidad en nuestra red piloto de Cartagena. Puedes escribir en inglés, portugués o español por WhatsApp y pagar al finalizar con tarjeta internacional vía Bold.',
      },
      {
        question: '¿Qué procedimientos de enfermería ofrecen en el piloto de Cartagena?',
        answer:
          'Sueroterapia e hidratación IV ($165k/$220k/$270k), lavado de oídos ($140k), inyectología ($110k/$135k), curaciones ($150k), retiro de puntos ($125k) y cambio de sonda Foley ($150k–$230k), sujetos a disponibilidad previa.',
      },
    ],
  },
  {
    slug: 'cali',
    name: 'Cali',
    shortName: 'Cali',
    esEnSlug: 'cali',
    metaTitle: 'Enfermería Postoperatorio Sin Afiliación Cali | MedicExpress',
    metaDescription:
      'Piloto de enfermería particular en Cali (Ciudad Jardín, Granada, Pance): recuperación postoperatoria, curaciones, retiro de puntos, sueroterapia e inyectología.',
    h1: 'Enfermería Postoperatorio y a Domicilio en Cali (Piloto)',
    badge: 'Fase Piloto Valle · Postoperatorio y Hogar',
    intro:
      'Piloto programado de enfermería a domicilio en Cali para recuperación postoperatoria, curación de heridas, retiro de puntos, sueroterapia, cambio de sonda e inyectología sin contratos mensuales ni pagos anticipados.',
    neighborhoods: ['Ciudad Jardín', 'Pance', 'Granada', 'El Peñón', 'Santa Teresita', 'San Fernando', 'Tequendama', 'Valle del Lili'],
    transportNote:
      'Fase piloto en Cali: la disponibilidad presencial se confirma previamente por WhatsApp antes de agendar. Coordinación multi-idioma y pago al terminar por Bold o Bre-B.',
    faqs: [
      {
        question: '¿Cubren cuidados postoperatorios para pacientes que viajan a Cali?',
        answer:
          'Sí, bajo validación previa de disponibilidad en nuestra fase piloto. La coordinación por WhatsApp funciona en inglés o español y aceptamos tarjeta internacional Bold; el personal de enfermería con ReTHUS atiende en sitio en español.',
      },
      {
        question: '¿Exigen contratar un mínimo de 7 días de enfermería en Cali?',
        answer:
          'No exigimos mínimos obligatorios. Puedes consultar desde procedimientos puntuales o turnos sueltos hasta paquete 24h (7+ días) según disponibilidad piloto en Cali.',
      },
    ],
  },
];
