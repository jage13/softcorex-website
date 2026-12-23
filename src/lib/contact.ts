import { services } from "../data/services";
const REQUEST_TIMEOUT_MS = 15_000;
export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  service: string;
  message: string;
  consent: boolean;
  website: string;
}

export interface ContactResult {
  success: boolean;
  message: string;
}

/**
 * Resuelve el código interno y la descripción
 * comercial del servicio seleccionado.
 */
function resolveServiceDescription(
  serviceId: string
): string | null {
  const code = serviceId.trim();

  // Servicios del catálogo corporativo

  const selectedService = services.find(
    (service) => service.id === code
  );

  if (selectedService) {
    return `${selectedService.id} — ${selectedService.title}`;
  }

  // Opciones especiales del formulario

  if (code === "privacidad") {
    return "PRIVACIDAD — Solicitud sobre datos personales";
  }

  if (code === "GENERAL") {
    return "GENERAL — Consulta general";
  }

  return null;
}

export async function submitContactForm(
  endpoint: string,
  data: ContactFormData
): Promise<ContactResult> {

  // Control antispam

  if (data.website.trim()) {
    return {
      success: false,
      message: "No fue posible procesar la solicitud.",
    };
  }

  // Validación del consentimiento

  if (!data.consent) {
    return {
      success: false,
      message:
        "Marca la casilla para autorizar el tratamiento de tus datos personales.",
    };
  }

  const name = data.name.trim();
  const company = data.company.trim();
  const email = data.email.trim();
  const message = data.message.trim();

  // Validación del nombre

  if (name.length < 2 || name.length > 100) {
    return {
      success: false,
      message: "Ingresa un nombre válido.",
    };
  }

  // Validación del correo electrónico

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return {
      success: false,
      message: "Ingresa un correo electrónico válido.",
    };
  }

  // Validación del mensaje

  if (message.length < 20 || message.length > 2000) {
    return {
      success: false,
      message:
        "El mensaje debe contener entre 20 y 2000 caracteres.",
    };
  }

  // Validación y resolución del servicio

  const serviceDescription = resolveServiceDescription(
    data.service
  );

  if (!serviceDescription) {
    return {
      success: false,
      message: "Selecciona un servicio de interés válido.",
    };
  }

  // Validación de la empresa

  if (company.length > 120) {
    return {
      success: false,
      message:
        "El nombre de la empresa es demasiado largo.",
    };
  }

  // Envío de la consulta

  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name,
        company,
        email,
        service: serviceDescription,
        message,
        consent: data.consent,
        _subject: "Nueva consulta - SoftCorex Solutions",
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        success: false,
        message:
          "No fue posible enviar tu consulta. Intenta nuevamente.",
      };
    }

    return {
      success: true,
      message:
        "Tu consulta fue enviada correctamente. Gracias por contactarnos.",
    };
  } catch {
    if (controller.signal.aborted) {
      return {
        success: false,
        message:
          "Se agotó el tiempo de espera. No pudimos confirmar el envío de tu consulta.",
      };
    }

    return {
      success: false,
      message:
        "No fue posible establecer conexión. Revisa tu conexión e intenta nuevamente.",
    };
  } finally {
    clearTimeout(timeoutId);
  }
}
