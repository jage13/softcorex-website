export interface Service {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
}

export const services: Service[] = [
  {
    id: "S01",
    title: "Desarrollo de soluciones empresariales",
    description:
      "Diseñamos y desarrollamos aplicaciones que responden a las necesidades operativas de cada organización.",
    features: [
      "Aplicaciones web empresariales",
      "Módulos para sistemas existentes",
      "Mantenimiento y evolución de aplicaciones",
    ],
    icon: "code",
  },
  {
    id: "S02",
    title: "Integración de sistemas",
    description:
      "Conectamos aplicaciones y plataformas para facilitar el intercambio confiable de información.",
    features: [
      "Desarrollo e integración de APIs",
      "Intercambio y sincronización de información",
      "Integración entre aplicaciones y plataformas",
    ],
    icon: "integration",
  },
  {
    id: "S03",
    title: "Automatización de procesos",
    description:
      "Digitalizamos tareas y flujos operativos para reducir actividades manuales y mejorar la eficiencia.",
    features: [
      "Automatización de tareas operativas",
      "Digitalización de solicitudes y aprobaciones",
      "Automatización de reportes y flujos de trabajo",
    ],
    icon: "automation",
  },
  {
    id: "S04",
    title: "Datos, analítica y Business Intelligence",
    description:
      "Transformamos información empresarial en indicadores y reportes útiles para la toma de decisiones.",
    features: [
      "Dashboards e indicadores de gestión",
      "Reportes automatizados",
      "Transformación y análisis de información",
    ],
    icon: "analytics",
  },
  {
    id: "S05",
    title: "Bases de datos y gestión de información",
    description:
      "Mejoramos la organización, disponibilidad y rendimiento de los datos empresariales.",
    features: [
      "Diseño y optimización de bases de datos",
      "Migración y consolidación de información",
      "Mejoras de consultas y procesos de datos",
    ],
    icon: "database",
  },
  {
    id: "S06",
    title: "Modernización y evolución tecnológica",
    description:
      "Ayudamos a evolucionar sistemas existentes mediante mejoras graduales y sostenibles.",
    features: [
      "Modernización gradual de aplicaciones",
      "Mantenimiento y evolución de sistemas",
      "Adaptación a nuevas necesidades operativas",
    ],
    icon: "modernization",
  },
  {
    id: "S07",
    title: "Consultoría tecnológica",
    description:
      "Analizamos necesidades y alternativas para definir soluciones tecnológicas viables.",
    features: [
      "Diagnóstico tecnológico",
      "Análisis de procesos y requerimientos",
      "Diseño de soluciones",
      "Documentación técnica y funcional",
    ],
    icon: "consulting",
  },
];
