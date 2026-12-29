# Historial de cambios (landing y conversión)

Notas fechadas. No sustituyen [CONVERSION_UX.md](./CONVERSION_UX.md): ese archivo es la referencia vigente a partir de **octubre 2026**.

Si una regla de este historial choca con `CONVERSION_UX.md`, prevalece `CONVERSION_UX.md`.

---

## 2026-08-23 — Landing: hero estático, franja VINBOOK, precios home

### Hero

- Se eliminó el carrusel del hero (`LandingHeroCarousel`).
- El hero queda estático solo con VINCODE: fondo, overlay, mockup de módulos, tipografía y CTAs del slide original.
- Copy de referencia en esa fecha:
  - Eyebrow: Soluciones digitales para negocios
  - H1: Convertimos problemas de negocio en soluciones digitales
  - Primaria: `Hablemos de tu proyecto` → `/contacto`
  - Secundaria: `Ver proyectos` → `#proyectos`
- Archivo: `src/components/Landing/LandingHero.astro`

### Franja VINBOOK (debajo del hero)

- Bloque estático horizontal (no slide, no carrusel), extensión visual del hero.
- Copy de referencia: “Nuevo · VINBOOK”, agenda 24/7, CTA de producto.
- Mockup: reutiliza `VinbookHeroMockup` (compacto). En mobile el mockup se oculta (`hidden md:…`); texto y CTA siguen visibles.
- En esa fecha el CTA llegó a apuntar a `/vinbook`; **después** (ver octubre 2026) el destino vigente es la app externa. No reintroducir `/vinbook` sin alinear con `CONVERSION_UX.md`.

### Precios en home

- Home muestra **máximo 4** opciones en `HomePricingSection` (no los 7 paquetes anteriores).
- Visibles en home:
  1. Presencia Digital
  2. Lanzamiento Digital
  3. Presencia Pro
  4. Solución a medida (sin precio fijo → contacto / primaria)
- Ocultos solo en home (siguen existiendo en otras superficies si aplican): Presencia Digital Pro, Starter Digital, Negocio Digital, Creador de Contenido.
- No inventar precios ni borrar paquetes del resto del proyecto.

### Orden de home (desde esta fecha)

Hero → franja VINBOOK → confianza → problemas → soluciones → proyectos → proceso → servicios → clientes → precios → CTA final.

Ese orden se mantiene en la auditoría de octubre 2026.

### TypeScript / Astro check (misma ventana)

- Se añadió `@astrojs/check` + TypeScript 5.9.x.
- Script `pnpm check` → `astro check`.
- Ajustes de tipado mínimos; `src/others/` quedó fuera del typecheck por ser legacy no enrutado.

---

## 2026-10-03 — Conversión UX (fuente de verdad actual)

- Se documentó y alineó el funnel en [CONVERSION_UX.md](./CONVERSION_UX.md).
- Primaria única: `Hablemos de tu proyecto` → `/contacto`.
- VINBOOK: un solo CTA de producto hacia `https://vinbook.vincode.dev` (texto vigente en sitio: `Empezar ahora`; no `/vinbook` intermedia).
- Contacto e identidad pública unificados vía `src/CONSTANTS.ts` (teléfono, WhatsApp, correo).
- Cualquier cambio comercial nuevo debe partir de ese documento, no de las notas de agosto.

---

## 2026-10-03 — Pricing: Software Licenciado (plan Básico)

- Precio del plan **Básico** de Software Licenciado / Instalación de Software: **S/ 49** (antes S/ 119).
- `originalPrice` se mantiene en S/ 160; etiqueta de descuento sigue siendo referencial (`Depende del software`).
- Archivos:
  - `src/content/servicios/software-licenciado.md` (ES, fuente de la ficha)
  - `src/content/services/technique-support.md` (EN, alineado)
- No afecta paquetes de home ni el funnel primario de [CONVERSION_UX.md](./CONVERSION_UX.md); el cierre del paquete sigue siendo WhatsApp con el nombre del plan.

---

## 2026-10-04 — Páginas legales

Páginas informativas. No entran al funnel de [CONVERSION_UX.md](./CONVERSION_UX.md): no cambian `/contacto`, la primaria, WhatsApp, precios, VINBOOK ni el header.

### Rutas

- `/politica-de-privacidad` — `src/pages/politica-de-privacidad/index.astro`
- `/terminos-y-condiciones` — `src/pages/terminos-y-condiciones/index.astro`
- Plantilla compartida: `src/components/Legal/LegalDocument.astro`
- SEO por `MainLayout` (canonical, `index, follow`). `robots.txt` las permite. El sitemap las incluye.

### Footer

En `FooterComponent.astro`, debajo del copyright, sin rediseño:

`Política de privacidad · Términos y condiciones`

### Titular publicado

- Titular: Bryan Vivanco Silva
- RUC: 1072865225
- Domicilio: Piura, Perú
- Contacto: los de `src/CONSTANTS.ts` (`vincodedev@gmail.com`, `+51 986966477`)

No hay cláusula de fuero. La legislación aplicable queda como la de la República del Perú. El sitio no publica pagos, reembolsos, plazos de conservación ni banner de cookies: el texto legal no los inventa.

---

## 2026-10-04 — VINCRM y conocimiento de Vini

Ficha comercial nueva. No es VINBOOK ni la Página Web de Reservas. No publica precio. El funnel primario no cambia: sigue siendo `Hablemos de tu proyecto` → `/contacto`. La excepción de precio está en [CONVERSION_UX.md](./CONVERSION_UX.md).

### Ruta y archivos

- URL: `/servicios/vincrm-crm-whatsapp-con-ia`
- Ficha: `src/content/servicios/vincrm-crm-whatsapp-con-ia.md` (categoría `software`, id 13)
- Presentación propia: `src/components/Services/VincrmServicePage.astro`, ramificada en `src/pages/servicios/[id].astro` cuando el slug es `vincrm-crm-whatsapp-con-ia`
- No usa `ServicePageTemplate`: esa plantilla exige paquetes con precio numérico y un `Ver precios` hacia `#pricing`
- Schema sin `Offer` y sin `priceCurrency` (`pricing` no se pasa)
- Alias de contacto: `vincrm` en `src/data/contactContext.ts`
- Mensaje de WhatsApp: `Hola, estoy interesado en VINCRM, el CRM WhatsApp con IA de VINCODE.`

