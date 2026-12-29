import { WHATSAPP_NUMBER } from "../CONSTANTS";

export const DEFAULT_WHATSAPP_MESSAGE =
    "Hola, quiero hablar sobre un proyecto para mi negocio.";

export type ContactService = {
    id: string;
    label: string;
    message: string;
};

const SERVICES: Record<string, Omit<ContactService, "id">> = {
    "desarrollo-pagina-web": {
        label: "Landing Page",
        message:
            "Hola, estoy interesado en el servicio de Landing Page de VINCODE.",
    },
    "tienda-online": {
        label: "tu tienda online",
        message:
            "Hola, estoy interesado en desarrollar una tienda online para mi negocio.",
    },
    "desarrollo-software-a-medida": {
        label: "software a medida",
        message:
            "Hola, estoy interesado en desarrollar un software a medida con VINCODE.",
    },
    "sistema-carteleria-digital": {
        label: "VIN DISPLAY",
        message: "Hola, estoy interesado en el servicio de VIN DISPLAY de VINCODE.",
    },
    "pagina-web-de-reservas": {
        label: "Página Web de Reservas",
        message:
            "Hola, estoy interesado en el servicio de Página Web de Reservas de VINCODE.",
    },
    "desarrollo-links-bio": {
        label: "Link Bio",
        message: "Hola, estoy interesado en el servicio de Link Bio de VINCODE.",
    },
    "diseno-tarjeta-de-presentacion": {
        label: "Tarjeta Digital",
        message:
            "Hola, estoy interesado en el servicio de Tarjeta Digital de VINCODE.",
    },
    "diseno-portafolio-profesional": {
        label: "Portafolio Profesional",
        message:
            "Hola, estoy interesado en el servicio de Portafolio Profesional de VINCODE.",
    },
    "setup-web-y-asesoria-seo": {
        label: "Setup Web",
        message: "Hola, estoy interesado en el servicio de Setup Web de VINCODE.",
    },
    "software-licenciado": {
        label: "Software Licenciado",
        message:
            "Hola, estoy interesado en el servicio de Software Licenciado de VINCODE.",
    },
    vinpos: {
        label: "VINPOS",
        message:
            "Hola, estoy interesado en VINPOS, el sistema de inventario, almacenes y punto de venta de VINCODE.",
    },
    "sistema-para-restaurante": {
        label: "VIN REST",
        message: "Hola, estoy interesado en el servicio de VIN REST de VINCODE.",
    },
    vincrm: {
        label: "VINCRM",
        message:
            "Hola, estoy interesado en VINCRM, el CRM WhatsApp con IA de VINCODE.",
    },
};

/** Slugs públicos alternos. Solo estos alias se aceptan además de las claves de SERVICES. */
const ALIASES: Record<string, string> = {
    "landing-page": "desarrollo-pagina-web",
    software: "desarrollo-software-a-medida",
    ecommerce: "tienda-online",
    "desarrollo-de-tiendas-online": "tienda-online",
    "creacion-paginas-web-e-commerce": "tienda-online",
    "custom-software": "desarrollo-software-a-medida",
    "vin-display": "sistema-carteleria-digital",
    "link-bio": "desarrollo-links-bio",
    "digital-card": "diseno-tarjeta-de-presentacion",
    portfolio: "diseno-portafolio-profesional",
    "setup-web": "setup-web-y-asesoria-seo",
    "technique-support": "software-licenciado",
    "sistema-de-inventario-y-punto-de-venta": "vinpos",
    "punto-de-venta": "vinpos",
    vincash: "vinpos",
    "vin-cash": "vinpos",
    "point-of-service": "vinpos",
    "vin-rest": "sistema-para-restaurante",
};

/** Texto exacto de la opción VINBOOK en el selector de `/soporte`. */
export const VINBOOK_SUPPORT_OPTION = "Vinbook - Sistema de Gestión de Reservas";

/**
 * Postventa. No entra en SERVICES: estos slugs no abren `/contacto`.
 * El orden es el del selector. `Otro` no tiene slug.
 */
const SUPPORT_SERVICES: Record<string, Omit<ContactService, "id">> = {
    "setup-web": {
        label: "Setup Web",
        message: "Hola, necesito ayuda con Setup Web.",
    },
    "landing-page": {
        label: "Landing Page - Pagina web",
        message: "Hola, necesito ayuda con Landing Page - Pagina web.",
    },
    "tarjeta-digital": {
        label: "Tarjeta Digital",
        message: "Hola, necesito ayuda con Tarjeta Digital.",
    },
    "link-bio": {
        label: "Link Bio",
        message: "Hola, necesito ayuda con Link Bio.",
    },
    portfolio: {
        label: "Portfolio Profesional",
        message: "Hola, necesito ayuda con Portfolio Profesional.",
    },
    vinbook: {
        label: VINBOOK_SUPPORT_OPTION,
        message:
            "Hola, necesito ayuda con VINBOOK, el sistema de gestión de reservas.",
    },
    "pagina-web-de-reservas": {
        label: "Página Web de Reservas",
        message: "Hola, necesito ayuda con Página Web de Reservas.",
    },
    "vin-display": {
        label: "VIN DISPLAY - Cartelería Digital",
        message: "Hola, necesito ayuda con VIN DISPLAY - Cartelería Digital.",
    },
    "software-a-medida": {
        label: "Software a Medida",
        message: "Hola, necesito ayuda con Software a Medida.",
    },
    "software-licenciado": {
        label: "Software Licenciado",
        message: "Hola, necesito ayuda con Software Licenciado.",
    },
};

/** Opciones del selector de `/soporte`, en el orden publicado. */
export const SUPPORT_FORM_OPTIONS: readonly string[] = [
    ...Object.values(SUPPORT_SERVICES).map((service) => service.label),
    "Otro",
];

function resolveListedService(
    raw: string | null | undefined,
    services: Record<string, Omit<ContactService, "id">>,
    aliases: Record<string, string>,
): ContactService | null {
    if (!raw) return null;

    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 64) return null;

    let value: string;
    try {
        value = decodeURIComponent(trimmed).toLowerCase();
    } catch {
        return null;
    }

    if (!/^[a-z0-9-]+$/.test(value)) return null;

    const id = services[value] ? value : aliases[value];
    const service = id ? services[id] : undefined;
    if (!id || !service) return null;

    return { id, label: service.label, message: service.message };
}

export function resolveContactService(
    raw: string | null | undefined,
): ContactService | null {
    return resolveListedService(raw, SERVICES, ALIASES);
}

export function resolveSupportService(
    raw: string | null | undefined,
): ContactService | null {
    return resolveListedService(raw, SUPPORT_SERVICES, {});
}

export function contactPath(slug?: string | null): string {
    const service = resolveContactService(slug);
    if (!service) return "/contacto";
    return `/contacto?servicio=${service.id}`;
}

export function supportPath(slug?: string | null): string {
    const service = resolveSupportService(slug);
    if (!service) return "/soporte";
    return `/soporte?servicio=${service.id}`;
}

export function whatsappUrl(message: string): string {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function packageWhatsAppUrl(packageName: string, serviceName?: string): string {
    const message = serviceName
        ? `Hola, estoy interesado en el paquete ${packageName} de ${serviceName} de VINCODE.`
        : `Hola, estoy interesado en el paquete ${packageName} de VINCODE.`;
    return whatsappUrl(message);
}
