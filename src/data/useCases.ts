export interface UseCase {
  id: string;
  title: string;
  problem: string;
  solution: string;
  benefit: string;
  serviceIds: string[];
}

export const useCases: UseCase[] = [
  {
    id: "CU01",
    title: "Digitalización de solicitudes y aprobaciones",
    problem:
      "Las solicitudes se gestionan mediante correos, documentos o procesos manuales, dificultando su seguimiento.",
    solution:
      "Implementación de formularios digitales, flujos de aprobación y mecanismos de seguimiento.",
    benefit:
      "Mayor trazabilidad y control de las solicitudes.",
    serviceIds: ["S01", "S03"],
  },
  {
    id: "CU02",
    title: "Integración de aplicaciones",
    problem:
      "Los sistemas empresariales trabajan de forma aislada y requieren intercambios manuales de información.",
    solution:
      "Desarrollo de APIs e integraciones para conectar aplicaciones y sincronizar información.",
    benefit:
      "Reducción de duplicidad y mejora en el intercambio de datos.",
    serviceIds: ["S02"],
  },
  {
    id: "CU03",
    title: "Automatización de reportes",
    problem:
      "La preparación periódica de reportes requiere consolidaciones manuales y consume tiempo operativo.",
    solution:
      "Automatización de consultas, transformación de información y generación de reportes.",
    benefit:
      "Mayor disponibilidad de información y menor esfuerzo operativo.",
    serviceIds: ["S03", "S04"],
  },
  {
    id: "CU04",
    title: "Desarrollo de módulos empresariales",
    problem:
      "Los sistemas existentes no contemplan nuevas necesidades operativas de la organización.",
    solution:
      "Diseño e implementación de módulos que complementan las aplicaciones existentes.",
    benefit:
      "Ampliación de funcionalidades sin sustituir necesariamente toda la plataforma.",
    serviceIds: ["S01", "S06"],
  },
  {
    id: "CU05",
    title: "Modernización de sistemas existentes",
    problem:
      "Las aplicaciones presentan limitaciones técnicas o dificultades para adaptarse a nuevos requerimientos.",
    solution:
      "Evaluación y modernización gradual de componentes, interfaces e integraciones.",
    benefit:
      "Mayor capacidad de evolución y sostenibilidad tecnológica.",
    serviceIds: ["S06", "S07"],
  },
  {
    id: "CU06",
    title: "Consolidación de información",
    problem:
      "La información empresarial está distribuida entre múltiples archivos, bases de datos o sistemas.",
    solution:
      "Integración, depuración y consolidación de datos mediante procesos controlados.",
    benefit:
      "Información más consistente y disponible para su análisis.",
    serviceIds: ["S02", "S05"],
  },
  {
    id: "CU07",
    title: "Dashboards e indicadores de gestión",
    problem:
      "Los responsables necesitan consultar diferentes fuentes para conocer el desempeño operativo.",
    solution:
      "Diseño de tableros e indicadores que presentan información relevante para la gestión.",
    benefit:
      "Mejor visibilidad del desempeño y apoyo a la toma de decisiones.",
    serviceIds: ["S04"],
  },
];