No existen `/servicios/vincrm` ni `/vincrm-crm-whatsapp-con-ia`.

### Qué dice la ficha

- CRM de WhatsApp: bandeja, pipeline, agenda y agente de IA que responde, califica y ayuda a agendar.
- El negocio conecta su propio número de WhatsApp Business. VINCRM no entrega un número.
- El costo de la IA no está incluido: se paga en la cuenta de OpenRouter del negocio.
- El costo de los mensajes de Meta o WhatsApp no está incluido: lo paga el negocio.
- No hay alta, checkout ni onboarding en este sitio.

### CTAs

- Hero y cierre: `Hablemos de tu proyecto` → `/contacto?servicio=vincrm`
- Bloque de precio: botón `Consultar por precio` → el mismo destino. No hay monto ni `S/`.
- Home: la tarjeta destacada usa el slug completo, así el enlace es `/servicios/vincrm-crm-whatsapp-con-ia`. Archivo: `src/components/Landing/LandingServices.astro`.
- El footer no se modificó. VINCRM no se metió a la fuerza en esa lista.

### Vini

`docs/VINI.md` es el texto para pegar en el panel del CRM. En esta fecha se añadió VINCRM a instrucciones, agrupación de sistemas, siguiente paso, pase a una persona, tres preguntas (chats perdidos, costos de IA y mensajes, precio), cómo elegir, precios y contacto.

Hechos que el agente debe repetir: sin precio publicado; siguiente paso `https://www.vincode.dev/contacto?servicio=vincrm`; ficha `https://www.vincode.dev/servicios/vincrm-crm-whatsapp-con-ia`; número propio; OpenRouter y Meta los paga el negocio; no mandar ese caso a `https://vinbook.vincode.dev`.

La sección “Pendientes de confirmación” de `VINI.md` no se pega al conocimiento que ve el cliente.

---

## 2026-10-09 — Logo e isotipo

El wordmark de texto `Vin<0de` deja de ser la marca en pantalla. Los archivos quedan en `public/brand/`. El enlace del logo va a `/` y no es un CTA.

- Navbar, fondo claro: `public/brand/logo.png` en `src/components/Header/Header.tsx`
- Footer y menú móvil, fondo oscuro: `public/brand/logo-light.png` (mismo lockup, palabra en blanco) en `src/components/Footer/FooterComponent.astro` y `src/components/Header/MobileNav.tsx`
- Favicon: isotipo `public/brand/isotipo.png`, servido como `favicon.ico`, `favicon-32.png`, `favicon-192.png`, `apple-touch-icon.png` y `favicon.svg`. Los enlaces están en `src/layouts/MainLayout.astro`
- `Organization.logo` en `src/pages/index.astro` y en `src/components/Schema/ServiceSchema.astro` apunta a `https://www.vincode.dev/brand/logo.png`
- `public/vincode-icon.ico` sigue existiendo con el isotipo nuevo, por si algo externo aún pide esa ruta. El `<head>` ya no lo usa.

La regla vigente de navegación (el logo no compite con la primaria) está en [CONVERSION_UX.md](./CONVERSION_UX.md). Dónde viven los archivos, en `AGENTS.md`.

---

## 2026-10-09 — Botón flotante de WhatsApp

Acceso fijo para escribir por WhatsApp sin bajar al footer. No cambia la primaria ni el cierre de paquetes.

- Componente: `src/components/WhatsAppFloat/WhatsAppFloat.astro`, montado en `src/layouts/MainLayout.astro`.
- Destino: `whatsappUrl(DEFAULT_WHATSAPP_MESSAGE)` → `https://wa.me/51986966477` con el texto `Hola, quiero hablar sobre un proyecto para mi negocio.`
- Número: `WHATSAPP_NUMBER` en `src/CONSTANTS.ts`. Enlace `<a target="_blank">`, sin `window.open`.
- Posición: abajo a la derecha, `z-index: 45`. El header queda en `z-50` y el menú móvil en `z-10000`, así el botón no cubre `Hablemos de tu proyecto`.
- `/politica-de-privacidad` nombra ese botón como otro enlace externo de WhatsApp, con el mismo mensaje general. No entra al funnel.

---

## 2026-10-09 — Carrusel de proyectos en mobile

En home, bajo `md`, `LandingProjectsCarousel` ya rotaba solo y con los puntos. Ahora también se pasa arrastrando la tarjeta, con dedo o con mouse.

- Archivo: `src/components/Landing/LandingProjectsCarousel.tsx`.
- Un desplazamiento horizontal de al menos 48px cambia de caso. Un gesto vertical sigue haciendo scroll de la página.
- El clic en el CTA del caso (`Explorar VINBOOK`, `Conocer VIN DISPLAY`, `Ver proyecto`) se conserva si no hubo deslizamiento.
- Desde `md` los casos siguen apilados en `LandingFeaturedProjects.astro`. No hay carrusel ahí.
- No cambia la primaria ni `Ver todos los proyectos` → `/nuestros-proyectos`.

---

## 2026-10-18 — Ficha VINCRM, relato y conversión

La página sigue en `/servicios/vincrm-crm-whatsapp-con-ia` y en `VincrmServicePage.astro`. No usa `ServicePageTemplate`. El slug, el título `VINCRM | CRM WhatsApp con IA | VINCODE` y el schema de servicio sin `Offer` se mantienen.

### Qué cambió en la página

- Hero con mockup HTML/CSS de un chat de ejemplo (centro de masajes) y una tarjeta que se mueve en el pipeline. En móvil el mockup va debajo del texto. Hay un solo `h1`.
- El problema pasa de seis tarjetas a tres fugas: fuera de horario, respuesta que no avanza, lead sin seguimiento. Sin cifras.
- Bloque de ejemplo «Así se ve en un centro de masajes y estética», marcado como ejemplo, de la consulta a la cita.
- «Agente de IA», «Beneficios» y «Cómo funciona» quedan en un solo bloque «Cómo trabaja», de cuatro pasos. El límite «La IA atiende, filtra y agenda; tu equipo cierra» se dice una vez.
- «VINCRM no te asigna un número» queda solo en la FAQ.
- Precio: título `Precio según tu operación`. Sin monto y sin «desde». Incluye bandeja, pipeline, agenda y agente. Depende del volumen, de los usuarios y de la configuración. No incluye OpenRouter ni los mensajes de Meta.

