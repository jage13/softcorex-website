export interface CompanyPrinciple {
  id: string;
  title: string;
  description: string;
}

export const companyInfo = {
  name: "SoftCorex Solutions",
  slogan: "Tecnología que transforma operaciones.",

  introduction:
    "SoftCorex Solutions es una iniciativa de consultoría y soluciones tecnológicas orientada a ayudar a las organizaciones a optimizar sus operaciones mediante el desarrollo de software, la integración de sistemas, la automatización de procesos y el aprovechamiento de la información.",

  approach:
    "Nuestro enfoque parte de comprender las necesidades del negocio para proponer soluciones prácticas, escalables y alineadas con sus prioridades operativas.",

  mission:
    "Diseñar e implementar soluciones tecnológicas prácticas y sostenibles que contribuyan a mejorar la eficiencia operativa de las organizaciones.",

  vision:
    "Consolidarnos como un aliado tecnológico para organizaciones que buscan modernizar sus operaciones y evolucionar digitalmente.",
};

export const companyPrinciples: CompanyPrinciple[] = [
  {
    id: "P01",
    title: "Orientación al negocio",
    description:
      "Comprendemos las necesidades operativas antes de definir una solución tecnológica.",
  },
  {
    id: "P02",
    title: "Claridad y colaboración",
    description:
      "Promovemos una comunicación clara sobre objetivos, alcance, actividades y entregables.",
  },
  {
    id: "P03",
    title: "Calidad técnica",
    description:
      "Consideramos las buenas prácticas de desarrollo, integración, documentación y validación.",
  },
  {
    id: "P04",
    title: "Evolución sostenible",
    description:
      "Priorizamos soluciones que puedan mantenerse, adaptarse y crecer con las necesidades de cada organización.",
  },
];
