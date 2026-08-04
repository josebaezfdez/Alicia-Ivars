import { Language, InsuranceItem, FaqItem, VehicleType } from "./types";

export interface TranslationSet {
  nav: {
    home: string;
    particulares: string;
    empresas: string;
    alquiler: string;
    sobreMi: string;
    contacto: string;
  };
  hero: {
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    bannerAlt: string;
  };
  trust: {
    title: string;
    text1: string;
    text2: string;
    text3: string;
    badge1: string;
    badge1Sub: string;
    badge2: string;
    badge2Sub: string;
    badge3: string;
    badge3Sub: string;
    points: string[];
  };
  particulares: {
    title: string;
    subtitle: string;
    desc: string;
    ctaSection: string;
    ctaSectionSub: string;
    ctaSectionBtn: string;
    momentsTitle: string;
    momentsSubtitle: string;
    moments: {
      title: string;
      desc: string;
      insurance: string[];
      why: string;
    }[];
    items: InsuranceItem[];
    faqs: FaqItem[];
  };
  empresas: {
    title: string;
    subtitle: string;
    desc: string;
    introTitle: string;
    introText: string;
    ctaSection: string;
    ctaSectionSub: string;
    ctaSectionBtn: string;
    categories: {
      title: string;
      desc: string;
      cta: string;
    }[];
    items: InsuranceItem[];
    faqs: FaqItem[];
  };
  alquiler: {
    title: string;
    subtitle: string;
    desc: string;
    features: string[];
    formTitle: string;
    formBtn: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      vehicleType: string;
      pickupDate: string;
      returnDate: string;
      placeholderVehicle: string;
    };
    vehicles: VehicleType[];
  };
  sobreMi: {
    title: string;
    metaTitle: string;
    subtitle: string;
    intro: string;
    paragraph1: string;
    paragraph2: string;
    paragraph3: string;
    whyChooseTitle: string;
    reasons: {
      title: string;
      text: string;
    }[];
    officeTitle: string;
    schedule: string;
  };
  contacto: {
    title: string;
    subtitle: string;
    formTitle: string;
    sendBtn: string;
    sending: string;
    successMsg: string;
    fields: {
      name: string;
      activity: string;
      phone: string;
      email: string;
      insuranceType: string;
      message: string;
      preference: string;
      prefEmail: string;
      prefPhone: string;
      prefWhatsapp: string;
      privacyCheckbox: string;
    };
    officeDetails: {
      address: string;
      phone: string;
      email: string;
      schedule: string;
    };
  };
  privacy: {
    title: string;
    trigger: string;
    intro: string;
    responsible: {
      title: string;
      name: string;
      dni: string;
      email: string;
      address: string;
    };
    section1Title: string;
    section1Text: string;
    section2Title: string;
    section2Text: string;
    section2Rights: string[];
    section2RightsFooter: string;
    section3Title: string;
    section3Text: string;
    section4Title: string;
    section4Text: string;
    section5Title: string;
    section5Text: string;
  };
  whatsapp: {
    tooltip: string;
    message: string;
  };
}