### CTAs

- Siguen `Hablemos de tu proyecto` (hero y cierre) y `Consultar por precio` (bloque de precio), ambos a `/contacto?servicio=vincrm`.
- `Pruébalo en WhatsApp` no se publica. No hay número de demo. No se usa `WHATSAPP_NUMBER`. El hueco está en `VINCRM_DEMO_NUMBER` dentro de `VincrmServicePage.astro`.

### FAQ y schema

- La ficha Markdown conserva las tres preguntas (OpenRouter, Meta, número propio).
- No se publicaron las cuatro preguntas nuevas: tiempo de puesta en marcha, app de WhatsApp en el celular, toma de la conversación por el equipo, y qué pasa si la IA no sabe. Faltan las respuestas.
- `[id].astro` emite `FAQPage` solo para este slug, además del `Service` sin `Offer`.

### Pendiente de confirmar

- Número de demo con código de país.
- Si «incluye» del precio es exactamente bandeja, pipeline, agenda y agente.
- Plazo de respuesta al escribir (no se publicó «24 h»).
- Monto «desde», si llega a existir.
- Respuestas de las cuatro FAQ nuevas.

---

## 2026-10-18 — Mockup animado de VINBOOK en la home

La franja sigue debajo del hero. El CTA sigue siendo `Empezar ahora` → `https://vinbook.vincode.dev`. El mockup no reserva y no sustituye ese CTA.

- Archivo: `src/components/Landing/VinbookHeroMockup.tsx`. Isla `client:visible` en `LandingHero.astro`.
- Recorre solo Corte, Ana R., día 18, 12:00 PM y Continuar, y muestra `¡Reserva confirmada!`. El ciclo se repite mientras la tarjeta está en pantalla.
- Arranca sin selección. Especialistas, calendario y horarios ocupan su alto ocultos, con el aviso encima. La altura de la tarjeta no salta.
- Un clic en el mockup detiene el recorrido y lo deja manual. `Nueva reserva` también lo para.
- Con `prefers-reduced-motion: reduce` se ve la selección completa y no hay puntero.
- Sigue oculto bajo `md`. La tarjeta conserva su tamaño y sus dos columnas desde `md`. No se ensanchó la columna del mockup.
- Estructura de la tarjeta y recorrido: [widget-demo-animacion.md](./widget-demo-animacion.md). Los especialistas no llevan círculo de foto. Los días no llevan anillo; el círculo azul es solo el día elegido.

---

## 2026-10-18 — Datos confirmados de VINCRM

Cierra los pendientes de la nota anterior, salvo el número de demo. No hay monto ni `Offer`. La primaria no cambia.

- Número de demo: sigue sin existir. `Pruébalo en WhatsApp` no se publica. `VINCRM_DEMO_NUMBER` queda en `null`.
- Al escribir: `Te respondemos en 24 h hábiles`. Está en el bloque de precio y en el cierre.
- No hay «desde» en soles. La frase publicada es `El precio depende de cuántos chats recibes y cuántas personas atienden. Cuéntanos y te lo damos en menos de 24 horas hábiles.`.
- El paquete incluye la bandeja, el pipeline, la agenda y la configuración del agente.
- El límite del agente queda así: tú defines en qué casos te pasa la conversación. No dice que la pase siempre que no sepa.
- La ficha `vincrm-crm-whatsapp-con-ia.md` suma cuatro FAQ: tiempo de puesta en marcha (conectar el número toma unos 5 minutos; el total depende de los datos del negocio), la app de WhatsApp no convive con el mismo número, hasta 2 personas además de ti, y qué hace el agente cuando no sabe. `FAQPage` las incluye porque salen de `faqData`.

---

## 2026-10-22 — Incidencia: vulnerabilidades de dependencias y correo

No cambia el funnel, los CTAs ni los precios. El sitio sigue en salida estática con el adapter de Vercel.

### Qué se encontró

`pnpm audit` del 2026-10-22, con Astro `5.16.6`: 2 críticas, 34 altas, 24 moderadas y 6 bajas (66 avisos, 584 dependencias).

Las que obligaban a salir de Astro 5:

- Crítica `GHSA-26w7-cxv4-gfx2`: ejecución remota si el servicio de imágenes de Astro (Sharp / libheif) optimiza un AVIF no confiable. Parche en Astro `>=7.2.8`.
- Alta `GHSA-2pvr-wf23-7pc7`: SSRF por el header `Host` al pedir la página de error prerenderizada. Parche en Astro `>=6.4.6`.
- Alta `GHSA-8hv8-536x-4wqp`: XSS reflejado por el nombre de slot sin escapar en islas `client:*`. Parche en Astro `>=6.3.3`.
- Moderada `GHSA-mr6q-rp88-fx84`: `@astrojs/vercel` reescribe la ruta con `x-astro-path` o `x_astro_path` sin autenticación. Parche en `@astrojs/vercel` `>=10.0.2`.
- El resto de altas y moderadas de Astro (XSS en spread, view transitions, `<script>` / `<style>`, bypass de `base`) solo están parcheadas en Astro 6 o 7. El piso que cubre todas es Astro `>=7.3.2`.

El mismo audit arrastraba altas en dependencias del framework (`devalue`, `vite`, `sharp`, `js-yaml`, `postcss`, `svgo`, `brace-expansion`, `nanoid`, `smol-toml`, `browserslist`). Subir Astro las saca.

En el código propio, aparte del audit:

- `/api/contact` y `/api/support` interpolaban nombre, correo, teléfono, empresa, servicio y mensaje en el HTML del correo sin escapar.
- Astro 6+ inlinea `import.meta.env` en el build. `RESEND_API_KEY` no puede leerse así: en Vercel la clave existe en runtime, no hace falta hornearla en el bundle.
- `new Resend(undefined)` lanza al cargar el módulo. Sin clave, la ruta devolvía un HTML de error de Vite en lugar del JSON `500`.

### Resolución

