export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  description: string;
  activities: string[];
}

export const processSteps: ProcessStep[] = [
  {
    id: "diagnostico",
    number: "01",
    title: "Diagnóstico y entendimiento",
    description:
      "Comprendemos el contexto de la organización, sus necesidades y los desafíos que desea resolver.",
    activities: [
      "Identificación de necesidades",
      "Revisión del proceso actual",
      "Definición de objetivos",
    ],
  },
  {
    id: "analisis",
    number: "02",
    title: "Análisis y propuesta",
    description:
      "Evaluamos las alternativas tecnológicas y estructuramos una propuesta alineada con las prioridades del negocio.",
    activities: [
      "Análisis de requerimientos",
      "Evaluación de alternativas",
      "Definición del alcance",
    ],
  },
  {
    id: "planificacion",
    number: "03",
    title: "Diseño y planificación",
    description:
      "Diseñamos la solución y organizamos su implementación mediante actividades, entregables y criterios de aceptación.",
    activities: [
      "Diseño técnico",
      "Plan de implementación",
      "Criterios de validación",
    ],
  },
  {
    id: "implementacion",
    number: "04",
    title: "Implementación y validación",
    description:
      "Construimos, integramos o configuramos la solución y realizamos las verificaciones necesarias.",
    activities: [
      "Desarrollo o configuración",
      "Pruebas funcionales",
      "Ajustes y validación",
    ],
  },
  {
    id: "entrega",
    number: "05",
    title: "Entrega y acompañamiento",
    description:
      "Formalizamos la entrega y proporcionamos la documentación y el acompañamiento definidos para el proyecto.",
    activities: [
      "Entrega de la solución",
      "Documentación acordada",
      "Orientación y soporte según alcance",
    ],
  },
];
