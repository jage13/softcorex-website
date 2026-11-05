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

export async function submitContactForm(
  endpoint: string,
  data: ContactFormData
): Promise<ContactResult> {
  if (data.website.trim()) {
    return {
      success: false,
      message: "No fue posible procesar la solicitud.",
    };
  }

  if (!data.consent) {
    return {
      success: false,
      message: "Debes autorizar el tratamiento de los datos.",
    };
  }

  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();

  if (name.length < 2 || name.length > 100) {
    return {
      success: false,
      message: "Ingresa un nombre válido.",
    };
  }

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return {
      success: false,
      message: "Ingresa un correo electrónico válido.",
    };
  }

  if (
    message.length < 20 ||
    message.length > 2000
  ) {
    return {
      success: false,
      message:
        "El mensaje debe contener entre 20 y 2000 caracteres.",
    };
  }

  if (!data.service.trim()) {
    return {
      success: false,
      message: "Selecciona un servicio de interés.",
    };
  }

  if (data.company.trim().length > 120) {
    return {
      success: false,
      message: "El nombre de la empresa es demasiado largo.",
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        name: data.name.trim(),
        company: data.company.trim(),
        email: data.email.trim(),
        service: data.service,
        message: data.message.trim(),
        consent: data.consent,
        _subject: "Nueva consulta - SoftCorex Solutions",
      }),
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
    return {
      success: false,
      message:
        "No fue posible establecer conexión. Revisa tu conexión e intenta nuevamente.",
    };
  }
}