- Astro `7.4.2`, `@astrojs/react` `7.1.1`, `@astrojs/vercel` `11.0.16`, `@astrojs/sitemap` `3.7.4`, `@astrojs/check` `0.9.12`, `@astrojs/ts-plugin` `1.10.12`.
- Tailwind `4.3.3` y `@tailwindcss/vite` `4.3.3`, porque Astro 7 usa Vite 8 y el plugin `4.1.18` no declara ese peer.
- Node `>=22.12.0` en `engines` de `package.json`. Astro 7 no corre en Node 18 ni 20.
- Adapter: `import vercel from '@astrojs/vercel'`. El entrypoint `@astrojs/vercel/serverless` ya no existe.
- `compressHTML: true` en `astro.config.mjs`. Astro 7 comprime espacios como JSX; esta opción deja la compresión anterior.
- Colecciones en el content layer. `src/content/config.ts` pasa a `src/content.config.ts`, con `glob` sobre `src/content/servicios` y `src/content/services`. El segmento de URL es `entry.id` (nombre de archivo, sin extensión). Las rutas publicadas no cambian.
- `src/lib/escapeHtml.ts` escapa el HTML del correo, aplana saltos de línea en el asunto y en `mailto:` / `tel:`, y escribe el JSON-LD sin un cierre `</script>`.
- Las APIs leen `process.env.RESEND_API_KEY` dentro del `POST` y solo construyen `Resend` si la clave existe. La respuesta de error sigue siendo `{ success: false, error }`, sin `details` ni el cuerpo de Resend.
- `pnpm.overrides`: `tar@7.5.22` (venía `7.5.13` por `@vercel/nft` → `@mapbox/node-pre-gyp`; incluye la crítica `GHSA-23hp-3jrh-7fpw`), `fast-uri@3.1.9` (solo en el language server de `@astrojs/check`) y `source-map-js@1.2.2` (había copias en `1.2.1`).

### Cierre

`pnpm audit` después de los overrides: sin avisos.

`pnpm check`: 0 errores. Siguen hints de variables sin usar que ya estaban. `pnpm build` generó las mismas rutas de fichas, incluida `/servicios/vincrm-crm-whatsapp-con-ia`.

En local se abrieron `/`, `/servicios`, `/servicios/vincrm-crm-whatsapp-con-ia` y la pestaña de correo de `/contacto`. `POST /api/contact` sin campos responde `400`. Con campos y sin `RESEND_API_KEY` responde `500` en JSON. No se envió un correo real.

En Vercel el runtime tiene que ser Node `22.12` o superior. Si el proyecto sigue fijado en Node 20, el deploy falla aunque `engines` ya lo declare.

---

## 2026-10-22 — Soporte de VINBOOK con `?servicio=`

`/soporte` sigue siendo postventa. El footer no cambia: va a `/soporte` sin query.

Primero se aceptó solo `vinbook`: selector `Vinbook - Sistema de Gestión de Reservas` y mensaje `Hola, necesito ayuda con VINBOOK, el sistema de gestión de reservas.`.

El mismo día se registró el resto del selector, salvo `Otro`. El mensaje de VINBOOK no cambia. Las demás opciones usan `Hola, necesito ayuda con {opción}.`.

| Slug | Opción |
| --- | --- |
| `setup-web` | Setup Web |
| `landing-page` | Landing Page - Pagina web |
| `tarjeta-digital` | Tarjeta Digital |
| `link-bio` | Link Bio |
| `portfolio` | Portfolio Profesional |
| `vinbook` | Vinbook - Sistema de Gestión de Reservas |
| `pagina-web-de-reservas` | Página Web de Reservas |
| `vin-display` | VIN DISPLAY - Cartelería Digital |
| `software-a-medida` | Software a Medida |
| `software-licenciado` | Software Licenciado |

Un slug de `/contacto` sigue sin rellenar soporte, y estos slugs no abren `/contacto`. El footer sigue en `/soporte`. El enlace de cada app es `https://www.vincode.dev/soporte?servicio={slug}`. Esas apps no viven en este repositorio.

Archivos: `src/data/contactContext.ts` (`resolveSupportService`, `supportPath`, `SUPPORT_FORM_OPTIONS`), `src/components/SupportForm/SupportForm.tsx`. Vigente en [CONVERSION_UX.md](./CONVERSION_UX.md). El siguiente paso que repite Vini está en [VINI.md](./VINI.md).

---

## 2026-10-25 — Popup de VINBOOK a los 5 segundos

Invitación de producto sobre las páginas que usan `MainLayout`. No sustituye `Hablemos de tu proyecto` ni la franja de la home.

- Aparece a los 5 segundos de la primera página elegible de la pestaña.
- Cerrar, Escape, el fondo o cualquiera de los dos CTA lo deja cerrado el resto de esa pestaña (`sessionStorage`, clave `vincode-vinbook-popup`).
- No se abre en `/contacto`, `/soporte`, `/politica-de-privacidad`, `/terminos-y-condiciones` ni en `/servicios/vincrm-crm-whatsapp-con-ia`.
- `Empezar gratis` → `https://vinbook.vincode.dev/admin/login` (pestaña nueva).
- `Ver funciones` → `https://vinbook.vincode.dev/#funciones` (pestaña nueva).
- La franja sigue diciendo `Empezar ahora` y sigue yendo a `https://vinbook.vincode.dev`. El caso destacado sigue en `Explorar VINBOOK`.
- Tarjeta vertical, fondo `#f1f1f1` (gris de sección de la home) y borde `#d1d5db`. Wordmark oficial en `public/vinbook/logo-vinbook.svg`. Tipografía del popup: Cormorant Garamond 500 en el titular e Inter en el resto (`public/fonts/`). El mockup de la franja entra en versión `preview`, chico (`zoom: 0.62`) y en dos columnas, dentro de la tarjeta. Cada columna lleva `p-8` para que el contenido no quede contra el borde del widget. Ahí no hay recorrido: queda fijo en Corte, Ana R., 18 jul y 12:00 PM, y el botón dice `Reservar`. La franja no usa `preview` y conserva el recorrido y `Continuar →`.
- `z-index: 80`, entre el header (`z-50`) y el menú móvil (`z-10000`). Tapa el WhatsApp mientras está abierto.

