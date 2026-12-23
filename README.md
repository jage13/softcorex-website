# SoftCorex Solutions

**Tecnología que transforma operaciones.**

![Version](https://img.shields.io/badge/version-1.1.0-blue)
![Astro](https://img.shields.io/badge/Astro-7.4.14-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-blue)
![Cloudflare](https://img.shields.io/badge/Hosting-Cloudflare_Workers-orange)
![Architecture](https://img.shields.io/badge/Architecture-Static_Web-green)

## 1. Descripción del proyecto

SoftCorex Solutions es una iniciativa de consultoría tecnológica orientada al desarrollo, integración, automatización y modernización de soluciones empresariales.

Este repositorio contiene el sitio web corporativo de la iniciativa, desarrollado bajo una arquitectura estática, modular y escalable, con énfasis en experiencia de usuario, mantenibilidad, seguridad, accesibilidad y eficiencia operativa.

La plataforma constituye el punto de entrada comercial para presentar servicios tecnológicos, explorar escenarios de aplicación y establecer contacto con potenciales clientes.

**Sitio web:** https://softcorex-website.softcorexsolutions.workers.dev

## 2. Objetivos

### Objetivo general

Desarrollar una plataforma web corporativa que permita posicionar los servicios tecnológicos de SoftCorex Solutions, facilitar la captación de oportunidades comerciales y establecer una base tecnológica para futuras soluciones empresariales.

### Objetivos específicos

- Presentar un catálogo estructurado de servicios tecnológicos.
- Comunicar propuestas de valor orientadas a necesidades empresariales.
- Facilitar la identificación de oportunidades de automatización y transformación digital.
- Implementar un canal de contacto comercial funcional.
- Garantizar una experiencia adaptable a dispositivos móviles y de escritorio.
- Incorporar prácticas de desarrollo seguro y protección de datos personales.
- Mantener una arquitectura modular que facilite el mantenimiento y la evolución.
- Implementar control de versiones y despliegue automatizado.
- Optimizar los costos de infraestructura durante las primeras etapas del proyecto.

## 3. Alcance funcional

### 3.1. Página principal

La página principal proporciona una presentación integral de la iniciativa mediante las siguientes secciones:

| Componente | Funcionalidad |
|---|---|
| Header | Identidad corporativa y navegación principal. |
| Hero | Presentación de la propuesta de valor y llamadas a la acción. |
| Servicios | Catálogo de soluciones tecnológicas. |
| Metodología | Descripción del proceso de atención e implementación. |
| Nosotros | Misión, visión y principios corporativos. |
| Contacto | Formulario de consultas comerciales. |
| Footer | Navegación complementaria e información legal. |

### 3.2. Catálogo de servicios

La plataforma presenta siete áreas de servicios tecnológicos:

| Código interno | Servicio |
|---|---|
| S01 | Desarrollo de soluciones empresariales |
| S02 | Integración de sistemas |
| S03 | Automatización de procesos |
| S04 | Datos, analítica y Business Intelligence |
| S05 | Bases de datos y gestión de información |
| S06 | Modernización y evolución tecnológica |
| S07 | Consultoría tecnológica |

Cada servicio dispone de una descripción, características principales, iconografía representativa y acceso a casos de uso relacionados.

Los identificadores internos permiten mantener la trazabilidad de los servicios sin introducir complejidad técnica innecesaria en la interfaz comercial.

### 3.3. Casos de uso interactivos

Los casos de uso permiten presentar escenarios ilustrativos de aplicación de los servicios tecnológicos.

Cada escenario contiene:

- Descripción de la necesidad empresarial.
- Identificación del desafío.
- Propuesta de solución tecnológica.
- Beneficios esperados para la organización.

La versión 1.1 incorpora siete casos de uso únicos, distribuidos mediante doce relaciones con los servicios disponibles.

La presentación se realiza mediante ventanas modales que permiten:

- Consultar uno o varios casos asociados a un servicio.
- Cambiar entre escenarios sin abandonar la sección.
- Cerrar el modal mediante controles de interfaz, teclado o interacción con el fondo.
- Restaurar el foco de navegación.
- Solicitar información comercial sobre el servicio seleccionado.
- Preseleccionar automáticamente el servicio en el formulario de contacto.

Los casos de uso representan escenarios demostrativos y no constituyen referencias de proyectos ejecutados para clientes reales.

### 3.4. Metodología de trabajo

La metodología propuesta comprende cinco etapas:

1. Diagnóstico.
2. Análisis.
3. Diseño.
4. Implementación.
5. Entrega.

Este enfoque permite comunicar un proceso estructurado de identificación de necesidades, diseño de soluciones, implementación y entrega de resultados.

### 3.5. Identidad corporativa

El sitio incorpora elementos de identidad institucional, incluyendo:

- Misión y visión.
- Orientación al negocio.
- Claridad y colaboración.
- Calidad técnica.
- Evolución sostenible.

La identidad visual utiliza una combinación de colores corporativos, tipografías, componentes reutilizables e iconografía consistente.

### 3.6. Formulario de contacto

El formulario permite gestionar consultas comerciales y solicitudes relacionadas con el tratamiento de datos personales.

**Información recopilada:**

| Campo | Condición |
|---|---|
| Nombre | Obligatorio |
| Empresa | Opcional |
| Correo electrónico | Obligatorio |
| Servicio de interés | Obligatorio |
| Mensaje | Obligatorio |
| Consentimiento de privacidad | Obligatorio |

El procesamiento se realiza mediante Formspree, evitando la necesidad de implementar un servidor de aplicaciones o una base de datos propia durante esta etapa.

El flujo incluye:

- Validación de campos obligatorios.
- Validación de longitud de entradas.
- Normalización de valores.
- Validación de correo electrónico.
- Verificación de servicios autorizados.
- Consentimiento explícito para el tratamiento de datos.
- Protección básica contra spam mediante honeypot.
- Prevención de solicitudes concurrentes desde la misma instancia del formulario.
- Control del tiempo máximo de espera.
- Gestión de errores de comunicación y respuestas HTTP.
- Notificaciones de procesamiento, éxito y error.
- Restablecimiento del formulario después de un envío satisfactorio.
- Prevención del envío convencional de información mediante URL cuando JavaScript no está disponible.

### 3.7. Privacidad y protección de datos

La plataforma dispone de un aviso de privacidad accesible desde:

- El formulario de contacto.
- El modal de privacidad.
- El pie de página.
- La ruta independiente `/privacidad/`.

El aviso documenta las finalidades del tratamiento, los datos recopilados, la participación de proveedores externos, los criterios de conservación y los mecanismos de solicitud relacionados con datos personales.

La gestión de conservación y eliminación de información se realiza mediante procedimientos operativos manuales.

## 4. Arquitectura tecnológica

La solución utiliza una arquitectura web estática, orientada a reducir la complejidad operativa y la superficie de exposición.

El contenido se genera durante la compilación y se distribuye mediante la infraestructura de Cloudflare.

No se dispone de un backend propio, base de datos, sistema de autenticación ni procesamiento dinámico de archivos aportados por usuarios.

### Diagrama de arquitectura

```mermaid
flowchart TD
    U[Usuario / Cliente potencial]
    CF[Cloudflare Workers]
    WEB[Sitio web estático]
    UI[Componentes Astro]
    DATA[Catálogo y contenido TypeScript]
    FORM[Formulario de contacto]
    VAL[Validaciones del cliente]
    FS[Formspree]
    MAIL[Correo corporativo]
    GIT[Repositorio GitHub]
    BUILD[Compilación y despliegue]

    U -->|HTTPS| CF
    CF --> WEB
    WEB --> UI
    UI --> DATA
    UI --> FORM
    FORM --> VAL
    VAL -->|HTTPS POST| FS
    FS --> MAIL
    GIT --> BUILD
    BUILD --> CF
```

### Principios arquitectónicos

- Separación de responsabilidades.
- Componentes reutilizables.
- Separación entre presentación y datos.
- Generación estática de contenido.
- Integración con servicios externos mediante HTTPS.
- Reducción de dependencias operativas.
- Evolución incremental.
- Mantenibilidad y simplicidad tecnológica.

## 5. Stack tecnológico

| Tecnología | Versión o modalidad | Propósito |
|---|---|---|
| Astro | 7.4.14 | Framework de desarrollo web |
| TypeScript | 6.0.3 | Tipado estático y lógica de aplicación |
| HTML5 | Estándar web | Estructura semántica |
| CSS3 | Estándar web | Diseño y adaptación responsive |
| JavaScript | ES Modules | Interactividad del navegador |
| Node.js | >=22.23.4 | Entorno de desarrollo y compilación |
| npm | Gestor de paquetes | Administración de dependencias |
| Git | Control de versiones | Trazabilidad de cambios |
| GitHub | Repositorio remoto | Gestión del código fuente |
| Cloudflare Workers | Hosting | Distribución del sitio |
| Formspree | Servicio externo | Procesamiento de formularios |
| Google Fonts | Servicio externo | Tipografías Inter y Manrope |
| Lighthouse | Herramienta de evaluación | Rendimiento, accesibilidad y SEO |
| Astro Sitemap | Integración | Generación de mapas del sitio |

## 6. Estructura del proyecto

```text
softcorex-website/
├── public/
│   ├── images/
│   │   ├── logos/
│   │   └── og/
│   ├── favicon.ico
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── forms/
│   │   │   └── PrivacyModal.astro
│   │   ├── layout/
│   │   │   ├── Header.astro
│   │   │   └── Footer.astro
│   │   ├── legal/
│   │   │   └── PrivacyContent.astro
│   │   ├── sections/
│   │   │   ├── Hero.astro
│   │   │   ├── Services.astro
│   │   │   ├── Process.astro
│   │   │   ├── About.astro
│   │   │   └── Contact.astro
│   │   └── ui/
│   │       ├── ServiceIcon.astro
│   │       ├── ProcessIcon.astro
│   │       ├── PrincipleIcon.astro
│   │       └── UseCaseModal.astro
│   ├── data/
│   │   ├── services.ts
│   │   ├── useCases.ts
│   │   ├── processSteps.ts
│   │   └── about.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── lib/
│   │   └── contact.ts
│   ├── pages/
│   │   ├── index.astro
│   │   └── privacidad/
│   │       └── index.astro
│   └── styles/
│       ├── tokens.css
│       └── global.css
├── astro.config.mjs
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

### Responsabilidades principales

| Directorio | Responsabilidad |
|---|---|
| `components/` | Componentes visuales y funcionales reutilizables. |
| `data/` | Definición estructurada del contenido corporativo. |
| `layouts/` | Estructura general, metadatos y configuración de páginas. |
| `lib/` | Lógica de validación e integración de servicios. |
| `pages/` | Definición de rutas públicas. |
| `styles/` | Variables de diseño y estilos globales. |
| `public/` | Recursos estáticos y archivos de posicionamiento. |

## 7. Diseño y experiencia de usuario

La interfaz utiliza un sistema visual centralizado mediante design tokens.

### Paleta corporativa

| Color | Código | Aplicación |
|---|---|---|
| Azul corporativo | `#102A43` | Identidad principal |
| Verde azulado | `#167D91` | Elementos secundarios |
| Turquesa | `#39C6BD` | Acentos visuales |
| Blanco frío | `#F3F7FA` | Fondos |
| Gris | `#6B7280` | Elementos complementarios |

### Tipografía

- Manrope: encabezados y elementos de identidad.
- Inter: contenido general e interfaz.

### Características UX/UI

- Diseño responsive.
- Navegación consistente.
- Iconografía contextual.
- Componentes visuales reutilizables.
- Modales nativos mediante HTML Dialog.
- Gestión del foco.
- Navegación mediante teclado.
- Compatibilidad con preferencias de movimiento reducido.
- Mensajes de validación en español.
- Integración entre catálogo, casos de uso y formulario comercial.

## 8. Seguridad de aplicaciones

El proyecto incorpora controles de seguridad proporcionales a su arquitectura y alcance funcional.

La evaluación utiliza como referencia principios de desarrollo seguro y controles aplicables de OWASP Top 10 y OWASP ASVS, sin constituir una certificación formal de cumplimiento.

### Controles implementados

| Área | Control |
|---|---|
| Validación de entradas | Restricciones de longitud, formato y valores autorizados. |
| XSS | Uso de mecanismos de asignación de texto que evitan interpretar contenido como HTML. |
| Integridad del DOM | Validación de referencias y servicios seleccionados. |
| Manipulación de parámetros | Validación adicional mediante TypeScript. |
| Spam | Honeypot y controles básicos del formulario. |
| Concurrencia | Prevención de solicitudes simultáneas desde la misma instancia. |
| Disponibilidad | Control del tiempo máximo de espera de solicitudes. |
| Manejo de errores | Mensajes controlados sin exposición innecesaria de detalles técnicos. |
| Privacidad | Consentimiento explícito y minimización de datos. |
| Comunicaciones | Disponibilidad de HTTPS y certificado TLS válido. |
| Repositorio | Revisión de archivos sensibles y patrones de credenciales. |
| Dependencias | Auditoría periódica mediante npm audit. |

### Evaluación de seguridad

Durante la preparación de V1.1 se realizaron actividades relacionadas con:

- Dependencias y cadena de suministro.
- Código fuente y secretos.
- Seguridad del formulario.
- Cross-Site Scripting.
- Manipulación del DOM.
- Recursos externos.
- Seguridad de navegación.
- Privacidad y protección de datos.
- Infraestructura y comunicaciones.
- Seguridad del repositorio.
- Evaluación de riesgos residuales.

Las validaciones implementadas en el navegador constituyen controles complementarios y no sustituyen la validación del lado servidor ni los controles del proveedor externo.

La gestión de riesgos sigue un criterio basado en severidad, exposición efectiva e impacto sobre la arquitectura.

## 9. SEO y posicionamiento

La plataforma incorpora mecanismos técnicos para facilitar su identificación e indexación por motores de búsqueda.

- Títulos y descripciones de páginas.
- URL canónica.
- Metadatos Open Graph.
- Metadatos para redes sociales.
- Imagen corporativa para enlaces compartidos.
- Favicon.
- Archivo robots.txt.
- Generación de sitemap.
- Integración de verificación con Google Search Console.
- Estructura semántica HTML.
- Directivas de indexación diferenciadas por página.

La implementación de estos mecanismos no garantiza posiciones específicas ni la indexación inmediata en motores de búsqueda.

## 10. Calidad y rendimiento

La estrategia de calidad contempla validaciones técnicas, funcionales, visuales y de seguridad.

### Actividades de validación

- Verificación estática de Astro y TypeScript.
- Compilación de producción.
- Pruebas funcionales del catálogo.
- Pruebas de apertura y cierre de modales.
- Pruebas de integración comercial.
- Validación del formulario.
- Simulación de respuestas HTTP y errores de comunicación.
- Pruebas de concurrencia y timeout.
- Pruebas responsive.
- Navegación mediante teclado.
- Revisión de accesibilidad.
- Evaluaciones Lighthouse.
- Auditoría de dependencias.
- Revisión de cambios mediante Git.

### Resultados de referencia Lighthouse

| Indicador | Escritorio | Móvil |
|---|---:|---:|
| Rendimiento | 96 | 78 |
| Accesibilidad | 97 | 97 |
| Buenas prácticas | 100 | 100 |
| SEO | 100 | 100 |

Los valores corresponden a mediciones realizadas durante la evaluación de V1.1. Pueden variar según el dispositivo, las condiciones de red y la versión desplegada.

La optimización adicional del rendimiento móvil permanece identificada como una oportunidad de mejora.

## 11. Instalación y ejecución local

### Requisitos

- Node.js compatible con la versión definida en `package.json`.
- npm.
- Git.
- Editor de código, preferentemente Visual Studio Code.

### Clonar el repositorio

```bash
git clone https://github.com/jage13/softcorex-website.git
cd softcorex-website
```

### Instalar dependencias

```bash
npm ci
```

Se recomienda utilizar `npm ci` para reproducir las versiones registradas en `package-lock.json`.

### Iniciar el entorno de desarrollo

```bash
npm run dev
```

Dirección local predeterminada:

```text
http://localhost:4321
```

### Validar el código

```bash
npx astro check
```

### Generar la compilación de producción

```bash
npm run build
```

Los archivos generados se almacenan en el directorio `dist/`.

### Visualizar la compilación

```bash
npm run preview
```

### Auditar dependencias

```bash
npm audit
```

Las actualizaciones de dependencias deben evaluarse antes de aplicarse, especialmente cuando impliquen cambios de versión mayor o modificaciones incompatibles.

## 12. Integraciones externas

### Formspree

Servicio utilizado para recibir y procesar las consultas generadas desde el formulario.

La integración se realiza mediante solicitudes HTTP POST con contenido JSON sobre HTTPS.

El identificador público del formulario no debe confundirse con una credencial privada de acceso al servicio.

Para reutilizar el proyecto en otro entorno, se deberá configurar un formulario propio y actualizar el endpoint correspondiente.

### Google Fonts

Proveedor de las tipografías utilizadas por la interfaz.

La aplicación dispone de fuentes alternativas definidas mediante CSS.

### Cloudflare Workers

Infraestructura utilizada para alojar y distribuir el sitio web.

La solución aprovecha las capacidades de distribución, caché y comunicaciones HTTPS disponibles en la plataforma.

## 13. Control de versiones

El proyecto utiliza Git y GitHub para administrar el ciclo de vida del código fuente.

### Estrategia de ramas

| Rama | Propósito |
|---|---|
| `main` | Código estable destinado a producción. |
| `feature/*` | Desarrollo de funcionalidades y mejoras. |
| `fix/*` | Correcciones específicas. |

### Convención de commits

Se utilizan convenciones descriptivas basadas en Conventional Commits.

| Prefijo | Propósito |
|---|---|
| `feat` | Nuevas funcionalidades |
| `fix` | Corrección de errores |
| `refactor` | Reestructuración del código |
| `docs` | Actualización de documentación |
| `chore` | Mantenimiento y configuración |
| `test` | Actividades relacionadas con pruebas |
| `style` | Ajustes de presentación o formato |

Ejemplos:

```text
feat: integrate multiple use cases across all services
refactor: remove standalone use cases section
fix(security): harden contact form submission and request handling
chore(release): prepare version 1.1.0
```

### Versionamiento

El proyecto utiliza un esquema basado en versionamiento semántico:

```text
MAJOR.MINOR.PATCH
```

- MAJOR: cambios incompatibles o evolución significativa.
- MINOR: nuevas funcionalidades compatibles.
- PATCH: correcciones y ajustes menores.

## 14. Integración y despliegue continuo

El repositorio se encuentra integrado con Cloudflare para automatizar el proceso de compilación y publicación.

```mermaid
flowchart LR
    DEV[Desarrollo local]
    TEST[Validaciones]
    COMMIT[Commit Git]
    BRANCH[Rama de desarrollo]
    MAIN[Integración a main]
    GH[GitHub]
    BUILD[Cloudflare Build]
    PROD[Producción]
    VERIFY[Validación productiva]

    DEV --> TEST
    TEST --> COMMIT
    COMMIT --> BRANCH
    BRANCH --> MAIN
    MAIN --> GH
    GH --> BUILD
    BUILD --> PROD
    PROD --> VERIFY
```

### Proceso de liberación

1. Desarrollo en una rama independiente.
2. Validación funcional y técnica.
3. Revisión de seguridad.
4. Consolidación de cambios.
5. Actualización de versión.
6. Integración a la rama principal.
7. Etiquetado de la versión.
8. Compilación y despliegue automatizado.
9. Validación del entorno productivo.

El despliegue automatizado se complementa con controles manuales de aceptación antes y después de la publicación.

## 15. Historial de versiones

### V1.0.0 — Versión inicial

- Implementación del sitio web corporativo.
- Identidad visual y sistema de diseño.
- Catálogo de siete servicios.
- Presentación de casos de uso.
- Metodología de trabajo.
- Información corporativa.
- Formulario integrado con Formspree.
- Aviso de privacidad.
- Configuración SEO.
- Diseño responsive.
- Integración GitHub y Cloudflare.
- Publicación inicial.

### V1.1.0 — Experiencia de usuario y seguridad

**Estado: preparada para liberación.**

Principales mejoras:

- Sustitución de identificadores visuales técnicos por iconografía contextual.
- Implementación de modales para casos de uso.
- Asociación de múltiples casos con los servicios.
- Integración directa entre casos de uso y formulario comercial.
- Preselección automática del servicio de interés.
- Eliminación de la sección independiente de casos de uso.
- Simplificación de la navegación.
- Homogeneización de iconografía.
- Correcciones de navegación desde la página de privacidad.
- Mejora de mensajes de consentimiento.
- Incorporación del código y descripción del servicio en las consultas.
- Fortalecimiento de validaciones del formulario.
- Prevención de exposición de información mediante URL.
- Control de concurrencia.
- Implementación de timeout.
- Fortalecimiento del manejo de errores.
- Actualización de dependencias.
- Evaluación de seguridad y privacidad.
- Pruebas de regresión funcional.
- Consolidación de riesgos residuales.

## 16. Limitaciones y alcance actual

La versión actual corresponde a una plataforma corporativa y comercial de presentación de servicios.

No incluye:

- Autenticación de usuarios.
- Administración de clientes.
- Panel administrativo.
- Base de datos propia.
- Gestión de proyectos.
- Procesamiento de pagos.
- Comercio electrónico.
- Backend empresarial propio.
- Almacenamiento de archivos de usuarios.
- Sistema CRM integrado.

Estas funcionalidades podrán incorporarse mediante proyectos independientes o futuras ampliaciones, según las necesidades comerciales y tecnológicas identificadas.

La disponibilidad del formulario depende del proveedor externo y de las condiciones del servicio contratado.

## 17. Roadmap

### V1.2 — Optimización y mantenimiento

- Optimización del rendimiento móvil.
- Revisión y actualización compatible de dependencias.
- Fortalecimiento de cabeceras HTTP.
- Evaluación de redirección obligatoria a HTTPS.
- Evaluación de HSTS y Content Security Policy.
- Evaluación del alojamiento local de tipografías.
- Fortalecimiento preventivo de operaciones del DOM.
- Automatización progresiva de controles de calidad y seguridad.
- Revisión de los controles operativos de privacidad.
- Evaluación de mecanismos adicionales de protección contra spam.

### Evolución tecnológica

Como parte de la estrategia de crecimiento de SoftCorex Solutions, se contempla el desarrollo progresivo de soluciones demostrativas y productos mínimos viables relacionados con:

- Aplicaciones empresariales.
- Integración de APIs y servicios.
- Automatización de procesos.
- Business Intelligence.
- Gestión documental.
- Seguridad de aplicaciones.
- Modernización tecnológica.

Estas iniciativas se desarrollarán de manera independiente o modular, priorizando su aplicabilidad empresarial, valor demostrativo y capacidad de evolución.

## 18. Mantenimiento

El mantenimiento del proyecto contempla:

- Revisión periódica de dependencias.
- Evaluación de riesgos tecnológicos.
- Control de cambios.
- Validaciones de compilación.
- Actualización de contenido corporativo.
- Verificación de servicios externos.
- Seguimiento del rendimiento y disponibilidad.
- Gestión de solicitudes relacionadas con privacidad.
- Actualización de documentación técnica.

Los cambios deberán implementarse mediante un proceso controlado, considerando su impacto funcional, técnico y de seguridad.

## 19. Autoría

**SoftCorex Solutions**

Proyecto de desarrollo y consultoría tecnológica orientado a la transformación de operaciones empresariales.

**Tecnología que transforma operaciones.**

---

Documentación correspondiente a la versión 1.1.0 del proyecto.

flowchart TD
    U[Cliente potencial] -->|HTTPS| CF[Cloudflare Workers]
    CF --> WEB[Sitio estático Astro]
    WEB --> UI[Componentes reutilizables]
    UI --> DATA[Catálogo TypeScript]
    UI --> FORM[Formulario]
    FORM --> VAL[Validaciones de seguridad]
    VAL -->|HTTPS POST| FS[Formspree]
    FS --> MAIL[Correo]
    GIT[GitHub] --> BUILD[Build y despliegue]
    BUILD --> CF