export const translations: Record<Language, TranslationSet> = {
  es: {
    nav: {
      home: "Inicio",
      particulares: "Particulares",
      empresas: "Empresas",
      alquiler: "Alquiler de Coches",
      sobreMi: "Sobre Mí",
      contacto: "Contacto",
    },
    hero: {
      title: "Asesoramiento de seguros honesto e independiente",
      subtitle: "Protección a tu medida en Els Poblets y La Marina Alta",
      description: "Analizamos tus necesidades reales sin ataduras. Seguros para viviendas, vehículos, comercios, pymes y autónomos con la cercanía que mereces y el respaldo de las mejores aseguradoras.",
      ctaPrimary: "Revisar mis seguros",
      ctaSecondary: "Solicitar asesoramiento",
      bannerAlt: "Alicia Ivars Correduría de Seguros en Els Poblets",
    },
    trust: {
      title: "La tranquilidad que compartimos",
      text1: "Contratar seguros a través de una correduría permite contar con una visión más amplia e independiente. En lugar de partir de una única solución, analizamos la actividad de tu negocio o tu situación personal para valorar qué seguros pueden tener sentido.",
      text2: "Alicia Ivars te acompaña en la comparación de soluciones, en la revisión de pólizas actuales y en la adaptación de los seguros a tu realidad. No se trata solo de contratar, sino de entender qué se está protegiendo, qué riesgos pueden quedar fuera y qué conviene revisar con el paso del tiempo.",
      text3: "Además, en caso de siniestro, contar con una correduría aporta acompañamiento profesional en la gestión, comunicación con la aseguradora, revisión de documentación y seguimiento del expediente. La protección no termina el día que se firma la póliza.",
      badge1: "+ de 8 años",
      badge1Sub: "Asesorando y defendiendo los intereses de mis clientes",
      badge2: "100% Libre",
      badge2Sub: "Sin ataduras a marcas",
      badge3: "+15 Años",
      badge3Sub: "Respaldo de Albroksa",
      points: [
        "Análisis independiente de las necesidades reales.",
        "Comparación entre diferentes soluciones aseguradoras.",
        "Acompañamiento profesional personalizado en caso de siniestro.",
        "Adaptación constante a la actividad de tu empresa y vida.",
        "Revisión periódica de pólizas, capitales y riesgos.",
        "Asesoramiento cercano, transparente y orientado a decisiones prácticas.",
      ],
    },
    particulares: {
      title: "Seguros para Particulares",
      subtitle: "Protege lo que más importa con total claridad",
      desc: "Cada persona, cada familia y cada etapa de la vida tienen necesidades distintas. No necesita lo mismo quien acaba de comprar una vivienda, quien vive de alquiler, quien tiene hijos, quien conduce todos los días o quien planifica su ahorro futuro. Te ayudamos a revisar tu situación personal para que tomes decisiones informadas.",
      ctaSection: "¿Quieres saber si tus seguros actuales están bien ajustados?",
      ctaSectionSub: "En Alicia Ivars revisamos tus pólizas, detectamos posibles duplicidades y te ayudamos a valorar soluciones adaptadas a tu situación personal.",
      ctaSectionBtn: "Solicitar revisión personalizada",
      momentsTitle: "Soluciones según tu momento de vida",
      momentsSubtitle: "Nos adaptamos a tu realidad actual para ofrecerte lo que de verdad necesitas",
      moments: [
        {
          title: "Acabo de comprar una vivienda",
          desc: "Suele implicar nuevas responsabilidades: proteger el inmueble, revisar la hipoteca, asegurar tus pertenencias y valorar la estabilidad económica de la familia.",
          insurance: ["Seguro de hogar", "Seguro de vida", "Responsabilidad civil familiar", "Defensa jurídica"],
          why: "El seguro de hogar protege la edificación. El seguro de vida puede tener sentido si existe una hipoteca o personas que dependen económicamente de ti.",
        },
        {
          title: "Vivo de alquiler",
          desc: "Aunque el propietario tenga asegurado el inmueble, necesitas proteger tus pertenencias (contenido) y tu responsabilidad frente al propietario por imprevistos.",
          insurance: ["Seguro de hogar para inquilinos", "Responsabilidad civil familiar", "Protección jurídica"],
          why: "El seguro del propietario no protege tus bienes. Además, eres responsable de determinados daños involuntarios causados a la vivienda.",
        },
        {
          title: "Tengo hijos o familia a cargo",
          desc: "Cuando hay personas que dependen de ti, los seguros deben analizarse desde una perspectiva familiar, buscando proteger su estabilidad económica.",
          insurance: ["Seguro de vida", "Seguro de salud familiar", "Seguro dental", "Ahorro futuro"],
          why: "Ayudan a garantizar el bienestar del núcleo familiar, facilitar el acceso a consultas médicas rápidas y cubrir accidentes domésticos.",
        },
        {
          title: "Quiero proteger mi salud",
          desc: "La salud es lo primero. Un seguro médico privado aporta agilidad, reduciendo tiempos de espera y garantizando el acceso a los mejores especialistas.",
          insurance: ["Seguro de salud", "Seguro dental", "Accidentes personales", "Dependencia"],
          why: "Facilita el acceso directo a consultas, pruebas diagnósticas rápidas, hospitalización y revisiones bucodentales preventivas.",
        },
        {
          title: "Quiero planificar mi futuro",
          desc: "La planificación financiera no depende solo del ahorro bancario tradicional. Existen soluciones aseguradoras de previsión a medio y largo plazo.",
          insurance: ["Seguro de ahorro", "Seguro de jubilación", "Planes de previsión asegurados", "Dependencia"],
          why: "Te ayudan a ordenar el ahorro, complementar ingresos futuros, planificar tu jubilación o prever necesidades en etapas posteriores de la vida.",
        },
        {
          title: "Tengo una mascota",
          desc: "Tener un animal de compañía implica cuidado, responsabilidad legal y posibles gastos médicos. Protégete y cuídalo como se merece.",
          insurance: ["Seguro de responsabilidad civil para mascotas", "Seguro veterinario", "Seguro para perros/gatos"],
          why: "Ayudan a responder ante daños accidentales causados a terceros y permiten acceder a coberturas veterinarias importantes.",
        },
      ],
      items: [
        {
          id: "p_coche",
          title: "Seguro de Coche",
          shortDesc: "Protege tu vehículo y tu responsabilidad como conductor frente a accidentes e incidencias habituales en carretera.",
          fullDesc: "Conduce con una protección adaptada a tu coche, tu uso real y tu presupuesto. Cubre desde responsabilidad civil obligatoria hasta todo riesgo con franquicia, asistencia en viaje desde el kilómetro cero y defensa jurídica.",
          image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
          cta: "Calcular mi seguro",
          risks: ["Accidentes de circulación", "Robo e incendio", "Rotura de lunas", "Daños propios"],
          products: ["Terceros básico", "Terceros ampliado (lunas, robo, incendio)", "Todo Riesgo sin/con franquicia"],
        },
        {
          id: "p_hogar",
          title: "Seguro de Hogar",
          shortDesc: "Protege tu vivienda, tus bienes personales y la responsabilidad familiar frente a imprevistos frecuentes.",
          fullDesc: "Tu vivienda es un activo muy importante. Revisar bien tu seguro de hogar te ayuda a estar más tranquilo ante imprevistos cotidianos, como goteras, cortocircuitos, robos o reclamaciones por daños causados a vecinos.",
          image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
          cta: "Revisar mi hogar",
          risks: ["Daños por agua e inundaciones", "Incendio y fenómenos atmosféricos", "Robo y hurto en la vivienda", "Responsabilidad civil familiar"],
          products: ["Hogar estándar", "Hogar Premium / Todo Riesgo", "Segunda residencia", "Vivienda desocupada"],
        },
        {
          id: "p_vida",
          title: "Seguro de Vida",
          shortDesc: "Permite dejar una protección económica a tu familia en caso de fallecimiento o invalidez.",
          fullDesc: "Protege el futuro económico de quienes dependen de ti. Un capital asegurado que les permitirá afrontar gastos corrientes, pagar estudios o mantener su nivel de vida ante una pérdida personal irreparable.",
          image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80",
          cta: "Proteger mi familia",
          risks: ["Fallecimiento por cualquier causa", "Invalidez absoluta y permanente", "Enfermedades graves", "Amortización de préstamos"],
          products: ["Vida riesgo individual", "Vida vinculado a hipoteca", "Vida familiar", "Vida con doble/triple capital por accidente"],
        },
        {
          id: "p_salud",
          title: "Seguro de Salud",
          shortDesc: "Facilita el acceso directo a asistencia médica privada, consultas ágiles y los mejores especialistas.",
          fullDesc: "Cuida tu salud con una solución médica adaptada a tus necesidades reales. Olvídate de largas listas de espera, accede directamente a pruebas diagnósticas avanzadas, hospitalización en habitación individual y revisiones preventivas.",
          image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
          cta: "Ver opciones",
          risks: ["Enfermedad y urgencias médicas", "Acceso lento a especialistas", "Tratamientos prolongados", "Hospitalización"],
          products: ["Cuadro médico sin copagos", "Cuadro médico con copagos bajos", "Seguro de reembolso de gastos", "Seguro de salud para autónomos"],
        },
        {
          id: "p_mascotas",
          title: "Seguro de Mascotas",
          shortDesc: "Protege la responsabilidad asociada a tu animal de compañía y revisa opciones de asistencia veterinaria.",
          fullDesc: "Tu mascota forma parte de tu familia. Te ayudamos a cumplir con las normativas de responsabilidad civil vigentes y, opcionalmente, te ofrecemos cobertura veterinaria ante accidentes y enfermedades para que reciba la mejor atención médica.",
          image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
          cta: "Proteger mi mascota",
          risks: ["Daños involuntarios causados a terceros", "Costes de tratamientos veterinarios", "Accidentes y cirugías", "Extravío o robo"],
          products: ["Responsabilidad Civil básica", "Seguro de salud y veterinario completo", "Seguro para perros potencialmente peligrosos"],
        },
        {
          id: "p_viaje",
          title: "Seguro de Viaje",
          shortDesc: "Acompaña al viajero ante imprevistos médicos, cancelaciones, equipaje, retrasos o repatriación.",
          fullDesc: "Viaja por España o al extranjero con total respaldo profesional. Prepara tus desplazamientos con una protección ajustada al destino y duración para que un contratiempo de salud o pérdida de equipaje no arruine tus vacaciones.",
          image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
          cta: "Preparar mi viaje",
          risks: ["Gastos médicos en el extranjero", "Pérdida, robo o retraso de equipaje", "Gastos de anulación / cancelación", "Repatriación y traslado sanitario"],
          products: ["Viaje vacacional temporal", "Asistencia médica internacional", "Seguro anual de viajes múltiples", "Seguro para estudiantes en el extranjero"],
        },
      ],
      faqs: [
        {
          question: "¿Qué seguros debería tener un particular?",
          answer: "Depende enteramente de tu situación. Para propietarios, el de hogar y coche suelen ser fundamentales. Si tienes personas a cargo, el de vida es muy recomendable. Para agilidad médica, el de salud es idóneo. Nosotros analizamos tu caso para sugerirte solo lo que aporte valor real.",
        },
        {
          question: "¿Es obligatorio tener seguro de hogar si tengo hipoteca?",
          answer: "Por ley, es obligatorio contar con un seguro de daños básicos que cubra la edificación (continente) frente a incendios, ya que actúa como garantía. Sin embargo, no estás obligado a contratarlo con el banco de la hipoteca; puedes elegir libremente un corredor independiente para buscar mejores condiciones.",
        },
        {
          question: "¿Qué seguro necesita un inquilino de alquiler?",
          answer: "Aunque el propietario tenga seguro, este solo cubre la edificación (continente) y sus propios muebles. Como inquilino, te conviene un seguro de hogar específico para inquilinos que proteja tus pertenencias personales (contenido) y tu responsabilidad civil en caso de causar un daño accidental a la vivienda o a vecinos.",
        },
        {
          question: "¿Por qué contratar mis seguros con una correduría?",
          answer: "A diferencia de un agente de una sola compañía, un corredor es independiente y tiene libertad absoluta de mercado. Buscamos entre múltiples aseguradoras la opción ideal para ti, te asesoramos honestamente sobre las coberturas y, lo más importante, te defendemos activamente frente a la compañía en caso de siniestro.",
        },
      ],
    },
    empresas: {
      title: "Seguros para Empresas",
      subtitle: "Protección estratégica para tu negocio, pyme o autónomo",
      desc: "Cada empresa tiene una realidad distinta. No se expone a los mismos riesgos una tienda a pie de calle que una nave industrial, una explotación agrícola, un despacho profesional, un taller o un autónomo. Te ayudamos a identificar los riesgos reales y a diseñar una estrategia de protección útil y proporcionada.",
      introTitle: "Análisis, gestión y continuidad de negocio",
      introText: "Trabajamos desde un enfoque cercano y práctico: entender cómo funciona tu actividad, revisar qué pólizas existen en la actualidad, detectar posibles lagunas de cobertura y acompañarte antes, durante y después del proceso de contratación.",
      ctaSection: "Tus riesgos cambian cuando tu negocio crece",
      ctaSectionSub: "Si eres autónomo, tienes un negocio familiar o diriges una pyme, te ofrecemos una revisión profesional gratuita de tus coberturas actuales.",
      ctaSectionBtn: "Solicitar revisión de seguros",
      categories: [
        { title: "Comercios y Locales", desc: "Soluciones para tiendas, bares, peluquerías, clínicas y establecimientos abiertos al público.", cta: "Ver comercio" },
        { title: "Oficinas y Despachos", desc: "Protección de equipos informáticos, documentos y responsabilidad civil profesional.", cta: "Ver despacho" },
        { title: "Pymes e Industrias", desc: "Estrategias de protección patrimonial sobre naves, maquinaria, mercancía y paralización.", cta: "Ver industria" },
        { title: "Responsabilidad Civil", desc: "Protege el patrimonio de tu empresa ante reclamaciones de clientes, empleados o terceros.", cta: "Ver RC" },
      ],
      items: [
        {
          id: "e_comercio",
          title: "Seguro Multirriesgo Comercio",
          shortDesc: "Protege tu local, existencias, clientes y actividad diaria frente a incendios, robos o daños.",
          fullDesc: "Tu negocio de hostelería o comercio minorista es tu medio de vida. Un seguro multirriesgo integral protege tanto el local físico (continente) como las mercancías y el mobiliario (contenido), garantizando indemnizaciones en caso de robo, roturas o cierre temporal.",
          image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
          cta: "Ver seguros para comercios",
          risks: ["Incendio, daños por agua y eléctricos", "Robo de existencias y dinero de caja", "Rotura de cristales, rótulos y escaparates", "Pérdida de beneficios por cierre forzado"],
          products: ["Multirriesgo comercio minorista", "Multirriesgo hostelería y restauración", "Multirriesgo peluquerías, estéticas y academias"],
        },
        {
          id: "e_rc",
          title: "Responsabilidad Civil General",
          shortDesc: "Protege el patrimonio de tu empresa frente a reclamaciones de terceros por daños personales o materiales.",
          fullDesc: "Cualquier imprevisto o accidente en tus instalaciones o en los trabajos que realizas para tus clientes puede traducirse en una costosa reclamación. Este seguro asume los costes de defensa judicial, fianzas e indemnizaciones.",
          image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
          cta: "Consultar opciones",
          risks: ["Daños accidentales a clientes en el local", "Errores u omisiones en trabajos realizados", "Accidentes laborales de empleados (RC Patronal)", "Daños causados por tus productos (RC Productos)"],
          products: ["Responsabilidad Civil de Explotación", "Responsabilidad Civil Patronal", "Responsabilidad Civil Post-Trabajos / Trabajos acabados"],
        },
        {
          id: "e_rc_prof",
          title: "Responsabilidad Civil Profesional",
          shortDesc: "Para profesionales y empresas de servicios que pueden recibir reclamaciones por errores u omisiones.",
          fullDesc: "Cuando tu negocio vende conocimiento, proyectos, asesoramiento o servicios técnicos especializados, un error de diseño, un mal asesoramiento o una omisión documental puede causar un perjuicio económico importante a tu cliente.",
          image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
          cta: "Revisar mi actividad",
          risks: ["Errores de asesoramiento fiscal, contable o laboral", "Defectos en proyectos de arquitectura o ingeniería", "Negligencias médicas o sanitarias", "Incumplimiento de contratos por servicios profesionales"],
          products: ["RC Profesional para asesores y abogados", "RC Profesional para ingenieros y arquitectos", "RC Profesional para agencias y consultores"],
        },
        {
          id: "e_ciber",
          title: "Seguro de Ciberriesgo",
          shortDesc: "Ayuda a responder ante ataques informáticos, robo de datos, ransomware o paralización de sistemas.",
          fullDesc: "Hoy en día casi cualquier negocio depende de la tecnología. Un ataque de secuestro de datos (ransomware), un robo de datos de clientes o una suplantación de identidad en transferencias (fraude del CEO) puede paralizar tu pyme y acarrear multas y pérdidas graves.",
          image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
          cta: "Proteger mi empresa",
          risks: ["Infección por ransomware / cifrado de archivos", "Sanciones por brechas de protección de datos (RGPD)", "Pérdida de beneficios por caída de sistemas", "Gastos de expertos informáticos forenses y legal"],
          products: ["Ciberriesgo básico para comercios y autónomos", "Ciberriesgo completo para pymes digitalizadas", "Ciberriesgo industrial para fábricas conectadas"],
        },
        {
          id: "e_flotas",
          title: "Seguro de Flotas y Vehículos",
          shortDesc: "Asegura todos los vehículos de tu empresa bajo una gestión unificada y condiciones adaptadas.",
          fullDesc: "Organiza y protege la flota de turismos, furgonetas, camiones o vehículos industriales de tu empresa. Consigue precios agrupados más competitivos, coberturas específicas para el conductor profesional y protección de mercancías transportadas.",
          image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
          cta: "Consultar flota",
          risks: ["Accidentes de reparto y transporte", "Robo de vehículos o herramientas a bordo", "Asistencia técnica en carretera urgente", "Daños materiales por choques fortuitos"],
          products: ["Seguro de Flotas unificado", "Seguro para vehículos comerciales individuales", "Seguro de transporte y mercancías"],
        },
        {
          id: "e_agrario",
          title: "Seguro Agrario y Agroindustrial",
          shortDesc: "Protección integral para explotaciones agrícolas, ganaderas, maquinaria e instalaciones rurales.",
          fullDesc: "El campo de la Marina Alta se expone a heladas, granizos, sequías y plagas. Protegemos tu campaña, tu producción hortofrutícola, tus naves de almacenamiento, tus tractores y tu responsabilidad civil en la explotación.",
          image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
          cta: "Revisar campaña",
          risks: ["Pedrisco, helada, sequía y viento severo", "Avería de maquinaria agrícola e incendios de naves", "Accidentes de ganado y pérdidas de cultivo", "RC por contaminación accidental o uso de fitosanitarios"],
          products: ["Seguro Agrario Combinado (agroseguro)", "Multirriesgo para explotaciones agrícolas y naves", "Seguro agroindustrial para cooperativas"],
        },
      ],
      faqs: [
        {
          question: "¿Qué seguros necesita obligatoriamente una empresa o negocio?",
          answer: "Depende de la actividad y del convenio colectivo de tus trabajadores. Por ejemplo, en muchos sectores el Seguro de Accidentes de Convenio es totalmente obligatorio para empresas con empleados. Además, actividades de cara al público, transporte, construcción o profesiones colegiadas (médicos, abogados, arquitectos) suelen exigir seguros de Responsabilidad Civil por ley.",
        },
        {
          question: "¿Qué diferencia hay entre RC General y RC Profesional?",
          answer: "La Responsabilidad Civil General cubre los daños materiales o corporales que tu empresa causa a terceros de forma accidental en el transcurso de su actividad (por ejemplo, si un cliente resbala en tu suelo mojado). La Responsabilidad Civil Profesional cubre los perjuicios estrictamente financieros o indirectos causados por un error, omisión o negligencia técnica al prestar tus servicios profesionales.",
        },
        {
          question: "¿Por qué le interesa el seguro de Ciberriesgo a una pyme pequeña?",
          answer: "Porque las pymes sufren la mayoría de los ciberataques debido a que cuentan con menos medidas de seguridad. Si te hackean el correo electrónico corporativo, cifran tus ordenadores solicitando un rescate o roban tus bases de datos, un seguro de ciberriesgo proporciona un equipo inmediato de respuesta técnica, abogados especializados, asume la pérdida de beneficios y cubre reclamaciones de terceros por pérdida de datos.",
        },
        {
          question: "¿Cada cuánto se deben revisar las pólizas de un negocio?",
          answer: "Como mínimo anualmente. Los seguros deben ir de la mano del crecimiento de tu empresa: si aumentas la facturación, compras maquinaria nueva, contratas más plantilla, adquieres vehículos de reparto o amplías tu catálogo de servicios, tus pólizas deben actualizarse para evitar situaciones de infraseguro, lo que podría reducir drásticamente tu indemnización en caso de siniestro.",
        },
      ],
    },
    alquiler: {
      title: "Alquiler de Coches",
      subtitle: "Servicio exclusivo en Els Poblets y La Marina Alta",
      desc: "La forma más rápida, transparente y sencilla de alquilar un vehículo para tus vacaciones o traslados. Nos adaptamos por completo a tus circunstancias, por eso te ofrecemos un servicio flexible de entrega y recogida directa en los aeropuertos de Alicante y Valencia, o en Els Poblets. Pide presupuesto sin sorpresas ni letra pequeña.",
      features: [
        "Sin complicaciones ni sorpresas de última hora.",
        "Servicio de Aeropuerto: Recogida y entrega directa en Alicante (ALC) y Valencia (VLC).",
        "Seguro a Todo Riesgo Sin Franquicia incluido.",
        "Sin Fianzas abusivas retenidas en tu tarjeta.",
        "Pago seguro con Tarjeta de Crédito.",
        "Kilometraje Ilimitado para que explores con total libertad.",
      ],
      formTitle: "Solicitar Presupuesto de Alquiler",
      formBtn: "Pedir presupuesto sin compromiso",
      fields: {
        name: "Nombre y Apellidos",
        email: "Correo Electrónico",
        phone: "Teléfono de Contacto",
        vehicleType: "¿Qué tipo de vehículo necesitas?",
        pickupDate: "Fecha de Recogida",
        returnDate: "Fecha de Entrega",
        placeholderVehicle: "Selecciona una categoría...",
      },
      vehicles: [
        { id: "pequeno", name: "Coche Pequeño (Económico)", desc: "Ideal para parejas y desplazamientos ágiles por los pueblos de la comarca, fácil de aparcar.", seats: 4, bags: 1, image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80" },
        { id: "mediano", name: "Coche Mediano (Confort)", desc: "Perfecto para viajes familiares cómodos, con buen espacio y consumos muy ajustados.", seats: 5, bags: 2, image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80" },
        { id: "familiar", name: "Coche Familiar (Station Wagon)", desc: "Para quienes necesitan máxima capacidad de maletero, maletas de viaje y confort de marcha.", seats: 5, bags: 4, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" },
        { id: "monovolumen", name: "Monovolumen (SUV / Grande)", desc: "Máximo espacio y confort para familias numerosas, grupos o traslados con equipaje voluminoso.", seats: 7, bags: 3, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80" },
      ],
    },
    sobreMi: {
      title: "Sobre Mí",
      metaTitle: "Asesora de Seguros en Els Poblets | Alicia Ivars",
      subtitle: "Tu seguridad y la de los tuyos es el logro que compartimos",
      intro: "Vivir en Els Poblets y en la comarca de la Marina Alta significa disfrutar de un entorno privilegiado, del mar, de la tranquilidad y de nuestra gente. Pero el día a día también trae imprevistos cotidianos.",
      paragraph1: "Soy Alicia Ivars, tu corredora de seguros en Els Poblets. Durante los últimos cuatro años he dedicado mi carrera profesional a acompañar a personas, familias y empresas locales, ayudándoles a sentir esa tranquilidad tan necesaria en su vida diaria y a gestionar con rapidez y eficacia cualquier siniestro que se presente.",
      paragraph2: "Mi vinculación con el sector asegurador empezó casi por casualidad. Tras mis primeros pasos en una gran compañía multinacional de seguros (donde trabajé durante dos años y aprendí los sólidos cimientos técnicos de esta profesión), descubrí una auténtica vocación por ayudar a los demás a proteger su patrimonio, salud y tranquilidad personal.",
      paragraph3: "Ese impulso me llevó a dar un paso al frente: estudié y obtuve el título oficial de Corredor de Seguros del Ministerio de Economía, consolidando mi formación con otro año de experiencia directa en una correduría especializada. Emprendo este proyecto con la mayor ilusión, buscando ofrecer un trato humano, honesto y directo, libre de tácticas de venta agresivas y con el respaldo tecnológico y comercial de Albroksa Correduría de Seguros.",
      whyChooseTitle: "¿Por qué elegirme como tu corredora de seguros independiente?",
      reasons: [
        { title: "Libertad absoluta de mercado", text: "Al ser independiente, no estoy atada a ninguna compañía específica. Tengo acceso a las principales aseguradoras nacionales para comparar y ofrecerte exactamente la póliza idónea." },
        { title: "Defensa férrea de tus intereses", text: "Yo velo exclusivamente por ti, no por las grandes marcas corporativas. Si hay un siniestro, peleo tu expediente ante la compañía para garantizar que recibes la indemnización justa." },
        { title: "Sinceridad y honestidad sin letra pequeña", text: "Me gusta mirar a los ojos, explicar los contratos de forma sencilla y recomendarte honestamente si vale la pena contratar una garantía u otra según tu situación real." },
        { title: "Cercanía local y empatía humana", text: "Nuestra oficina está aquí mismo, en Els Poblets. Entiendo de primera mano cómo funciona la comarca, qué imprevistos meteorológicos nos afectan y cómo ayudarte de forma inmediata." },
      ],
      officeTitle: "Ven a vernos a la oficina",
      schedule: "Lunes a Viernes: 9:00 - 19:00 (Sin interrupción)",
    },
    contacto: {
      title: "Contacto",
      subtitle: "Hablemos hoy mismo de lo que te preocupa",
      formTitle: "Envíanos un mensaje",
      sendBtn: "Enviar solicitud",
      sending: "Enviando...",
      successMsg: "¡Gracias por contactar con nosotros! Hemos recibido tu solicitud correctamente. Alicia te contactará en breve.",
      fields: {
        name: "Nombre y Apellidos",
        activity: "Empresa / Actividad (Opcional)",
        phone: "Número de Teléfono",
        email: "Correo Electrónico",
        insuranceType: "¿En qué seguro o servicio estás interesado?",
        message: "Escribe tu consulta o mensaje...",
        preference: "¿Cómo prefieres que te contactemos?",
        prefEmail: "Por Email",
        prefPhone: "Por Teléfono",
        prefWhatsapp: "Por WhatsApp",
        privacyCheckbox: "Acepto que Alicia Ivars trate mis datos personales según la política de privacidad explicada más abajo.",
      },
      officeDetails: {
        address: "C/ Mayor, nº34, bajo, Els Poblets, 03779 (Alicante)",
        phone: "+34 644 618 632",
        email: "info@alivars.com",
        schedule: "Lunes a Viernes, 9:00 a 19:00 h.",
      },
    },
    privacy: {
      title: "Política de Tratamiento de Datos y Privacidad",
      trigger: "Ver Política de Privacidad y Aviso Legal",
      intro: "Tu privacidad nos importa y por eso, en esta página trataremos de explicarte lo más claramente posible cuál es la política de tratamiento de datos y privacidad de la web www.alivars.com.",
      responsible: {
        title: "Responsable del Tratamiento",
        name: "Responsable: Alicia Ivars Moncho",
        dni: "DNI: 53625938N",
        email: "Email: info@alivars.com",
        address: "Dirección: C/ Mayor, nº34, bajo | Els Poblets | 03779 | Alicante",
      },
      section1Title: "¿Qué datos tuyos tratamos y para qué?",
      section1Text: "Solo en los formularios de contacto y solicitud de presupuesto recogemos el nombre, el correo electrónico, el teléfono y los detalles del vehículo o seguro, a fin de poder dar respuesta a la consulta o cotización planteada por el usuario.",
      section2Title: "¿Cuáles son tus derechos con estos datos?",
      section2Text: "Cualquier persona tiene derecho a obtener confirmación sobre si en Alicia Ivars estamos tratando datos personales que les conciernen, o no. Los interesados tienen derecho a:",
      section2Rights: [
        "Solicitar el acceso a sus datos personales relativos al interesado.",
        "Solicitar su rectificación de datos inexactos o su supresión cuando ya no sean necesarios.",
        "Solicitar la limitación de su tratamiento (en cuyo caso solo se conservarán para reclamaciones).",
        "Oponerse al tratamiento por motivos relacionados con su situación particular.",
        "Solicitar la portabilidad de los datos en formato estructurado de lectura mecánica.",
      ],
      section2RightsFooter: "Para ejercer tus derechos, puedes enviar un escrito acompañado de fotocopia de tu DNI a info@alivars.com. Los interesados también tienen derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD) si consideran que se infringe el Reglamento.",
      section3Title: "¿Qué nos legitima para usar tus datos?",
      section3Text: "La base legal que legitima a Alicia Ivars a usar tus datos es tu consentimiento expreso y libre, facilitado de forma activa al marcar la casilla correspondiente al pie del formulario antes de enviarlo.",
      section4Title: "¿Se ceden tus datos a terceros?",
      section4Text: "Alicia Ivars no cederá tus datos personales a terceros, salvo que sea técnicamente necesario para formular las ofertas de seguros con las compañías aseguradoras para tu solicitud, o exista una obligación legal.",
      section5Title: "¿Cómo se guardan y almacenan tus datos?",
      section5Text: "Tus datos serán almacenados de manera segura mientras se mantenga la relación comercial, de asesoramiento de seguros, o mientras no nos indiques lo contrario mediante tu derecho de supresión. Te aseguramos que velamos porque tus datos estén correctamente custodiados y protegidos.",
    },
    whatsapp: {
      tooltip: "Hablemos en WhatsApp",
      message: "¡Hola, Alicia! Me gustaría recibir información o presupuesto sobre un seguro.",
    },
  },
  en: {
    nav: {
      home: "Home",
      particulares: "Individuals",
      empresas: "Businesses",
      alquiler: "Car Rental",
      sobreMi: "About Me",
      contacto: "Contact",
    },
    hero: {
      title: "Honest and independent insurance advice",
      subtitle: "Tailor-made protection in Els Poblets and La Marina Alta",
      description: "We analyze your real needs with zero obligations. Insurance for homes, vehicles, shops, SMEs, and self-employed individuals with the local care you deserve and the backing of the best insurance companies.",
      ctaPrimary: "Review my insurances",
      ctaSecondary: "Get advice",
      bannerAlt: "Alicia Ivars Insurance Brokerage in Els Poblets",
    },
    trust: {
      title: "The peace of mind we share",
      text1: "Hiring insurance through a brokerage allows you to have a broader and more independent perspective. Instead of starting from a single brand, we analyze your business activity or personal situation to assess which insurances actually make sense.",
      text2: "Alicia Ivars accompanies you in comparing solutions, reviewing your current policies, and adapting coverages to your daily reality. It is not just about signing a contract, but about understanding what is being protected, what risks are excluded, and what should be updated over time.",
      text3: "Furthermore, in case of a claim, having a broker on your side provides professional representation, direct communication with the insurer, review of documentation, and thorough claim follow-up. Protection does not end the day the policy is signed.",
      badge1: "8+ Years",
      badge1Sub: "Advising and defending the interests of my clients",
      badge2: "100% Free",
      badge2Sub: "No brand ties",
      badge3: "+15 Years",
      badge3Sub: "Albroksa Backing",
      points: [
        "Independent analysis of real needs.",
        "Comparison across multiple insurance companies.",
        "Professional and personalized representation in case of claims.",
        "Constant adjustment to your business activity and life stages.",
        "Periodic review of policies, capitals, and coverage limits.",
        "Close, transparent advice focused on practical decisions.",
      ],
    },
    particulares: {
      title: "Insurance for Individuals",
      subtitle: "Protect what matters most with absolute clarity",
      desc: "Every person, family, and stage of life has different needs. Someone who has just bought a home, a tenant renting an apartment, a family with children, a daily driver, or someone planning long-term savings all require different coverages. We help you review your personal scenario so you can make informed decisions.",
      ctaSection: "Do you want to know if your current insurances are well adjusted?",
      ctaSectionSub: "At Alicia Ivars, we review your current policies, detect potential double-billing, and help you find solutions perfectly tailored to your budget and family.",
      ctaSectionBtn: "Request a personalized review",
      momentsTitle: "Solutions for your life stage",
      momentsSubtitle: "We adapt to your current reality to offer only what truly serves you",
      moments: [
        {
          title: "I have just bought a home",
          desc: "Usually implies new responsibilities: protecting the property, reviewing the mortgage requirements, securing belongings, and protecting family financial stability.",
          insurance: ["Home Insurance", "Life Insurance", "Family Liability", "Legal Defense"],
          why: "Home insurance protects the building. Life insurance is essential if you have a mortgage or family members who rely on your income.",
        },
        {
          title: "I live in a rented property",
          desc: "Even if the landlord has the building insured, you need to protect your personal belongings (contents) and your liability towards third parties.",
          insurance: ["Tenant's Home Insurance", "Family Liability", "Legal Protection"],
          why: "The landlord's insurance does not protect your belongings or cover damages you might cause accidentally to the building.",
        },
        {
          title: "I have children or dependents",
          desc: "When others depend on you, insurance needs to be analyzed from a family perspective, ensuring income replacement and security.",
          insurance: ["Life Insurance", "Family Health Insurance", "Dental Plan", "Future Savings"],
          why: "Ensures financial stability in a crisis, provides fast-track access to private medical care, and covers common domestic hazards.",
        },
        {
          title: "I want to protect my health",
          desc: "Health is priority. Private health insurance bypasses public waiting lines, providing direct and rapid access to specialists.",
          insurance: ["Health Insurance", "Dental Plan", "Personal Accident", "Long-term Care"],
          why: "Provides direct consultations, fast diagnostic tests, private hospital rooms, and comprehensive dental preventative checks.",
        },
        {
          title: "I want to plan my financial future",
          desc: "Financial planning is not just about typical bank deposits. There are specialized insurance savings vehicles with tax advantages.",
          insurance: ["Savings Insurance", "Pension Schemes", "Guaranteed Savings", "Dependency"],
          why: "Helps organize recurring savings, complement public retirement pensions, and secure funds for your children's education.",
        },
        {
          title: "I have a pet",
          desc: "Pet ownership brings legal obligations and unexpected vet costs. Protect your pet and your liability against unforeseen accidents.",
          insurance: ["Third-party Pet Liability", "Veterinary Care Insurance", "Dog & Cat Full Health"],
          why: "Satisfies mandatory national civil liability requirements and covers costly diagnostic checks or surgeries.",
        },
      ],
      items: [
        {
          id: "p_coche",
          title: "Car Insurance",
          shortDesc: "Protect your vehicle and your liability as a driver against accidents and highway incidents.",
          fullDesc: "Drive with protection customized to your car, usage, and budget. Covers third-party liability up to comprehensive policies with excess, roadside assistance from kilometer zero, and solid legal defense.",
          image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
          cta: "Calculate my insurance",
          risks: ["Traffic accidents", "Vehicle theft & fire", "Windscreen breakage", "Own vehicle damage"],
          products: ["Basic Third-Party", "Third-Party Fire & Theft (plus windscreen)", "Comprehensive / Full-Risk with or without excess"],
        },
        {
          id: "p_hogar",
          title: "Home Insurance",
          shortDesc: "Protect your home, personal belongings, and family civil liability against frequent daily mishaps.",
          fullDesc: "Your home is a major asset. Reviewing your home insurance ensures you are covered against common incidents like water damage, electrical shortages, burglaries, or liability for damage caused to neighbors.",
          image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
          cta: "Review my home insurance",
          risks: ["Water damage & flooding", "Fire & weather-related damages", "Home burglary & theft", "Family personal liability"],
          products: ["Standard Home", "Premium / All-Risk Home", "Second Home", "Unoccupied / Landlord Protection"],
        },
        {
          id: "p_vida",
          title: "Life Insurance",
          shortDesc: "Provide immediate financial protection to your family in case of death or disability.",
          fullDesc: "Protect the financial future of those who depend on you. An insured capital allows your family to handle recurring living costs, pay school fees, or pay off outstanding debts like mortgages.",
          image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80",
          cta: "Protect my family",
          risks: ["Death by any cause", "Permanent & total disability", "Critical illness coverage", "Mortgage loan amortization"],
          products: ["Individual Term Life", "Mortgage-Linked Life", "Family Security Life", "Double/Triple capital for accidents"],
        },
        {
          id: "p_salud",
          title: "Health Insurance",
          shortDesc: "Get direct, fast access to private healthcare, medical centers, and specialists.",
          fullDesc: "Care for your health with private healthcare. Skip long public waiting lists, get direct specialist consultations, rapid MRI/diagnostic testing, and a private room if hospitalized.",
          image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
          cta: "Explore options",
          risks: ["Illness and emergency situations", "Slow access to public specialists", "Long medical treatment waiting lists", "Hospitalization costs"],
          products: ["Full medical directory (No copayments)", "Low copayment health directory", "Refund/Reimbursement health plan", "Self-employed specialized health"],
        },
        {
          id: "p_mascotas",
          title: "Pet Insurance",
          shortDesc: "Protect your liability as a pet owner and cover vet treatment fees.",
          fullDesc: "Your pet is a member of your family. We help you comply with current national pet liability laws and offer full veterinary medical coverage for accident and illness diagnostic/surgical treatments.",
          image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
          cta: "Protect my pet",
          risks: ["Accidental damage caused by pet", "Costly vet bills", "Surgeries & medication", "Burglary or loss"],
          products: ["Basic Civil Liability", "Comprehensive Veterinary & Health Plan", "Potentially dangerous breeds certified policy"],
        },
        {
          id: "p_viaje",
          title: "Travel Insurance",
          shortDesc: "Accolades medical emergencies, cancellations, baggage loss, or delays while travelling.",
          fullDesc: "Travel Spain or internationally with total security. Prepare your trips with medical and cancellation coverage so that a health issue or baggage loss doesn't end up being an expensive disaster.",
          image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
          cta: "Prepare my trip",
          risks: ["Overseas emergency medical expenses", "Baggage loss, theft, or delay", "Cancellation or trip curtailment costs", "Repatriation & emergency medical transport"],
          products: ["Single trip vacation", "Worldwide medical assistance", "Annual multi-trip policy", "Study abroad specialized insurance"],
        },
      ],
      faqs: [
        {
          question: "What insurances should an individual have?",
          answer: "It depends on your context. Home and car insurances are fundamental for owners. If you have a family, life insurance is highly recommended. For medical agility, a health plan is ideal. We analyze your situation to suggest only what is genuinely useful.",
        },
        {
          question: "Is home insurance mandatory with a mortgage?",
          answer: "By Spanish law, you must have a basic damage insurance covering the building structure against fire, as it serves as the bank's mortgage guarantee. However, you are NOT obliged to contract it with the bank; you can hire an independent broker to find better coverages and lower premiums.",
        },
        {
          question: "What insurance do I need if I am renting?",
          answer: "The landlord's insurance only covers the building walls and his own furnishings. You need a tenant's home insurance to protect your personal belongings (contents) and cover your civil liability if you cause accidental water or fire damage to the apartment or neighbors.",
        },
        {
          question: "Why should I use an insurance broker instead of a bank?",
          answer: "A broker is completely independent of the insurance companies. We compare across the entire market to find the best deal for you, explain coverages transparently with no fine print, and aggressively defend your interests and represent you if a claim happens.",
        },
      ],
    },
    empresas: {
      title: "Business Insurance",
      subtitle: "Strategic protection for your company, SME, or freelance activity",
      desc: "Every business has its own unique reality. A high-street retail shop does not face the same risks as an industrial warehouse, a farm, a professional consulting agency, a workshop, or a freelance contractor. We help you identify your key risks and construct a proportionate, functional strategy.",
      introTitle: "Analysis, advisory, and business continuity",
      introText: "We work from a close, practical standpoint: understanding how your business operates day-to-day, checking what coverages currently exist, identifying hazardous gaps, and guiding you through every step of your policies.",
      ctaSection: "Your risks evolve as your business grows",
      ctaSectionSub: "If you are self-employed, run a family business, or manage an SME, we offer a completely free professional review of your current business policies.",
      ctaSectionBtn: "Request a policy review",
      categories: [
        { title: "Retail & Shops", desc: "Solutions for retail shops, restaurants, salons, clinics, and customer-facing establishments.", cta: "View shop plans" },
        { title: "Offices & Agencies", desc: "Protecting computers, digital databases, documents, and professional liabilities.", cta: "View office plans" },
        { title: "SMEs & Factories", desc: "Property, machinery, inventory, and business interruption financial recovery strategies.", cta: "View industrial plans" },
        { title: "General Liability", desc: "Shielding your company's equity against claims made by customers, employees, or third parties.", cta: "View GL plans" },
      ],
      items: [
        {
          id: "e_comercio",
          title: "SME Commercial Insurance",
          shortDesc: "Protect your premises, inventory, customers, and daily activity from fire, theft, or damage.",
          fullDesc: "Your shop or restaurant is your livelihood. A multirriesgo commercial policy protects the physical building, machinery, and inventory, and covers your financial losses if a covered incident forces you to close temporarily.",
          image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
          cta: "See retail options",
          risks: ["Fire, water, and electrical surges", "Burglary of stock and cash in registry", "Windscreen and window display breakages", "Loss of profit / operational interruption compensation"],
          products: ["Retail shop multirisk", "Restaurant & cafe multirisk", "Beauty salons and clinics specialized policy"],
        },
        {
          id: "e_rc",
          title: "General Liability",
          shortDesc: "Shield your business assets from expensive claims for personal or property damage caused to third parties.",
          fullDesc: "An accidental slip-and-fall on your premises or damage caused during a client installation can turn into an expensive claim. This insurance covers your legal defense costs, court fees, and required compensations.",
          image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
          cta: "Consult options",
          risks: ["Accidental customer injuries on site", "Damage caused during on-site work", "Worker injury claims (Employer's Liability)", "Defective products damage (Product Liability)"],
          products: ["Operations Civil Liability", "Employer's Liability (Patronal)", "Completed works / Post-delivery Liability"],
        },
        {
          id: "e_rc_prof",
          title: "Professional Indemnity",
          shortDesc: "For advisors and service companies who face claims arising from errors, omissions, or advice.",
          fullDesc: "When your business sells expertise, designs, consulting, or technical services, a technical error, bad advice, or missed document can cause significant financial harm to your clients, who will hold you liable.",
          image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
          cta: "Review my activity",
          risks: ["Missed deadlines or project errors", "Wrong legal, fiscal, or accounting advice", "Technical errors in engineering or design", "Contractual breach of specialized services"],
          products: ["PI for tax advisors, accountants, and lawyers", "PI for engineers, architects, and technical designers", "PI for software developers, IT services, and marketing agencies"],
        },
        {
          id: "e_ciber",
          title: "Cyber Risk Insurance",
          shortDesc: "Help respond to computer hacks, ransomware attacks, customer data theft, or system downtime.",
          fullDesc: "Today, almost every business relies on email, websites, and cloud software. A ransomware attack, a data breach, or digital wire-transfer fraud can paralyze your SME, bringing substantial recovery bills and regulatory fines.",
          image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
          cta: "Protect my business",
          risks: ["Ransomware infection and files decryption", "GDPR compliance breaches and fines", "Business downtime due to web server crash", "Expenses for cybersecurity forensic experts and lawyers"],
          products: ["Basic Cyber plan for shops and freelancers", "Comprehensive Cyber protection for digital SMEs", "Industrial Cyber risk for automated factories"],
        },
        {
          id: "e_flotas",
          title: "Fleet & Commercial Vehicles",
          shortDesc: "Secure all your business cars, vans, and cargo transport under a single, unified policy.",
          fullDesc: "Streamline the management of your business vehicles. Achieve cheaper combined group pricing, custom coverages for professional cargo transport, and robust roadside assistance.",
          image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
          cta: "Consult fleet plans",
          risks: ["Accidents during commercial transit", "Theft of vans or transit goods", "Urgent technical roadside towing", "Own vehicle repair costs"],
          products: ["Unified Fleet policy", "Individual commercial van cover", "Goods in transit cargo insurance"],
        },
        {
          id: "e_agrario",
          title: "Agricultural & Agro-Industrial",
          shortDesc: "Full protection for crop farms, livestock, agricultural tractors, and storage structures.",
          fullDesc: "The fields of La Marina Alta face hail, droughts, and pest crises. We secure your crop campaigns, orchards, greenhouses, agricultural machinery, and operations liability.",
          image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
          cta: "Review campaign",
          risks: ["Hail, frost, extreme heat, and drought", "Tractor damages and warehouse fires", "Livestock accidents or epidemics", "Accidental chemical pollution liability"],
          products: ["Combined Crop & Agricultural Insurance", "Multirisk farm structures and silos", "Agro-industrial cooperative policy"],
        },
      ],
      faqs: [
        {
          question: "What insurances are legally mandatory for an SME?",
          answer: "It depends heavily on your sector and labor agreements. If you have employees, you must check the industry's collective bargaining agreement (Convenio Colectivo), which often mandates a Collective Accident Insurance. Additionally, retail shops, transport companies, and registered professionals (doctors, engineers, lawyers) are legally required to hold Civil Liability policies.",
        },
        {
          question: "What is the difference between General Liability and Professional Liability?",
          answer: "General Liability covers accidental physical injuries or property damages caused to third parties during your daily business operations (e.g., a customer trips on your store's wet floor). Professional Liability (Errors & Omissions) covers purely financial damages caused to a client due to intellectual mistakes, bad professional advice, or technical errors.",
        },
        {
          question: "Why should a small business care about Cyber insurance?",
          answer: "SMEs are actually the primary targets for cybercriminals because they have weaker defenses. If a hacker intercepts your client emails, locks your databases with ransomware, or steals customer cards, the financial and reputational impact can ruin a small business. Cyber insurance provides instant forensic help, pays recovery costs, and protects against data breach lawsuits.",
        },
        {
          question: "How often should my business policies be reviewed?",
          answer: "At least once a year, or whenever you make major changes: hiring more staff, purchasing machinery, moving to a larger warehouse, offering new services, or experiencing a boost in annual revenue. Keeping policies updated avoids the dangerous situation of under-insurance, which would heavily penalize your payouts during a claim.",
        },
      ],
    },
    alquiler: {
      title: "Car Rental",
      subtitle: "Exclusive Car Rental in Els Poblets & La Marina Alta",
      desc: "The fastest, most transparent, and simplest way to rent a car or van for your holidays. We adapt entirely to your travel plans, offering an exclusive drop-off and pickup service directly at Alicante Airport, Valencia Airport, or our Els Poblets office. Get a quote with absolutely no hidden fees, franchise risks, or surprises.",
      features: [
        "Simple, hassle-free booking with zero surprises.",
        "Airport Delivery: Convenient pickup and drop-off at Alicante (ALC) & Valencia (VLC).",
        "Comprehensive Insurance with Zero Excess (No Franchise) included.",
        "No massive deposits blocked on your credit card.",
        "Secure payments via Credit Card.",
        "Unlimited mileage included so you can explore with freedom.",
      ],
      formTitle: "Request Car Rental Quote",
      formBtn: "Get my quote with no commitment",
      fields: {
        name: "Full Name",
        email: "Email Address",
        phone: "Phone Number",
        vehicleType: "What type of vehicle do you need?",
        pickupDate: "Pickup Date",
        returnDate: "Return Date",
        placeholderVehicle: "Select vehicle category...",
      },
      vehicles: [
        { id: "pequeno", name: "Small Car (Economic)", desc: "Perfect for couples and navigating narrow coastal village streets. Extremely easy to park.", seats: 4, bags: 1, image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80" },
        { id: "mediano", name: "Medium Car (Comfort)", desc: "Great for comfortable family trips, providing smooth driving dynamics and low fuel consumption.", seats: 5, bags: 2, image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80" },
        { id: "familiar", name: "Family Car (Station Wagon)", desc: "Designed for travelers needing maximum boot space for large holiday suitcases.", seats: 5, bags: 4, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" },
        { id: "monovolumen", name: "Minivan (SUV / Large)", desc: "Maximum space and comfort for large families, travel groups, or bulky sports gear.", seats: 7, bags: 3, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80" },
      ],
    },
    sobreMi: {
      title: "About Me",
      metaTitle: "Independent Insurance Broker in Els Poblets | Alicia Ivars",
      subtitle: "Your safety and that of your loved ones is our shared achievement",
      intro: "Living in Els Poblets and the Marina Alta means enjoying a privileged climate, the sea, peace, and friendly neighbors. However, everyday life also brings unexpected events.",
      paragraph1: "I am Alicia Ivars, your independent insurance broker in Els Poblets. For the last four years, I have dedicated my career to guiding local families and business owners, helping them find the exact protection they need to live with total confidence.",
      paragraph2: "My journey in the insurance sector began almost by chance. After my first steps inside a major global insurance company (where I worked for two years and learned the technical pillars of the profession), I discovered a genuine passion for representing the client's interests and solving claims.",
      paragraph3: "This drive pushed me to take a leap: I studied and obtained the official state Broker License from the Ministry of Economy, followed by a year of hands-on broker house experience. I launched this independent project to offer honest, direct, and transparent advice very close to your home, backed by the top-tier technology and commercial agreements of Albroksa.",
      whyChooseTitle: "Why choose me as your independent broker?",
      reasons: [
        { title: "Absolute market freedom", text: "As an independent broker, I am not employed by any single insurer. I compare across all major carriers in Spain to secure your optimal coverage." },
        { title: "Fierce defense of your claims", text: "I represent you, not the corporate giants. If you have an incident, I coordinate the claim and fight to ensure you receive your maximum lawful payout." },
        { title: "Honest advice, no fine print", text: "I believe in looking you in the eyes, explaining conditions in simple terms, and advising you on what is truly necessary for your peace of mind." },
        { title: "Local care & understanding", text: "Our office is based right here in Els Poblets. I know the local area, the weather-related risks, and how to deliver immediate personal assistance." },
      ],
      officeTitle: "Visit our local office",
      schedule: "Monday to Friday: 9:00 - 19:00 (No midday closures)",
    },
    contacto: {
      title: "Contact",
      subtitle: "Let's discuss what matters to you today",
      formTitle: "Send us a message",
      sendBtn: "Send request",
      sending: "Sending...",
      successMsg: "Thank you for reaching out! Your request has been received. Alicia will contact you shortly.",
      fields: {
        name: "Full Name",
        activity: "Company / Activity (Optional)",
        phone: "Phone Number",
        email: "Email Address",
        insuranceType: "Which insurance or service are you interested in?",
        message: "Write your message or question...",
        preference: "How do you prefer us to contact you?",
        prefEmail: "By Email",
        prefPhone: "By Phone",
        prefWhatsapp: "By WhatsApp",
        privacyCheckbox: "I agree that Alicia Ivars processes my personal details according to the privacy policy outlined below.",
      },
      officeDetails: {
        address: "C/ Mayor, nº34, bajo, Els Poblets, 03779 (Alicante)",
        phone: "+34 644 618 632",
        email: "info@alivars.com",
        schedule: "Monday to Friday, 9:00 to 19:00",
      },
    },
    privacy: {
      title: "Data Protection & Privacy Policy",
      trigger: "View Privacy Policy & Legal Notice",
      intro: "Your privacy is critical to us. On this page, we explain as clearly as possible how your data is treated when visiting www.alivars.com.",
      responsible: {
        title: "Data Controller",
        name: "Data Controller: Alicia Ivars Moncho",
        dni: "DNI: 53625938N",
        email: "Email: info@alivars.com",
        address: "Address: C/ Mayor, nº34, bajo | Els Poblets | 03779 | Alicante",
      },
      section1Title: "What details do we collect and why?",
      section1Text: "Only through the contact and car rental booking forms do we collect names, emails, phones, and vehicle preferences, solely to respond to queries and prepare custom insurance/rental quotes requested by the user.",
      section2Title: "What are your rights regarding this data?",
      section2Text: "Anyone has the right to obtain confirmation on whether Alicia Ivars is treating their personal details. Users have the right to:",
      section2Rights: [
        "Request access to their stored personal data.",
        "Request rectification of inaccurate details or request deletion.",
        "Request limitation of processing (data will only be kept for legal claims defense).",
        "Object to processing based on personal circumstances.",
        "Request data portability in standard machine-readable files.",
      ],
      section2RightsFooter: "To exercise your rights, you can send an email with a copy of your ID to info@alivars.com. You also hold the right to file a complaint with the Spanish Data Protection Agency (AEPD).",
      section3Title: "What legitimizes us to use your data?",
      section3Text: "The legal basis is your explicit, free, and active consent, provided by ticking the privacy checkbox prior to submitting any form on this website.",
      section4Title: "Is your data transferred to third parties?",
      section4Text: "Alicia Ivars will never transfer your data to third parties, unless technically necessary to prepare insurance quotes with licensed insurance carriers, or required by Spanish law.",
      section5Title: "How is your data stored?",
      section5Text: "Your details are stored in secure systems as long as the business or advisory relationship exists, or until you request deletion. We take advanced steps to ensure your data remains protected.",
    },
    whatsapp: {
      tooltip: "Chat on WhatsApp",
      message: "Hello, Alicia! I would like to receive information or a quote regarding insurance.",
    },
  },
  de: {
    nav: {
      home: "Startseite",
      particulares: "Privatkunden",
      empresas: "Firmenkunden",
      alquiler: "Mietwagen",
      sobreMi: "Über mich",
      contacto: "Kontakt",
    },
    hero: {
      title: "Ehrliche und unabhängige Versicherungsberatung",
      subtitle: "Schutz nach Maß in Els Poblets und La Marina Alta",
      description: "Wir analysieren Ihren tatsächlichen Bedarf völlig unverbindlich. Versicherungen für Häuser, Fahrzeuge, Geschäfte, KMUs und Freiberufler mit der persönlichen Betreuung, die Sie verdienen, und der Unterstützung der besten Versicherungsgesellschaften.",
      ctaPrimary: "Meine Versicherungen prüfen",
      ctaSecondary: "Beratung anfordern",
      bannerAlt: "Alicia Ivars Versicherungsmakler in Els Poblets",
    },
    trust: {
      title: "Die Ruhe, die wir teilen",
      text1: "Der Abschluss von Versicherungen über einen Makler ermöglicht Ihnen eine breitere und unabhängigere Perspektive. Anstatt von einer einzigen Marke auszugehen, analysieren wir Ihre geschäftliche Tätigkeit oder persönliche Situation, um zu beurteilen, welche Versicherungen tatsächlich sinnvoll sind.",
      text2: "Alicia Ivars begleitet Sie beim Vergleich von Lösungen, der Überprüfung Ihrer aktuellen Policen und der Anpassung des Versicherungsschutzes an Ihre tägliche Realität. Es geht nicht nur um den Vertragsabschluss, sondern darum zu verstehen, was geschützt wird, welche Risiken ausgeschlossen sind und was im Laufe der Zeit aktualisiert werden sollte.",
      text3: "Darüber hinaus bietet ein Makler im Schadensfall eine professionelle Vertretung, die direkte Kommunikation mit dem Versicherer, die Prüfung von Unterlagen und eine gründliche Schadensverfolgung. Der Schutz endet nicht am Tag der Unterzeichnung der Police.",
      badge1: "Über 8 Jahre",
      badge1Sub: "Beratung und Vertretung der Interessen meiner Kunden",
      badge2: "100% Unabhängig",
      badge2Sub: "Keine Markenbindung",
      badge3: "+15 Jahre",
      badge3Sub: "Albroksa Unterstützung",
      points: [
        "Unabhängige Analyse des tatsächlichen Bedarfs.",
        "Vergleich zwischen verschiedenen Versicherungsgesellschaften.",
        "Professionelle und persönliche Vertretung im Schadensfall.",
        "Ständige Anpassung an Ihre geschäftlichen Aktivitäten und Lebensphasen.",
        "Regelmäßige Überprüfung von Policen, Kapitalien und Deckungssummen.",
        "Nahe, transparente Beratung, die auf praktische Entscheidungen ausgerichtet ist.",
      ],
    },
    particulares: {
      title: "Versicherungen für Privatkunden",
      subtitle: "Schützen Sie das, was am wichtigsten ist, mit absoluter Klarheit",
      desc: "Jeder Mensch, jede Familie und jede Lebensphase hat unterschiedliche Bedürfnisse. Jemand, der gerade ein Haus gekauft hat, ein Mieter, der eine Wohnung mietet, eine Familie mit Kindern, ein täglicher Fahrer oder jemand, der für die Zukunft spart – alle benötigen unterschiedliche Deckungen. Wir helfen Ihnen, Ihre persönliche Situation zu überprüfen, damit Sie fundierte Entscheidungen treffen können.",
      ctaSection: "Möchten Sie wissen, ob Ihre aktuellen Versicherungen gut angepasst sind?",
      ctaSectionSub: "Bei Alicia Ivars überprüfen wir Ihre bestehenden Policen, erkennen eventuelle Doppelversicherungen und helfen Ihnen, Lösungen zu finden, die perfekt zu Ihrem Budget und Ihrer Familie passen.",
      ctaSectionBtn: "Persönliche Überprüfung anfordern",
      momentsTitle: "Lösungen für jede Lebensphase",
      momentsSubtitle: "Wir passen uns Ihrer aktuellen Realität an, um nur das anzubieten, was Sie wirklich brauchen",
      moments: [
        {
          title: "Ich habe gerade ein Haus gekauft",
          desc: "Dies bringt meist neue Verantwortungen mit sich: Schutz der Immobilie, Überprüfung der Hypothekenanforderungen, Sicherung des Eigentums und Schutz der finanziellen Stabilität der Familie.",
          insurance: ["Hausratversicherung", "Lebensversicherung", "Haftpflichtversicherung", "Rechtsschutz"],
          why: "Die Hausrat- und Gebäudeversicherung schützt das Gebäude. Eine Lebensversicherung ist unerlässlich, wenn Sie eine Hypothek haben oder Familienmitglieder von Ihrem Einkommen abhängen.",
        },
        {
          title: "Ich wohne zur Miete",
          desc: "Selbst wenn der Vermieter das Gebäude versichert hat, müssen Sie Ihr persönliches Eigentum (Hausrat) und Ihre Haftpflicht gegenüber Dritten schützen.",
          insurance: ["Mieter-Hausratversicherung", "Haftpflichtversicherung", "Rechtsschutzversicherung"],
          why: "Die Versicherung des Vermieters schützt weder Ihr Eigentum noch deckt sie Schäden ab, die Sie versehentlich am Gebäude verursachen.",
        },
        {
          title: "Ich habe Kinder oder Angehörige",
          desc: "Wenn andere von Ihnen abhängen, müssen Versicherungen aus einer familiären Perspektive analysiert werden, um den Einkommensersatz und die Sicherheit zu gewährleisten.",
          insurance: ["Lebensversicherung", "Familien-Krankenversicherung", "Zahnzusatzversicherung", "Altersvorsorge"],
          why: "Sichert die finanzielle Stabilität in einer Krise, bietet schnellen Zugang zu privater medizinischer Versorgung und deckt alltägliche Gefahren im Haushalt ab.",
        },
        {
          title: "Ich möchte meine Gesundheit schützen",
          desc: "Gesundheit ist Priorität. Eine private Krankenversicherung umgeht öffentliche Warteschlangen und bietet direkten und schnellen Zugang zu Spezialisten.",
          insurance: ["Krankenversicherung", "Zahnzusatzversicherung", "Unfallversicherung", "Pflegeversicherung"],
          why: "Ermöglicht direkte Konsultationen, schnelle diagnostische Tests, private Krankenhauszimmer und umfassende zahnärztliche Vorsorgeuntersuchungen.",
        },
        {
          title: "Ich möchte meine finanzielle Zukunft planen",
          desc: "Finanzplanung hängt nicht nur von typischen Bankeinlagen ab. Es gibt spezialisierte Versicherungs-Sparmodelle mit Steuervorteilen.",
          insurance: ["Sparversicherung", "Altersvorsorge", "Garantierte Ersparnisse", "Pflegeversicherung"],
          why: "Hilft beim Aufbau regelmäßiger Ersparnisse, ergänzt die staatliche Rente und sichert Gelder für die Ausbildung Ihrer Kinder.",
        },
        {
          title: "Ich habe ein Haustier",
          desc: "Haustierbesitz bringt rechtliche Verpflichtungen und unerwartete Tierarztkosten mit sich. Schützen Sie Ihr Tier und Ihre Haftpflicht gegen unvorhergesehene Unfälle.",
          insurance: ["Tierhalterhaftpflicht", "Tierkrankenversicherung", "Hunde- & Katzen-Vollschutz"],
          why: "Erfüllt die gesetzlichen Haftpflichtanforderungen und deckt kostspielige Tierarztbesuche, Diagnosen oder Operationen ab.",
        },
      ],
      items: [
        {
          id: "p_coche",
          title: "Kfz-Versicherung",
          shortDesc: "Schützen Sie Ihr Fahrzeug und Ihre Haftung als Fahrer vor Unfällen und Pannen auf der Straße.",
          fullDesc: "Fahren Sie mit einem auf Ihr Auto, Ihre Nutzung und Ihr Budget zugeschnittenen Schutz. Deckt die Haftpflicht bis hin zu Vollkaskoversicherungen mit Selbstbeteiligung, Pannenhilfe ab Kilometer Null und solider Rechtsverteidigung ab.",
          image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80",
          cta: "Kfz-Tarif berechnen",
          risks: ["Verkehrsunfälle", "Fahrzeugdiebstahl & Brand", "Scheibenbruch", "Eigene Fahrzeugschäden"],
          products: ["Basis-Haftpflicht", "Teilkasko (inkl. Scheiben, Diebstahl, Brand)", "Vollkasko mit/ohne Selbstbeteiligung"],
        },
        {
          id: "p_hogar",
          title: "Hausrat- & Gebäudeversicherung",
          shortDesc: "Schützen Sie Ihr Haus, Ihr persönliches Eigentum und die Haftpflicht Ihrer Familie vor alltäglichen Missgeschicken.",
          fullDesc: "Ihr Zuhause ist ein wertvolles Gut. Eine Überprüfung Ihrer Wohngebäude- und Hausratversicherung schützt Sie vor häufigen Vorfällen wie Wasserschäden, Kurzschlüssen, Einbrüchen oder der Haftung für Schäden, die Nachbarn zugefügt wurden.",
          image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
          cta: "Wohnungsschutz prüfen",
          risks: ["Wasserschäden & Überschwemmung", "Feuer & Sturmschäden", "Einbruchdiebstahl", "Privathaftpflicht für die Familie"],
          products: ["Standard-Schutz", "Premium / All-Risk Schutz", "Zweitwohnsitz", "Vermieter-Schutz"],
        },
        {
          id: "p_vida",
          title: "Lebensversicherung",
          shortDesc: "Bieten Sie Ihrer Familie im Todes- oder Invaliditätsfall sofortigen finanziellen Schutz.",
          fullDesc: "Schützen Sie die finanzielle Zukunft derer, die von Ihnen abhängen. Eine Versicherungssumme ermöglicht es Ihrer Familie, laufende Lebenshaltungskosten zu decken, Schulgebühren zu zahlen oder ausstehende Schulden wie Hypotheken zu tilgen.",
          image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=800&q=80",
          cta: "Familie absichern",
          risks: ["Tod durch jegliche Ursache", "Dauerhafte & vollständige Invalidität", "Schwere Krankheiten", "Hypothekendarlehen-Tilgung"],
          products: ["Risikolebensversicherung", "Hypotheken-Lebensversicherung", "Familien-Lebensversicherung"],
        },
        {
          id: "p_salud",
          title: "Krankenversicherung",
          shortDesc: "Erhalten Sie direkten, schnellen Zugang zu privater Gesundheitsversorgung, medizinischen Zentren und Spezialisten.",
          fullDesc: "Sorgen Sie für Ihre Gesundheit mit privater Gesundheitsversorgung. Umgehen Sie lange öffentliche Wartelisten, erhalten Sie direkte Facharztkonsultationen, schnelle MRT-/Diagnosetests und ein Einzelzimmer im Falle eines Krankenhausaufenthalts.",
          image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
          cta: "Optionen ansehen",
          risks: ["Krankheit und Notfälle", "Langsamer Zugang zu staatlichen Fachärzten", "Lange Wartelisten für medizinische Behandlungen", "Krankenhauskosten"],
          products: ["Privatärztlicher Tarif (ohne Zuzahlung)", "Krankenversicherung mit geringer Zuzahlung", "Rückerstattungs-Tarif", "Spezialtarif für Selbstständige"],
        },
        {
          id: "p_mascotas",
          title: "Tierversicherung",
          shortDesc: "Schützen Sie Ihre Haftung als Tierhalter und decken Sie Tierarztbehandlungskosten ab.",
          fullDesc: "Ihr Haustier ist ein Mitglied Ihrer Familie. Wir helfen Ihnen, die aktuellen nationalen gesetzlichen Anforderungen an die Tierhalterhaftpflicht zu erfüllen, und bieten umfassenden Tierkrankenschutz für Heilbehandlungen, Diagnostik und Operationen bei Unfall oder Krankheit.",
          image: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80",
          cta: "Tier absichern",
          risks: ["Versehentliche Schäden durch das Tier", "Kostspielige Tierarztrechnungen", "Operationen & Medikamente", "Verlust oder Diebstahl"],
          products: ["Tierhalterhaftpflicht", "Umfassende Tierkrankenversicherung", "Zertifizierte Police für bestimmte Rassen"],
        },
        {
          id: "p_viaje",
          title: "Reiseversicherung",
          shortDesc: "Deckt medizinische Notfälle, Stornierungen, Gepäckverlust oder Verspätungen auf Reisen ab.",
          fullDesc: "Reisen Sie mit absoluter Sicherheit in Spanien oder international. Bereiten Sie Ihre Reisen mit Kranken- und Stornierungsschutz vor, damit ein gesundheitliches Problem oder Gepäckverlust nicht zu einer teuren Katastrophe wird.",
          image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
          cta: "Reise vorbereiten",
          risks: ["Auslands-Heilbehandlungskosten", "Gepäckverlust, Diebstahl oder Verspätung", "Reiserücktritts- oder Stornierungskosten", "Rücktransport & medizinischer Nottransport"],
          products: ["Einmalige Urlaubsreiseversicherung", "Auslandskrankenversicherung", "Jahres-Reiseversicherung für mehrere Reisen", "Auslandsstudium-Spezialversicherung"],
        },
      ],
      faqs: [
        {
          question: "Welche Versicherungen sollte eine Privatperson haben?",
          answer: "Das hängt von Ihrer Situation ab. Haus- und Kfz-Versicherungen sind für Eigentümer von grundlegender Bedeutung. Wenn Sie eine Familie haben, ist eine Risikolebensversicherung sehr zu empfehlen. Für schnelle medizinische Hilfe ist eine private Krankenversicherung ideal. Wir analysieren Ihre Situation, um nur das vorzuschlagen, was wirklich nützlich ist.",
        },
        {
          question: "Ist eine Wohngebäudeversicherung bei einer Hypothek obligatorisch?",
          answer: "Nach spanischem Recht müssen Sie eine Basis-Feuerversicherung für die Gebäudestruktur abschließen, da diese als Kreditsicherheit für die Bank dient. Sie sind jedoch NICHT verpflichtet, diese bei der Bank abzuschließen; Sie können einen unabhängigen Makler wählen, um bessere Leistungen und günstigere Prämien zu finden.",
        },
        {
          question: "Welche Versicherung benötige ich, wenn ich miete?",
          answer: "Die Versicherung des Vermieters deckt nur die Gebäudewände und seine eigenen Möbel ab. Sie benötigen eine Hausratversicherung für Mieter, um Ihr persönliches Eigentum (Inhalt) zu schützen und Ihre Haftpflicht zu decken, falls Sie versehentlich Wasser- oder Brandschäden an der Wohnung oder an Nachbarn verursachen.",
        },
        {
          question: "Warum sollte ich einen Versicherungsmakler anstelle einer Bank nutzen?",
          answer: "Ein Makler ist völlig unabhängig von den Versicherungsgesellschaften. Wir vergleichen den gesamten Markt, um das beste Angebot für Sie zu finden, erklären die Bedingungen transparent ohne Kleingedrucktes und vertreten Ihre Interessen im Schadensfall engagiert und professionell.",
        },
      ],
    },
    empresas: {
      title: "Gewerbeversicherungen",
      subtitle: "Strategischer Schutz für Ihr Unternehmen, KMU oder Ihre freiberufliche Tätigkeit",
      desc: "Jedes Unternehmen hat seine eigene Realität. Ein Ladengeschäft ist nicht den gleichen Risiken ausgesetzt wie eine Industriehalle, ein landwirtschaftlicher Betrieb, eine professionelle Beratungsagentur, eine Werkstatt oder ein freiberuflicher Dienstleister. Wir helfen Ihnen, Ihre Hauptrisiken zu identifizieren und eine angemessene Schutzstrategie aufzubauen.",
      introTitle: "Analyse, Beratung und Geschäftsfortführung",
      introText: "Wir arbeiten von einem nahen, praktischen Standpunkt aus: Verstehen, wie Ihr Unternehmen tagtäglich funktioniert, Überprüfen, welche Versicherungen derzeit bestehen, Identifizieren gefährlicher Deckungslücken und Begleiten durch jeden Schritt Ihrer Policen.",
      ctaSection: "Ihre Risiken entwickeln sich mit dem Wachstum Ihres Unternehmens",
      ctaSectionSub: "Wenn Sie selbstständig sind, ein Familienunternehmen führen oder ein KMU leiten, bieten wir Ihnen eine völlig kostenlose, professionelle Überprüfung Ihrer aktuellen Verträge an.",
      ctaSectionBtn: "Policen-Überprüfung anfordern",
      categories: [
        { title: "Einzelhandel & Läden", desc: "Lösungen für Ladengeschäfte, Restaurants, Salons, Kliniken und kundenorientierte Betriebe.", cta: "Gewerbepläne ansehen" },
        { title: "Büros & Agenturen", desc: "Schutz von Computern, digitalen Datenbanken, Dokumenten und der Berufshaftpflicht.", cta: "Büropläne ansehen" },
        { title: "KMUs & Fabriken", desc: "Finanzielle Erholungsstrategien für Gebäude, Maschinen, Inventar und Betriebsunterbrechung.", cta: "Industriepläne ansehen" },
        { title: "Betriebshaftpflicht", desc: "Schützen Sie das Eigenkapital Ihres Unternehmens vor Ansprüchen von Kunden, Mitarbeitern oder Dritten.", cta: "Haftpflichtpläne ansehen" },
      ],
      items: [
        {
          id: "e_comercio",
          title: "Inhalts- & Betriebsversicherung",
          shortDesc: "Schützen Sie Ihre Räumlichkeiten, Ihr Inventar, Ihre Kunden und Ihre tägliche Aktivität vor Feuer, Diebstahl oder Beschädigung.",
          fullDesc: "Ihr Geschäft oder Restaurant ist Ihre Lebensgrundlage. Eine gewerbliche Multirisk-Police schützt das physische Gebäude, die Maschinen und das Inventar und deckt Ihre finanziellen Verluste ab, wenn ein versichertes Ereignis Sie vorübergehend zur Schließung zwingt.",
          image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
          cta: "Einzelhandels-Optionen ansehen",
          risks: ["Feuer, Leitungswasser und elektrische Überspannungen", "Einbruchdiebstahl von Lagerbeständen und Kassenbeständen", "Glasbruch von Schaufenstern und Werbeanlagen", "Ertragsausfall / Entschädigung bei Betriebsunterbrechung"],
          products: ["Einzelhandels-Multirisk", "Gastronomie-Multirisk (Restaurants/Cafes)", "Spezialpolicen für Salons und Kliniken"],
        },
        {
          id: "e_rc",
          title: "Betriebshaftpflichtversicherung",
          shortDesc: "Schützen Sie Ihr Betriebsvermögen vor teuren Ansprüchen bei Personen- oder Sachschäden, die Dritten zugefügt wurden.",
          fullDesc: "Ein versehentlicher Sturz in Ihren Geschäftsräumen oder ein Schaden, der während einer Kundeninstallation entsteht, kann zu einer teuren Forderung führen. Diese Versicherung deckt Ihre Rechtsverteidigungskosten, Gerichtsgebühren und die erforderlichen Entschädigungen ab.",
          image: "https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=800&q=80",
          cta: "Optionen ansehen",
          risks: ["Versehentliche Verletzungen von Kunden vor Ort", "Schäden, die während der Arbeit vor Ort entstehen", "Arbeitsunfälle von Mitarbeitern (Arbeitgeberhaftung)", "Schäden durch fehlerhafte Produkte (Produkthaftung)"],
          products: ["Betriebshaftpflicht-Basis", "Arbeitgeberhaftpflicht", "Mängellager / Gewährleistungshaftung"],
        },
        {
          id: "e_rc_prof",
          title: "Berufshaftpflicht (Vermögensschäden)",
          shortDesc: "Für Berater und Dienstleistungsunternehmen, die mit Ansprüchen aufgrund von Fehlern, Auslassungen oder Fehlberatung konfrontiert sind.",
          fullDesc: "Wenn Ihr Unternehmen Fachwissen, Entwürfe, Beratungen oder spezialisierte technische Dienstleistungen verkauft, kann ein technischer Fehler, eine Fehlberatung oder eine ausgelassene Dokumentation Ihren Kunden erheblichen finanziellen Schaden zufügen, für den Sie haftbar gemacht werden.",
          image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80",
          cta: "Tätigkeit überprüfen",
          risks: ["Fristversäumnisse oder Projektfehler", "Falsche rechtliche, steuerliche oder buchhalterische Beratung", "Technische Fehler bei der Konstruktion oder im Design", "Vertragsverletzung spezialisierter Dienstleistungen"],
          products: ["Berufshaftpflicht für Steuerberater, Wirtschaftsprüfer, Anwälte", "Berufshaftpflicht für Ingenieure, Architekten, technische Designer", "Berufshaftpflicht für Softwareentwickler, IT-Dienste, Marketingagenturen"],
        },
        {
          id: "e_ciber",
          title: "Cyber-Risk-Versicherung",
          shortDesc: "Hilfe bei der Reaktion auf Hackerangriffe, Ransomware, Diebstahl von Kundendaten oder Systemausfälle.",
          fullDesc: "Heute ist fast jedes Unternehmen auf E-Mail, Websites und Cloud-Software angewiesen. Ein Ransomware-Angriff, eine Datenschutzverletzung oder digitaler Überweisungsbetrug kann Ihr KMU lähmen und erhebliche Wiederherstellungskosten sowie Bußgelder nach sich ziehen.",
          image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80",
          cta: "Betrieb schützen",
          risks: ["Ransomware-Infektion und Dateiverschlüsselung", "Verstöße gegen die DSGVO und entsprechende Bußgelder", "Betriebsausfall durch Webserver-Absturz", "Kosten für IT-Forensiker und spezialisierte Anwälte"],
          products: ["Basis-Cyber-Plan für Geschäfte und Freiberufler", "Umfassender Cyber-Schutz für digitale KMUs", "Industrielle Cyber-Risikoversicherung für vernetzte Fabriken"],
        },
        {
          id: "e_flotas",
          title: "Flotten- & Fuhrparkversicherung",
          shortDesc: "Sichern Sie alle Firmenfahrzeuge, Lieferwagen und Frachttransporte in einer einzigen, einheitlichen Police ab.",
          fullDesc: "Optimieren Sie die Verwaltung Ihrer Firmenfahrzeuge. Erzielen Sie günstigere kombinierte Gruppenpreise, maßgeschneiderte Deckungen für den professionellen Gütertransport und eine robuste Pannenhilfe.",
          image: "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=800&q=80",
          cta: "Fuhrparkpläne prüfen",
          risks: ["Unfälle während gewerblicher Fahrten", "Diebstahl von Lieferwagen oder Transportgütern", "Dringendes Abschleppen bei Pannen", "Eigene Fahrzeugreparaturkosten"],
          products: ["Einheitliche Flottenversicherung", "Einzelne Lieferwagen-Versicherungen", "Güterschaden- & Transportversicherung"],
        },
        {
          id: "e_agrario",
          title: "Landwirtschaftliche Versicherungen",
          shortDesc: "Umfassender Schutz für landwirtschaftliche Betriebe, Viehbestand, Traktoren und Lagerhallen.",
          fullDesc: "Die Felder der Marina Alta sind Frost, Hagel, Dürre und Plagen ausgesetzt. Wir sichern Ihre Ernten, Obstplantagen, Gewächshäuser, Landmaschinen und die Betriebshaftpflicht ab.",
          image: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
          cta: "Kampagne prüfen",
          risks: ["Hagel, Frost, extreme Hitze und Dürre", "Traktorschäden und Brände in Lagerhallen", "Viehunfälle oder Epidemien", "Haftung bei versehentlicher chemischer Umweltverschmutzung"],
          products: ["Kombinierte Ernte- & Agrarversicherung", "Multirisk-Gewerbeversicherung für landwirtschaftliche Bauten", "Genossenschafts-Policen für Agrarbetriebe"],
        },
      ],
      faqs: [
        {
          question: "Welche Versicherungen sind für ein KMU gesetzlich vorgeschrieben?",
          answer: "Das hängt stark von Ihrer Branche und den Tarifverträgen ab. Wenn Sie Mitarbeiter haben, müssen Sie die Tarifverträge der Branche (Convenio Colectivo) prüfen, die oft eine kollektive Unfallversicherung vorschreiben. Darüber hinaus sind Einzelhandelsgeschäfte, Transportunternehmen und registrierte Freiberufler (Ärzte, Ingenieure, Anwälte) gesetzlich verpflichtet, Haftpflichtversicherungen abzuschließen.",
        },
        {
          question: "Was ist der Unterschied zwischen Betriebshaftpflicht und Berufshaftpflicht?",
          answer: "Die Betriebshaftpflicht deckt versehentliche Sach- oder Personenschäden ab, die Dritten im Rahmen Ihrer täglichen Geschäftsaktivitäten zugefügt werden (z. B. ein Kunde rutscht auf dem nassen Boden Ihres Ladens aus). Die Berufshaftpflicht (Vermögensschaden-Haftpflicht) deckt reine Vermögensschäden ab, die einem Kunden durch intellektuelle Fehler, Fehlberatung oder technische Auslassungen entstehen.",
        },
        {
          question: "Warum sollte sich ein kleines Unternehmen um eine Cyber-Versicherung kümmern?",
          answer: "KMUs sind tatsächlich die Hauptziele für Cyberkriminelle, da sie oft schwächere Sicherheitsmaßnahmen haben. Wenn ein Hacker Ihre Kunden-E-Mails abfängt, Ihre Datenbanken mit Ransomware verschlüsselt oder Kundendaten stiehlt, können die finanziellen und rufschädigenden Auswirkungen ein kleines Unternehmen ruinieren. Eine Cyber-Versicherung bietet sofortige forensische Hilfe, zahlt Wiederherstellungskosten und schützt vor Klagen wegen Datenschutzverletzungen.",
        },
        {
          question: "Wie oft sollten meine gewerblichen Policen überprüft werden?",
          answer: "Mindestens einmal im Jahr oder bei wichtigen Veränderungen: Einstellung von mehr Personal, Kauf neuer Maschinen, Umzug in ein größeres Lager, Angebot neuer Dienstleistungen oder ein Anstieg des Jahresumsatzes. Eine regelmäßige Aktualisierung der Policen vermeidet die gefährliche Situation einer Unterversicherung, die Ihre Auszahlungen im Schadensfall drastisch reduzieren würde.",
        },
      ],
    },
    alquiler: {
      title: "Mietwagen",
      subtitle: "Exklusive Autovermietung in Els Poblets & La Marina Alta",
      desc: "Die schnellste, transparenteste und einfachste Art, ein Auto oder einen Transporter für Ihren Urlaub zu mieten. Wir passen uns ganz Ihren Reiseplänen an und bieten einen exklusiven Bring- und Abholservice direkt am Flughafen Alicante, Flughafen Valencia oder unserem Büro in Els Poblets. Fordern Sie ein Angebot an – absolut ohne versteckte Gebühren, Selbstbeteiligungsrisiken oder Überraschungen.",
      features: [
        "Einfache, problemlose Buchung mit null Überraschungen.",
        "Flughafen-Service: Bequeme Abholung und Rückgabe direkt in Alicante (ALC) & Valencia (VLC).",
        "Vollkaskoversicherung ohne Selbstbeteiligung (ohne Franchise) inbegriffen.",
        "Keine überhöhten Kautionen, die auf Ihrer Kreditkarte blockiert werden.",
        "Sichere Zahlungen per Kreditkarte.",
        "Unbegrenzte Kilometerzahl inbegriffen, damit Sie die Region frei erkunden können.",
      ],
      formTitle: "Mietwagen-Angebot anfordern",
      formBtn: "Angebot unverbindlich anfordern",
      fields: {
        name: "Vollständiger Name",
        email: "E-Mail-Adresse",
        phone: "Telefonnummer",
        vehicleType: "Welchen Fahrzeugtyp benötigen Sie?",
        pickupDate: "Abholdatum",
        returnDate: "Rückgabedatum",
        placeholderVehicle: "Fahrzeugkategorie auswählen...",
      },
      vehicles: [
        { id: "pequeno", name: "Kleinwagen (Eco)", desc: "Perfekt für Paare und das Navigieren durch enge Gassen in Küstendörfern. Äußerst leicht zu parken.", seats: 4, bags: 1, image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80" },
        { id: "mediano", name: "Mittelklassewagen (Comfort)", desc: "Ideal für komfortable Familienausflüge mit ausgewogener Fahrdynamik und geringem Kraftstoffverbrauch.", seats: 5, bags: 2, image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80" },
        { id: "familiar", name: "Kombi (Station Wagon)", desc: "Entworfen für Reisende, die maximalen Kofferraum für große Urlaubsgepäckstücke benötigen.", seats: 5, bags: 4, image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80" },
        { id: "monovolumen", name: "Van (SUV / Groß)", desc: "Maximaler Platz und Komfort für Großfamilien, Reisegruppen oder sperrige Sportausrüstung.", seats: 7, bags: 3, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80" },
      ],
    },
    sobreMi: {
      title: "Über mich",
      metaTitle: "Unabhängiger Versicherungsmakler in Els Poblets | Alicia Ivars",
      subtitle: "Ihre Sicherheit und die Ihrer Lieben ist unser gemeinsamer Erfolg",
      intro: "In Els Poblets und der Marina Alta zu leben bedeutet, ein privilegiertes Klima, das Meer, Ruhe und freundliche Nachbarn zu genießen. Doch auch der Alltag bringt unvorhergesehene Ereignisse mit sich.",
      paragraph1: "Ich bin Alicia Ivars, Ihre unabhängige Versicherungsmaklerin in Els Poblets. In den letzten vier Jahren habe ich meine Karriere der Begleitung von lokalen Familien und Unternehmern gewidmet, um ihnen genau den Schutz zu bieten, den sie benötigen, um mit vollem Vertrauen zu leben.",
      paragraph2: "Mein Weg in die Versicherungsbranche begann fast zufällig. Nach meinen ersten Schritten bei einer großen globalen Versicherungsgesellschaft (wo ich zwei Jahre lang arbeitete und die technischen Grundlagen des Berufs erlernte), entdeckte ich eine echte Leidenschaft dafür, die Interessen der Kunden zu vertreten und Schäden zu regulieren.",
      paragraph3: "Dieser Antrieb veranlasste mich, den Schritt nach vorn zu wagen: Ich studierte und erwarb die offizielle staatliche Maklerlizenz des Wirtschaftsministeriums, gefolgt von einem Jahr praktischer Erfahrung in einem Maklerhaus. Ich habe dieses unabhängige Projekt gestartet, um ehrliche, direkte und transparente Beratung ganz in Ihrer Nähe anzubieten, unterstützt durch die erstklassige Technologie und die kommerziellen Vereinbarungen von Albroksa.",
      whyChooseTitle: "Warum sollten Sie mich als Ihre unabhängige Maklerin wählen?",
      reasons: [
        { title: "Absolute Marktfreiheit", text: "Als unabhängige Maklerin bin ich an keinen einzelnen Versicherer gebunden. Ich vergleiche alle großen Gesellschaften in Spanien, um Ihre optimale Deckung zu sichern." },
        { title: "Engagierte Verteidigung Ihrer Ansprüche", text: "Ich vertrete Sie, nicht die großen Konzerne. Im Schadensfall koordiniere ich den Anspruch und kämpfe dafür, dass Sie Ihre maximale rechtmäßige Auszahlung erhalten." },
        { title: "Ehrliche Beratung, kein Kleingedrucktes", text: "Ich glaube daran, Ihnen in die Augen zu schauen, Bedingungen in einfachen Worten zu erklären und Sie darüber zu beraten, was für Ihre Seelenruhe wirklich notwendig ist." },
        { title: "Lokale Betreuung & Verständnis", text: "Unser Büro befindet sich direkt hier in Els Poblets. Ich kenne die Region, die wetterbedingten Risiken und wie ich Ihnen sofort persönliche Hilfe leisten kann." },
      ],
      officeTitle: "Besuchen Sie unser Büro vor Ort",
      schedule: "Montag bis Freitag: 9:00 - 19:00 (Durchgehend geöffnet)",
    },
    contacto: {
      title: "Kontakt",
      subtitle: "Lassen Sie uns noch heute besprechen, was Ihnen wichtig ist",
      formTitle: "Senden Sie uns eine Nachricht",
      sendBtn: "Anfrage senden",
      sending: "Wird gesendet...",
      successMsg: "Vielen Dank für Ihre Nachricht! Ihre Anfrage ist eingegangen. Alicia wird sich in Kürze mit Ihnen in Verbindung setzen.",
      fields: {
        name: "Vollständiger Name",
        activity: "Unternehmen / Tätigkeit (Optional)",
        phone: "Telefonnummer",
        email: "E-Mail-Adresse",
        insuranceType: "Für welche Versicherung oder Dienstleistung interessieren Sie sich?",
        message: "Schreiben Sie Ihre Nachricht oder Frage...",
        preference: "Wie möchten Sie von uns kontaktiert werden?",
        prefEmail: "Per E-Mail",
        prefPhone: "Per Telefon",
        prefWhatsapp: "Per WhatsApp",
        privacyCheckbox: "Ich stimme zu, dass Alicia Ivars meine persönlichen Daten gemäß der unten beschriebenen Datenschutzrichtlinie verarbeitet.",
      },
      officeDetails: {
        address: "C/ Mayor, nº34, bajo, Els Poblets, 03779 (Alicante)",
        phone: "+34 644 618 632",
        email: "info@alivars.com",
        schedule: "Montag bis Freitag, 9:00 bis 19:00 Uhr",
      },
    },
    privacy: {
      title: "Datenschutz & Cookie-Richtlinie",
      trigger: "Datenschutzrichtlinie & Impressum anzeigen",
      intro: "Ihr Datenschutz ist uns sehr wichtig. Auf dieser Seite erklären wir so klar wie möglich, wie Ihre Daten beim Besuch von www.alivars.com behandelt werden.",
      responsible: {
        title: "Verantwortlicher für die Datenverarbeitung",
        name: "Verantwortlicher: Alicia Ivars Moncho",
        dni: "DNI: 53625938N",
        email: "E-Mail: info@alivars.com",
        address: "Adresse: C/ Mayor, nº34, bajo | Els Poblets | 03779 | Alicante",
      },
      section1Title: "Welche Daten erheben wir und warum?",
      section1Text: "Nur über die Kontakt- und Mietwagen-Buchungsformulare erheben wir Namen, E-Mails, Telefonnummern und Fahrzeugpräferenzen, ausschließlich um auf Anfragen zu antworten und maßgeschneiderte Angebote vorzubereiten.",
      section2Title: "Welche Rechte haben Sie bezüglich dieser Daten?",
      section2Text: "Jeder hat das Recht, eine Bestätigung darüber zu erhalten, ob Alicia Ivars seine persönlichen Daten verarbeitet. Nutzer haben das Recht auf:",
      section2Rights: [
        "Auskunft über ihre gespeicherten personenbezogenen Daten.",
        "Berichtigung unrichtiger Daten oder Löschung verlangen.",
        "Einschränkung der Verarbeitung verlangen (Daten werden nur zur Abwehr von Rechtsansprüchen aufbewahrt).",
        "Widerspruch gegen die Verarbeitung aus persönlichen Gründen einlegen.",
        "Datenübertragbarkeit in gängigen maschinenlesbaren Formaten verlangen.",
      ],
      section2RightsFooter: "Um Ihre Rechte auszuüben, können Sie eine E-Mail mit einer Kopie Ihres Ausweises an info@alivars.com senden. Sie haben auch das Recht, eine Beschwerde bei der spanischen Datenschutzbehörde (AEPD) einzureichen.",
      section3Title: "Was legitimiert uns, Ihre Daten zu verwenden?",
      section3Text: "Die Rechtsgrundlage ist Ihre ausdrückliche, freiwillige und aktive Einwilligung, die Sie vor dem Absenden eines Formulars auf dieser Website durch Aktivieren des Datenschutz-Kontrollkästchens erteilen.",
      section4Title: "Werden Ihre Daten an Dritte weitergegeben?",
      section4Text: "Alicia Ivars wird Ihre Daten niemals an Dritte weitergeben, es sei denn, dies ist technisch erforderlich, um Versicherungsangebote bei lizenzierten Versicherungsgesellschaften einzuholen, oder es ist gesetzlich vorgeschrieben.",
      section5Title: "Wie werden Ihre Daten gespeichert?",
      section5Text: "Ihre Daten werden in sicheren Systemen gespeichert, solange die geschäftliche oder beratende Beziehung besteht oder bis Sie die Löschung verlangen. Wir ergreifen fortlaufend Maßnahmen, um Ihre Daten zu schützen.",
    },
    whatsapp: {
      tooltip: "Auf WhatsApp chatten",
      message: "Hallo, Alicia! Ich würde gerne Informationen oder ein Angebot zu einer Versicherung erhalten.",
    },
  },
};