Archivo: `src/components/VinbookPopup/VinbookPopup.astro`, montado en `src/layouts/MainLayout.astro`. URLs en `VINBOOK_SIGNUP_URL` y `VINBOOK_FEATURES_URL` (`src/CONSTANTS.ts`). Vigente en [CONVERSION_UX.md](./CONVERSION_UX.md). El siguiente paso que repite Vini está en [VINI.md](./VINI.md).

---

## 2026-11-14 — Tienda Online publicada

Reemplaza la ficha `creacion-paginas-web-e-commerce`, que estaba como Próximamente, con un proyecto de ejemplo y un plazo de 15 a 30 días que no se publican más. La primera versión no tenía precio ni cubría el redirect con barra final: lo resuelve la nota siguiente.

- Ficha: `src/content/servicios/desarrollo-de-tiendas-online.md`, `available: true`, categoría `web`. Ruta `/servicios/desarrollo-de-tiendas-online`.
- Title `Desarrollo de Tiendas Online y Ecommerce | VINCODE` y description propios, con los campos opcionales `seoTitle` y `seoDescription` de la colección `servicios` (`src/content.config.ts`). Sin ellos, la ficha sigue usando `{title} | VINCODE` y `cardDescription`.
- Primaria `Hablemos de tu proyecto` → `/contacto?servicio=tienda-online`. Mensaje: `Hola, estoy interesado en desarrollar una tienda online para mi negocio.`. Alias que resuelven a `tienda-online`: `desarrollo-de-tiendas-online`, `ecommerce` y `creacion-paginas-web-e-commerce`.
- `ServicePageTemplate` oculta `Ver Precios` en cualquier ficha sin `pricing` (en esa fecha VIN CASH y VIN REST; VIN CASH pasó a VINPOS el 2026-12-29).
- `projects: []` a propósito: CATQUIZ y EUFORIA entran cuando haya capturas, URLs y permiso para publicarlos. Sin proyectos, la galería no se renderiza.
- `/servicios/creacion-paginas-web-e-commerce` → 301 a la ficha nueva (`redirects` en `astro.config.mjs`). La variante con barra final se cubrió después (nota siguiente).
- `public/robots.txt`: se quitó el `Disallow` del slug viejo (para que se lea el 301) y se añadió el `Allow` de la ficha nueva.

Vigente en [CONVERSION_UX.md](./CONVERSION_UX.md). Lo que repite Vini está en [VINI.md](./VINI.md).

---

## 2026-11-14 — Tienda Emprende, sitemap y redirección

Segundo cambio del mismo día sobre la ficha de Tienda Online. Corrige la nota anterior: la ficha ya tiene precio publicado.

- Paquete `Tienda Emprende` en `src/content/servicios/desarrollo-de-tiendas-online.md`: `S/ 549` de setup (pago único) y `S/ 59/mes` de alojamiento y mantenimiento. Sin pagos en línea; las pasarelas se cotizan aparte. Nombre mostrado `Tienda Emprende` (sin `— VINCODE`, para que el mensaje de WhatsApp no repita la marca).
- Schema de `pricing` ampliado sin romper fichas existentes: `originalPrice` y `discount` pasan a opcionales; nuevos opcionales `priceLabel`, `recurringPrice` y `recurringLabel`. `PricingSection.astro` oculta el «Antes» y el descuento cuando faltan y muestra `+ S/ {recurringPrice}/mes` bajo el precio único.
- `ServiceSchema.astro` omite del JSON-LD los paquetes con `recurringPrice`: un `Offer` con un único `price` los representaría mal.
- `robots.txt` declara `https://www.vincode.dev/sitemap-index.xml`, que es el archivo que genera `@astrojs/sitemap`. `/sitemap.xml` no existe como archivo; la regla de `vercel.json` que lo reescribe a `sitemap-0.xml` no aparece en la config local del adapter; su efecto en producción se comprobó después (nota del 2026-11-15).
- `vercel.json` suma un redirect 301 de `/servicios/creacion-paginas-web-e-commerce/` (con barra final) a la ficha nueva. Astro no admite declarar las dos variantes en `redirects` (las trata como la misma ruta). La variante sin barra sigue en `astro.config.mjs`.

Vigente en [CONVERSION_UX.md](./CONVERSION_UX.md). Lo que repite Vini está en [VINI.md](./VINI.md).

---

## 2026-11-15 — Node.js 24, producción y pendientes

Estado tras publicar Tienda Online. Los hechos de verificación vienen del responsable del proyecto salvo que se diga lo contrario.

**Node.js y Vercel**

- `package.json` fija `engines.node` en `24.x` (commit `c8a43e4`, antes `>=22.12.0`). El rango abierto dejaba a Vercel usar Node 26.x. Validado en local con Node 24.16.0 (`pnpm check` y `pnpm build`). Vercel reconoció el cambio a 24.x y completó build y deployment de ese commit.
- `@astrojs/vercel` 11.0.16 solo conoce Node 18, 20 y 22. Con un build en Node 24 avisa `not supported by Vercel Serverless Functions` y escribe `"runtime": "nodejs22.x"` en `.vercel/output/functions/*/.vc-config.json`. Compilación en 24, funciones (`/api/contact`, `/api/support`, `/soporte`) en 22. Verificado localmente en los artefactos; no se probaron las funciones en producción.

**Sitemap y redirecciones (verificado en producción por HTTP)**

- `/sitemap-index.xml` y `/sitemap.xml` responden 200. `robots.txt` declara `sitemap-index.xml`.
- `/servicios/creacion-paginas-web-e-commerce` y la misma con barra final responden 301 hacia `/servicios/desarrollo-de-tiendas-online`. Solo se comprobó la primera respuesta, no la cadena completa ni el estado final del destino (`curl -L`).
- Ubicación de las reglas: sin barra en `astro.config.mjs`; con barra y la reescritura de `/sitemap.xml` en `vercel.json`. Esas dos no aparecen en `.vercel/output/config.json` local, pero producción las aplica.

**Pendientes vigentes**

- Revisión visual de la ficha de Tienda Online en escritorio y móvil (nunca se hizo con navegador).
- Prueba real del formulario de `/contacto` y de los endpoints `/api/contact`, `/api/support` y `/soporte` en producción, ahora con runtime Node 22.
- Los `<h2>` de subtítulo y descripción de `ServicePageTemplate.astro` van antes del `<h1>` en todas las fichas. Corrección propuesta: pasarlos a `<p>` con las mismas clases, tras revisar estilos globales de `h2`.
- El footer toma los cinco primeros servicios disponibles (`slice(0, 5)`); la lista cambia al publicar un servicio. Ver [CONVERSION_UX.md](./CONVERSION_UX.md).
- Los servicios destacados de la home son una lista fija (`featuredSlugs` en `LandingServices.astro`); Tienda Online no está incluida. Es decisión comercial.
- CATQUIZ no está publicado en la ficha de Tienda Online hasta tener capturas, URL y permiso. EUFORIA se publicó el 2026-11-22 (ver nota de ese día).

Vigente en [AGENTS.md](../AGENTS.md) (Node, runtime, sitemap y redirects) y [CONVERSION_UX.md](./CONVERSION_UX.md).

---

## 2026-11-22 — Proyectos realizados con enlace al sitio real

- EUFORIA Makeup Store publicado en `/servicios/desarrollo-de-tiendas-online` con autorización del responsable del proyecto. URL `https://euforiamakeup-store.vincode.dev/` (desde 2026-11-26; `vercel.app` redirige a ese dominio). Botón `Ver tienda online`.
- Capturas reales del sitio, tomadas con Chrome headless el 2026-11-22: `public/services-imgs/euforia-desktop` (catálogo, 1440×1152) y `euforia-mobile` (inicio y catálogo a 390×844, dos teléfonos sobre `#f1f1f1`). `.webp` de 960px para la miniatura y `.png` para el visor, misma proporción 1.25 que `data-pswp-width/height` de `Gallery.tsx`.
- Schema de `projects` (`src/content.config.ts`): `url` (URL válida y solo `https://`) y `ctaLabel`, ambos opcionales. El texto del botón sale de una sola función en el template, así que el texto visible y el `aria-label` no pueden quedar distintos. Las fichas EN no se tocaron.
- Botón `Ver proyecto` con las URLs que ya estaban en `projects` de `src/CONSTANTS.ts`: portafolio (`https://heybryan.net/`), Link Bio (`https://bio.catquiz.pe`), tarjeta digital (`https://card.catquiz.pe`). Reservas usa `Ver ejemplo` hacia `https://vin-book-template.vercel.app/`. Las cinco respondieron 200 el 2026-11-22.
- Sin botón, a propósito: landing page (usa las capturas del portafolio, no un caso de landing propio), VIN DISPLAY (su enlace es la misma ficha) y Setup Web (imagen placeholder).
- La sección de proyectos subió por encima de precios en todas las fichas con `ServicePageTemplate`.
- `Gallery.tsx` recibe `alt` (título del caso, numerado si hay varias capturas) y carga las miniaturas con `loading="lazy"`.
- Revisión visual en dev de la sección en Tienda Online y Portafolio, a 1440px y 390px. No es la revisión completa de la ficha que sigue pendiente en la nota del 2026-11-15.

**Pendientes para una tarea aparte**

- Footer: `FooterComponent.astro` toma `getCollection("servicios")` sin ordenar y corta con `.slice(0, 5)`. El orden cambió entre builds del mismo código (caché de `.astro` vs build limpio), así que los cinco servicios del footer pueden variar en un deploy. Corrección propuesta: ordenar antes de cortar.
- Tests: no hay test runner. Nada automático comprueba que el botón aparezca solo con `url`, su texto por defecto ni `target`/`rel`. La propuesta es un test que compile el sitio y revise los anchors en las fichas generadas.

Vigente en [CONVERSION_UX.md](./CONVERSION_UX.md) («Funnel servicios»).

## 2026-11-26 — EUFORIA en el portafolio, Tiendas Online en la home y encabezados de las fichas

- EUFORIA Makeup Store se suma a `projects` de `src/CONSTANTS.ts` (`/nuestros-proyectos`), con las capturas `euforia-desktop` y `euforia-mobile` que ya estaban en `public/services-imgs/`. La home no usa ese arreglo (`LandingFeaturedProjects.astro` tiene sus propios casos), así que no se destaca allí. La URL pasó a `https://euforiamakeup-store.vincode.dev/` en la ficha y en el portafolio.
- `desarrollo-de-tiendas-online` entra en `featuredSlugs` de `LandingServices.astro` («Qué puedes contratar»): nueve tarjetas, tres filas completas en desktop. Enlace `/servicios/desarrollo-de-tiendas-online`; datos desde la colección.
- `ServicePageTemplate.astro`: el subtítulo del hero y la descripción pasan de `h2` a `p` con las mismas clases. El `h1` queda como primer encabezado de la página. Es un cambio semántico, sin efecto visual esperado (Tailwind preflight iguala encabezados y párrafos); `VincrmServicePage.astro` ya tenía su propia estructura y no se tocó.
- EUFORIA pasa a ser el primer proyecto de `/nuestros-proyectos` (primera posición de `projects` en `src/CONSTANTS.ts`; el orden de la página es el del arreglo) y el primer caso de «Trabajo seleccionado» en la home (`LANDING_FEATURED_PROJECTS` en `src/data/landing.ts`, que sirve al carrusel móvil y a los casos apilados). Su problema y solución se redactaron desde las funciones ya publicadas de la tienda; sin cifras ni testimonios.
- El CTA del hero de la home cambia de `Hablemos de tu proyecto` a `Hablemos de tu negocio` (`LANDING_HERO.primaryCta`, destino `/contacto`). Header, menú móvil, cierre de home y demás páginas conservan `Hablemos de tu proyecto`. Vigente en [CONVERSION_UX.md](./CONVERSION_UX.md).

## 2026-12-29 — VINPOS: sistema de inventario, almacenes y punto de venta

VIN CASH (`available: false`, «Próximamente») se publica como VINPOS. La marca ya había cambiado en el producto el 2026-12-11. Las funciones salen del código de `origin/main` de VINPOS (`49d768e`, 54 migraciones), no de textos viejos.

- Ficha renombrada: `src/content/servicios/punto-de-venta.md` → `sistema-de-inventario-y-punto-de-venta.md`. Título `VINPOS - Sistema de inventario, almacenes y punto de venta`, `available: true`, `seoTitle` y `seoDescription` propios. Sin `pricing`: no hay precio aprobado y no se inventó uno. La ficha muestra `Consultar por precio`.
- Plantilla: `ServicePageTemplate.astro` recibe `available` y, si la ficha está disponible y no tiene `pricing`, muestra `Consultar por precio` al lado de la primaria (mismo destino). VIN REST no cambia porque no está disponible.
- Contacto: clave `vinpos` en `src/data/contactContext.ts` con el mensaje `Hola, estoy interesado en VINPOS, el sistema de inventario, almacenes y punto de venta de VINCODE.`. Los alias `punto-de-venta`, `vincash`, `vin-cash`, `point-of-service` y el slug nuevo resuelven a `vinpos`.
- Redirects 301 desde `/servicios/punto-de-venta` (`astro.config.mjs`) y desde la variante con barra (`vercel.json`), el mismo mecanismo de Tiendas Online. `robots.txt` permite la ficha nueva y ya no bloquea la ruta vieja, para que se lea el 301. En el build local la ruta vieja ya no genera HTML y el sitemap lista solo la nueva.
- Home: entra en `featuredSlugs` de `LandingServices.astro`, antes de Setup Web. Son diez tarjetas, así que la última fila de escritorio queda con una sola.
- Facturación electrónica: la ficha la declara Próximamente, sin fecha. Hoy VINPOS emite un ticket interno en PDF con la leyenda `Documento interno de venta. Sin validez tributaria.`. No hay SUNAT, impresión térmica directa, modo sin conexión, multiempresa, variantes de producto ni exportación de reportes a Excel; la ficha no los promete.
- VINI: `docs/VINI.md` deja de tratar a VIN CASH como Próximamente y agrega VINPOS (siguiente paso, sin precio, facturación electrónica futura).
- Ficha en inglés: la primera versión de esta nota la regeneró como VINPOS; la nota siguiente (VINPOS en el portafolio) la reemplaza: la ficha EN se eliminó y `/services/point-of-service` redirige a la ficha en español.
- Posicionamiento: la ficha dice «Disponible para demostraciones y cotizaciones» y tiene una pregunta frecuente sobre la demostración. No afirma instalaciones en producción: el producto no tiene una validada (ver pendientes).
- Capturas reales de VINPOS (`origin/main` `49d768e`, entorno de Desarrollo con empresa ficticia, Chrome por depuración remota; solo navegación y lectura, sin tocar datos ni leer cookies o tokens): `public/services-imgs/vinpos-pos`, `vinpos-productos` y `vinpos-dashboard` (`.webp` de 960×768 para la miniatura y `.png` de 1920×1536 para el visor, proporción 1,25). Van como tres casos de una captura en `projects` (con tres miniaturas juntas, cada una quedaba de ~200 px e ilegible en la media columna). `demosTitle`: `Así se ve VINPOS`. Sin `url`: no hay demo pública.
- Tratamiento de las capturas: antes de capturar se enmascararon en el DOM los nombres personales de los datos de prueba (el usuario de caja y tres clientes) como `Cajero Demo` y `Cliente Demo 1-3`, se corrigió solo en pantalla la errata `TRANFERENCIA INTERBANCARIA` → `TRANSFERENCIA INTERBANCARIA` del POS y se ocultó el botón flotante de las devtools de React Query (solo existe en dev). El resto es la interfaz sin cambios. Se comprobó en el DOM de las tres pantallas que no hubiera texto VINCASH, Ada369 o codigo369, ni imágenes externas; el logo que cargan es el isotipo «V» (solo su archivo se llama `VINCASH_logo.webp`).
- No se capturaron Devoluciones, Compras, Almacenes, Transferencias ni Reportes: salen medio vacías o, en Reportes, dentro de un visor PDF que no se puede enmascarar.
- Revisión visual de la ficha (Chrome headless, iframe de 390 px y 1440 px): hero y los dos CTA, diez tarjetas (dos columnas en escritorio, una en móvil), galería alternada, preguntas frecuentes y CTA final sin desbordes. La tarjeta `Próximamente: facturación electrónica` se distingue por su título y texto, no por un estilo propio.
- Redirects comprobados en dev: `/servicios/punto-de-venta` y la variante con barra responden 301 a la ficha nueva. El 301 de `vercel.json` y la ausencia de cadena solo se pueden comprobar en Vercel.

**Referencias antiguas en VINPOS (corregir en su repositorio, sin tocarlo desde aquí)**

- `public/VINCASH_logo.webp` (logo de login, menú y barra lateral, `src/styles/variables.jsx:109`) y `public/VINCASH-ICON.ico` (favicon, `index.html:5`): el dibujo es el isotipo «V»; solo el nombre del archivo es antiguo.
- `public/ada369logo.png` y `public/vincash.png`: sin referencias en `src`.
- `src/components/organismos/POSDesign/VisorTicketVenta.jsx:12`: logo de ejemplo de un sitio de terceros (`cdn.forbes.com.mx`). No se verificó si se muestra al ver un ticket.
- `src/components/organismos/LandingPages/LandingPagesWelcome.jsx:50-51`: enlaces a `codigo369.com` y `t.me/ada369react`; no se ven en el Home capturado.
- `src/assets/bd-18-06-2025.sql`: volcado antiguo con URLs `i.ibb.co` (no visible).
- Errata `TRANFERENCIA INTERBANCARIA` en las formas de pago del POS (no se verificó si viene de la base o del código).
- `package.json` con `name` `post-react-curso` y mensajes internos con prefijo `VINCASH:`.


**Pendientes**

- Comprobar en Vercel: 301 de las dos variantes de la ruta vieja y que no haya una cadena de redirects hacia la ficha nueva (la regla destino va sin barra, como en Tiendas Online).
- El producto no tiene todavía una instalación en producción validada; según su documentación, solo Desarrollo y local. Por eso la ficha se presenta como disponible para demostraciones y cotizaciones. Mantener ese texto hasta que exista una instalación validada.
- Ficha EN: resuelta en la nota siguiente (301 a la ficha ES).
- Licencia del código de partida (revisado el 2026-12-29 en `origin/main` de `vincode-pos-venta`, `49d768e`): el repositorio no tiene archivo de licencia, `package.json` es `private: true` y conserva el nombre `post-react-curso`, y `docs/continuidad-mvp.md` (fase 4, «Atribución») dice que no hay aviso de licencia y que los términos con los que se obtuvo el código de partida «los debe confirmar quien lo adquirió». Hay rastros de un origen como proyecto de un curso de terceros (`ada369logo.png` y `bd-18-06-2025.sql` en el repo; un pie de login y una pantalla de bienvenida que mencionaban al autor, ya retirados o comentados). Estado: **no hay autorización de comercialización confirmada** ni documentada. La web no la asume; esto exige que el responsable consiga y archive la autorización o licencia por escrito antes de vender VINPOS como producto propio.

Vigente en [CONVERSION_UX.md](./CONVERSION_UX.md). Lo que repite Vini está en [VINI.md](./VINI.md).

## 2026-12-29 — VINPOS en el portafolio, capturas mejoradas y redirect EN

Continúa la nota anterior.

- **Redirect EN.** `/services/point-of-service` y la variante con barra responden 301 a `/servicios/sistema-de-inventario-y-punto-de-venta` (sin barra en `astro.config.mjs`, con barra en `vercel.json`, el mismo mecanismo de Tiendas Online). Se eliminó `src/content/services/point-of-service.md`: si siguiera existiendo, la ruta dinámica generaría una página en esa misma URL. Se revirtió el pase de `available` en `src/pages/services/[id].astro` (ya no hacía falta). `robots.txt` ya no bloquea la ruta EN (para que se lea el 301) y el sitemap no la lista. El alias `point-of-service` de `contactContext.ts` se conserva. No se tocaron `/services/ecommerce` ni `/services/vin-rest`.
- **Capturas: ¿originales o CSS?** Ambos. Las originales (1440×1152) llevaban mucho espacio vacío y, reducidas a 384 px, el texto no se leía. Y en `Gallery.tsx` las miniaturas medían 384 px fijos dentro de una tarjeta de ~500 px: dejaban márgenes laterales y, con tres juntas, cada una quedaba de ~200 px. Se recapturó con viewports más angostos (POS y Dashboard 1100×880, Productos 1280×1024; todas a 1920×1536 con el `.png` para el visor y `.webp` de 960 px) y se agregó un modo opcional en la galería (`fillGallery`, ver abajo). Los mismos archivos `vinpos-pos`, `vinpos-productos` y `vinpos-dashboard`; no hay copias.
- **Captura del POS.** Muestra una venta en curso con cinco productos de demostración (total `S/ 389.00`), sin cobrarla. En Dev, agregar productos crea una venta pendiente; se descartó con el botón `Eliminar venta` de la propia app (`Venta eliminada`) y no se generó cobro, ticket ni movimiento de caja. Mismo enmascarado de nombres y corrección en pantalla de la errata que en la nota anterior.
- **Galería.** `Gallery.tsx` recibe `fill` (por defecto `false`, sin cambios para las demás fichas). Con `fill`, las miniaturas llenan la tarjeta y, si las imágenes son impares, la primera ocupa todo el ancho. El campo `fillGallery` (opcional) de `projects[]` lo activa en `src/content.config.ts`, `ServicePageTemplate.astro` y en las páginas de portafolio. Las imágenes se amplían con el visor PhotoSwipe de siempre (`data-pswp` 1920×1536). La ficha pasa de una captura por caso con miniatura de 384 px a miniatura a ancho de tarjeta.
- **Portafolio.** VINPOS es el primer proyecto de `projects` en `src/CONSTANTS.ts`, seguido de EUFORIA. Título `Sistema de inventario, almacenes y punto de venta para Coralla`, producto `VINPOS`, categoría `Desarrollo de software a medida`, descripción tal como se pidió, tres capturas, nota `Capturas de la versión demostrativa de VINPOS, con datos ficticios. No muestran datos reales de Coralla.` y CTA `Conocer VINPOS` hacia la ficha. Campos nuevos opcionales en la lista: `product`, `ctaLabel`, `imageNote` y `fillGallery`. `/nuestros-proyectos` y `/projects` (misma lista y mismo marcado) los usan: etiqueta con producto y categoría sobre el título, nota bajo la galería y el texto del CTA. Los demás proyectos no cambian.
- **Home.** `LANDING_FEATURED_PROJECTS` (`src/data/landing.ts`) abre con `VINPOS para Coralla`: descripción del portafolio, problema y solución redactados solo con funciones ya verificadas (sin resultados, métricas ni testimonios), CTA `Conocer VINPOS` interno. Campos nuevos opcionales `imageFit` e `imageNote`: con `imageFit: "contain"` la captura 1,25 se muestra completa dentro del marco 16:9 (sobre el color de fondo de la captura) en vez de recortarse; lo aplican `LandingFeaturedProjects.astro` y `LandingProjectsCarousel.tsx`. Los demás casos siguen en `cover`.
- **Revisión visual** (Chrome, 390 px y escritorio): ficha, `/nuestros-proyectos` y home (tarjeta de escritorio y carrusel móvil) sin recortes ni desbordes. El primer enlace de cada proyecto del portafolio muestra la URL; en VINPOS es una ruta interna que abre en otra pestaña, igual que ya ocurre con VIN DISPLAY.
- **Build.** El sitemap lista solo la ficha ES; no hay HTML en `/services/point-of-service` ni en `/servicios/punto-de-venta`; ambos redirects están en la salida (`.vercel/output/config.json`) con 301.

**Pendientes**

- Comprobar en Vercel las cuatro reglas 301 (las dos rutas viejas, con y sin barra) y que no haya cadenas.
- Confirmar con el responsable que Coralla autoriza aparecer como cliente en el portafolio y la home (el nombre se publicó por indicación explícita).
- Derechos de comercialización del código de partida de VINPOS: siguen sin confirmarse (ver la nota anterior).
- Referencias antiguas dentro de VINPOS, por corregir en su repositorio (ver la nota anterior).

Vigente en [CONVERSION_UX.md](./CONVERSION_UX.md) y [AGENTS.md](../AGENTS.md).
