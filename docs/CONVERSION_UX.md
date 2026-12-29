# VINCODE Conversion UX Rules

Referencia oficial para landing, navegación, CTAs, pricing y formularios de [vincode.dev](https://www.vincode.dev).

Auditoría de origen: octubre 2026. El funnel descrito abajo es el que el sitio implementa a partir de esa fecha. El mapeo de servicios permitidos vive en `src/data/contactContext.ts`.

Historial fechado (agosto 2026 y notas posteriores, sin sustituir este documento): [HISTORY.md](./HISTORY.md).

## Objetivo principal

La conversión principal de VINCODE es una conversación comercial sobre un proyecto.

El visitante debe poder:

1. Contactar a VINCODE para hablar de su proyecto (conversión primaria).
2. Entrar al producto VINBOOK cuando su intención es reservas online (conversión de producto, separada).

Éxito de la primaria: el visitante llega a `/contacto`, deja su caso por WhatsApp o por correo, y VINCODE puede responder.

Éxito de VINBOOK: el visitante sale hacia `https://vinbook.vincode.dev` con un solo clic, sin pasar por el formulario de la agencia.

Camino más corto para quien ya quiere comprar un servicio de VINCODE:

```text
/  →  "Hablemos de tu proyecto"  →  /contacto  →  WhatsApp o correo
```

Camino más corto para VINBOOK:

```text
/  →  módulo VINBOOK  →  "Empezar ahora"  →  https://vinbook.vincode.dev
```

## Jerarquía de CTAs

Una sola acción ocupa el nivel primario en cada pantalla. Las demás bajan de peso visual.

### Primary

| Campo | Regla |
| --- | --- |
| Texto | `Hablemos de tu proyecto` |
| Destino | `/contacto` |
| Dónde | Header (desktop y mobile), cierre de home, cierre de páginas comerciales |
| Excepción | El hero de la home dice `Hablemos de tu negocio` (mismo destino `/contacto`; ver nota del 2026-11-26 en [HISTORY.md](./HISTORY.md)) |
| Resultado que el usuario debe anticipar | Una página para contar el proyecto y continuar por WhatsApp o por correo |

Variantes prohibidas para esa misma acción: `Empecemos`, `Empecemos Ahora`, `Contáctanos`, `Conversemos`, `Solicitar una reunión`, `Solicitar Cotización`, `Enviar`.

En `/contacto`, el botón de envío sí puede ser específico del canal:

- pestaña WhatsApp: `Continuar por WhatsApp`
- pestaña correo: `Enviar por correo`

### Secondary

Exploración. Nunca compite en color, tamaño o posición con la primaria.

| Texto | Destino | Uso |
| --- | --- | --- |
| `Ver proyectos` | `#proyectos` en `/`, o `/nuestros-proyectos` si el clic sale de la home | Prueba social |
| `Ver servicios` | `/servicios` | Catálogo |
| `Ver detalles` | `/servicios/{slug}` | Ficha de un servicio |
| `Ver precios` | `#precios` en `/`, o `#pricing` en la ficha | Solo si esa ancla existe en la página |

### Product

| Producto | Texto | Destino |
| --- | --- | --- |
| VINBOOK | Franja, caso destacado y enlaces al producto: `Empezar ahora` o `Explorar VINBOOK`. El popup es aparte: `Empezar gratis` abre el alta y `Ver funciones` abre el ancla de funciones | `https://vinbook.vincode.dev` en la franja. El popup usa el alta y `#funciones`, abajo |
| VIN DISPLAY y otros productos de servicio | CTA de ficha de servicio, luego primaria o WhatsApp del paquete | `/servicios/sistema-carteleria-digital` y equivalentes en español |

VINBOOK no usa `/contacto`. Un lead de reservas que quiere el SaaS no debe llenar el formulario de la agencia.

### Paquetes con precio

El botón de un paquete con precio cierra por WhatsApp con el nombre del paquete ya escrito:

`Solicitar {nombre del paquete}` → `https://wa.me/51986966477?text=...`

Ese atajo es válido porque el visitante ya eligió una oferta. El texto `Solicitar` a secas no dice qué pasa después.

El paquete sin precio fijo (`Solución a medida`) usa la primaria y va a `/contacto`.

## Funnel principal

```text
Landing /
  ↓
Hero: qué hace VINCODE, para quién, CTA primaria
  ↓
Confianza: prueba (métricas y clientes)
  ↓
Problema que el visitante reconoce
  ↓
Solución enlazada a un servicio o a contacto
  ↓
Proyecto como evidencia (opcional)
  ↓
Cómo se trabaja (opcional)
  ↓
Qué se puede contratar / precio si ya compara
  ↓
CTA primaria
  ↓
/contacto
  ↓
WhatsApp (canal por defecto) o correo
  ↓
Conversación. No hay página de gracias hoy; el toast no sustituye un siguiente paso claro
```

Orden recomendado de la home:

1. Hero — promesa + primaria `Hablemos de tu negocio` + secundaria `Ver proyectos`.
2. Confianza — números y, en cuanto existan, logos.
3. Problemas — cada problema con un siguiente paso (servicio o contacto).
4. Soluciones — cada bloque enlaza a servicios concretos.
5. Proyectos — casos con CTA de evidencia; el cierre de la sección sigue siendo secundaria.
6. Proceso — cómo se trabaja, con la primaria al final del bloque.
7. Servicios — tarjetas a `/servicios/{slug}`.
8. Clientes.
9. Precios — paquetes; WhatsApp con contexto, o `/contacto` si no hay precio.
10. Cierre — la misma primaria.

El módulo VINBOOK vive como bloque de producto, con estilo distinto y CTA de producto. No reemplaza el hero ni se coloca como segunda decisión antes de que el visitante entienda VINCODE.

## Funnel VINBOOK

```text
/  →  bloque VINBOOK (producto, no agencia)
  →  "Empezar ahora"
  →  https://vinbook.vincode.dev
  →  registro / onboarding del producto
```

Invitación aparte, sin sustituir la franja ni la primaria:

```text
página elegible  →  5 s  →  popup VINBOOK
  →  "Empezar gratis"  →  https://vinbook.vincode.dev/admin/login
  →  "Ver funciones"   →  https://vinbook.vincode.dev/#funciones
```

Reglas:

- En la franja, el caso destacado y el resto de enlaces al producto, VINBOOK mantiene `https://vinbook.vincode.dev`. El texto de la franja sigue siendo `Empezar ahora`. `Explorar VINBOOK` abre ese mismo dominio.
- `Explorar VINBOOK` y `Empezar ahora` no pueden apuntar al mismo URL con intenciones distintas. Si ambos abren la app, usan el mismo texto.
- El popup no hereda ese texto porque no abre la misma URL. `Empezar gratis` es el alta (`/admin/login`, pestaña nueva). `Ver funciones` es el ancla `#funciones`, también en pestaña nueva. Ninguno pasa por `/contacto`.
- El popup no reemplaza `Hablemos de tu proyecto` ni se monta encima del menú móvil. Sale a los 5 segundos de la primera página elegible de la pestaña. Cerrar (X), Escape, clic en el fondo o cualquiera de los dos CTA lo guarda como cerrado en `sessionStorage` (`vincode-vinbook-popup`) y no vuelve en esa pestaña.
- No se abre en `/contacto`, `/soporte`, `/politica-de-privacidad`, `/terminos-y-condiciones` ni en `/servicios/vincrm-crm-whatsapp-con-ia`. Esas pantallas ya tienen una tarea (conversación, postventa, texto legal o un lead que no es VINBOOK).
- Tarjeta vertical de VINBOOK sobre la página de VINCODE: fondo `#f1f1f1` (el gris de sección de la home, `--color-background-section`), borde `#d1d5db`, radio 16px, ancho máximo 420px. Overlay `rgba(10, 14, 26, 0.55)`. El wordmark es el archivo oficial `public/vinbook/logo-vinbook.svg` (VIN `#0A0E1A`, BOOK `#0044EE`). No redibujarlo ni recolorarlo. Titular en Cormorant Garamond 500; el resto en Inter. La última línea del titular, el eyebrow y el botón principal usan `#1D4ED8`. Los dos botones van apilados a ancho completo. Debajo del texto va el mockup de reservas en `preview`, quieto y más chico (`zoom: 0.62`), con `p-8` dentro de cada columna para que el contenido no quede contra el borde del widget: Corte, Ana R., 18 de julio y 12:00 PM ya elegidos, y el botón dice `Reservar`. Va con `inert`. No recorre el demo ni muestra la confirmación. La franja de la home no usa `preview` y sigue animada, con `Continuar →`.
- `z-index: 80`: por encima del header (`z-50`) y del WhatsApp (`z-index: 45`), por debajo del menú móvil (`z-10000`). En cualquier ancho los dos botones van a ancho completo. El logo mide 32px de alto y, desde 640px, 36px.
- La ficha `/servicios/pagina-web-de-reservas` es un servicio a medida (desde S/ 1,099). No es el alta de VINBOOK. El copy de esa ficha debe decir que es una página de reservas hecha para el cliente, y ofrecer VINBOOK como alternativa de producto si aplica.
- No crear una página intermedia `/vinbook` en este sitio salvo que esa página cierre el alta. Hoy no existe y el atajo externo es el camino corto.

## Funnel servicios

```text
/  →  tarjeta o /servicios  →  /servicios/{slug}
  →  CTA primaria "Hablemos de tu proyecto"  →  /contacto
```

Atajo cuando la ficha ya muestra precio:

```text
/servicios/{slug}  →  "Solicitar {paquete}"  →  WhatsApp
```

La ficha responde tres cosas arriba del fold: qué es, para quién es, cuál es el siguiente paso. `Ver precios` solo aparece si la ficha renderiza `#pricing`. Una ficha disponible y sin `pricing` muestra `Consultar por precio` en su lugar, con el mismo destino que la primaria (`/contacto?servicio={slug}`).

Proyectos realizados en la ficha (`ServicePageTemplate.astro`, desde 2026-11-22):

- Orden: hero → enfoque → proyectos realizados → precios → FAQ → CTA final. La prueba de trabajo va antes del precio.
- Cada caso sale de `projects` en la ficha. `url` es opcional: si existe, el caso muestra un botón secundario (borde, no relleno) que abre el sitio real en otra pestaña (`target="_blank"`, `rel="noopener noreferrer"`, `aria-label` que avisa la pestaña nueva). Texto por defecto `Ver proyecto`; `ctaLabel` lo cambia (`Ver tienda online`, `Ver ejemplo` en demos).
- `fillGallery: true` en un caso hace que sus miniaturas llenen la tarjeta (con varias imágenes, la primera ocupa todo el ancho si son impares). Sin el campo, la galería no cambia (miniaturas de 384 px). Lo usa VINPOS.
- Solo URLs reales, vivas y con `https://` (el schema rechaza otro esquema y el build falla). Sin `url`, el caso se muestra sin botón. No se enlaza un caso a la misma ficha.
- Ver un caso es exploración, igual que en `/nuestros-proyectos`. No reemplaza `Hablemos de tu proyecto` ni el botón de paquete; la ficha sigue cerrando con la primaria.

VINCRM (`/servicios/vincrm-crm-whatsapp-con-ia`) no tiene monto publicado ni `#pricing`. No hay un «desde» en soles. La frase del bloque es `El precio depende de cuántos chats recibes y cuántas personas atienden. Cuéntanos y te lo damos en menos de 24 horas hábiles.`. Al escribir, la ficha dice que responden en 24 h hábiles. Su primaria sigue siendo `Hablemos de tu proyecto` → `/contacto?servicio=vincrm`. El bloque se titula `Precio según tu operación`. El botón dice `Consultar por precio` y va al mismo destino. El CTA `Pruébalo en WhatsApp` no se publica hasta que exista un número de demo distinto de `WHATSAPP_NUMBER`. No se inventa un monto, no se emite un `Offer` y no se manda ese lead a VINBOOK. Detalle en [HISTORY.md](./HISTORY.md) (2026-10-04 y 2026-10-18).

## Funnel proyectos

```text
/  →  #proyectos o /nuestros-proyectos  →  caso
  →  CTA primaria  →  /contacto
```

Ver un caso externo (`Visitar el sitio`) es exploración. La página `/nuestros-proyectos` cierra con la primaria. Un caso no puede ser la última acción de esa página.

## Funnel pricing

```text
/  →  #precios
  →  paquete con precio  →  WhatsApp con el nombre del paquete
  →  solución a medida  →  /contacto
```

`#precios` debe poder alcanzarse desde la navegación secundaria (ancla), sin obligar a recorrer toda la home. No crear una página `/precios` intermedia.

## Reglas de navegación

- Cada página comercial tiene un CTA primario visible sin depender del menú: `/`, `/servicios`, `/servicios/{slug}`, `/nuestros-proyectos`, `/sobre-nosotros`.
- `/contacto` es el único destino interno de la primaria. `/contact` responde 301 hacia `/contacto` (`redirects` en `astro.config.mjs`). Los enlaces internos apuntan a `/contacto`.
- Las fichas viven en `/servicios/{slug}` en español. El caso VIN DISPLAY enlaza a `/servicios/sistema-carteleria-digital`, no a `/services/vin-display`.
- No agregar pasos antes de `/contacto`: quizzes, páginas “elige tu solución”, landings puente.
- No crear páginas intermedias sin una decisión comercial que el home no pueda resolver.
- El header muestra `Hablemos de tu proyecto` desde 640px (`sm`). Por debajo de ese ancho el mismo texto y el mismo destino están en el menú móvil (`MobileNav.tsx`). No hace falta un segundo botón en la barra.
- El logo del header, del menú móvil y del footer enlaza a `/`. Es marca, no CTA: no compite con `Hablemos de tu proyecto`. Archivos en `public/brand/`. Detalle en [HISTORY.md](./HISTORY.md) (2026-10-09).
- Nav principal: Servicios, Proyectos, Sobre nosotros, más el botón primario. VINBOOK puede ser un ítem de producto, visualmente aparte, hacia el bloque o hacia la app.
- Soporte (`/soporte`) permanece en el footer, sin query. Es postventa, no un CTA de venta. El detalle de `?servicio=` está en las reglas de contacto.
- El footer lista los cinco primeros servicios con `available: true`, en el orden de la colección (`FooterComponent.astro`, `slice(0, 5)`). No es una selección comercial: un servicio nuevo disponible puede desplazar a otro. Fijar la lista es una decisión pendiente (ver [HISTORY.md](./HISTORY.md), 2026-11-15).
- Un enlace externo (cliente, Instagram, caso) no sustituye el CTA de la página.
- Precios con ancla rota (`#pricing` sin sección) no se publican.

## Reglas de landing

Propósito de cada bloque:

| Sección | Pregunta que responde | CTA permitido |
| --- | --- | --- |
| Hero | Qué hace VINCODE y para quién, en una frase concreta | Primaria + `Ver proyectos` |
| VINBOOK | Producto de reservas, separado de la agencia | Solo CTA de producto |
| Confianza | Por qué creer | Ninguno, o primaria suave si el bloque queda largo |
| Problemas | Qué dolor resuelve | Primaria, o enlace al servicio de ese dolor |
| Soluciones | Qué se puede construir | Enlace a servicios del grupo |
| Proyectos | Prueba de trabajo | CTA del caso + `Ver todos los proyectos` |
| Proceso | Cómo se trabaja | Primaria al cierre |
| Servicios | Qué se contrata | `Ver detalles` + `Ver servicios` |
| Clientes | Quién ya confió | Ninguno que saque al usuario como única acción de la zona |
| Precios | Cuánto cuesta empezar | WhatsApp del paquete o primaria |
| Cierre | Siguiente paso | Primaria `Hablemos de tu proyecto` |

La promesa del hero tiene que nombrar el resultado de negocio (vender, reservar, operar) y el tipo de cliente. “Soluciones digitales” solo no alcanza.

Las métricas de confianza se sostienen con prueba visible (clientes, casos). Un número solo, antes de los casos, no cierra la objeción.

## Reglas de contacto y WhatsApp

`/contacto` continúa la frase del CTA. Título alineado con `Hablemos de tu proyecto`. El cuerpo pide el caso, no “cualquier consulta”.

Canal por defecto: WhatsApp, como enlace `<a href="https://wa.me/51986966477?text=...">` con el texto `Continuar por WhatsApp`. No usa `window.open` y no pide el formulario. Correo es la segunda pestaña, con el botón `Enviar por correo` y `POST /api/contact`.

Campos del correo: nombre, teléfono, empresa (opcional), mensaje y correo. No alargar el formulario.

`?servicio=` en `/contacto` solo cambia el mensaje si el valor está en el mapa de contacto de `src/data/contactContext.ts` (`resolveContactService`, `contactPath`). Cualquier otro valor se ignora y se usa el mensaje general: `Hola, quiero hablar sobre un proyecto para mi negocio.`

`?servicio=` en `/soporte` es otro mapa, en el mismo archivo (`resolveSupportService`, `supportPath`). Rellena el selector y el mensaje. Un slug de contacto se ignora y el formulario queda vacío. Ninguno de estos slugs abre `/contacto`. El footer sigue en `/soporte`. `Otro` no tiene slug. El mensaje es `Hola, necesito ayuda con {opción}.`, salvo VINBOOK: `Hola, necesito ayuda con VINBOOK, el sistema de gestión de reservas.`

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

El enlace desde cada app es `https://www.vincode.dev/soporte?servicio={slug}`.

Placeholders en español, con ejemplo de negocio real.

No hay página de confirmación. Tras el correo, el mensaje de éxito dice qué sigue y en qué plazo. Tras WhatsApp, el usuario debe ver el hilo abierto con el texto ya armado.

### Datos de contacto

Una sola identidad. Footer, `/contacto`, `/soporte`, WhatsApp y el schema de la home leen `src/CONSTANTS.ts`. No hardcodear otro teléfono ni otro correo en la UI.

| Dato | Valor | Constante |
| --- | --- | --- |
| Teléfono visible | `+51 986966477` | `phone` |
| WhatsApp | `51986966477` → `https://wa.me/51986966477` | `WHATSAPP_NUMBER` |
| Correo visible y `mailto:` | `vincodedev@gmail.com` | `email` |

`ServiceSchema.astro` repite el teléfono como `+51-986-966-477`. Si cambia `phone`, hay que actualizar ese schema en el mismo cambio.

El teléfono del sidebar de `/contacto` sigue siendo texto, sin `tel:`.

Los formularios llegan a `vincodedev@gmail.com`. El remitente del envío sigue siendo `leads@notificaciones.vincode.dev` (contacto) y `soporte@notificaciones.vincode.dev` (soporte). Esas direcciones no se muestran al visitante.

## Reglas mobile

Mobile es un funnel propio.

- Desde 640px la primaria está en el header. Por debajo, está en el menú móvil, con el mismo texto y destino.
- El botón de header y los CTA de sección usan al menos el tamaño de `.btn-primary` (`py-3 px-7`) y ocupan el ancho útil en pantallas estrechas.
- WhatsApp es alcanzable sin scroll hasta el footer. El acceso fijo es el botón de `src/components/WhatsAppFloat/WhatsAppFloat.astro`: círculo verde abajo a la derecha, en todas las páginas con `MainLayout`. Abre `wa.me` con el mensaje general (`DEFAULT_WHATSAPP_MESSAGE`) mediante `whatsappUrl()`. `z-index: 45`, por debajo del header (`z-50`) y del menú móvil (`z-10000`), así no tapa `Hablemos de tu proyecto`.
- El menú móvil incluye la primaria como última acción. Desde 640px el header también la muestra.
- Pricing con 3 o más paquetes usa carrusel (`PricingCardsLayout`). En mobile, el primer paquete visible y el nombre del paquete deben entenderse sin adivinar que hay más slides. Los dots y las flechas no sustituyen un precio legible.
- En home, bajo `md`, los proyectos destacados son un carrusel (`LandingProjectsCarousel`) que se pasa con el dedo o arrastrando con el mouse. Los puntos siguen eligiendo el caso. El autoplay se pausa durante el gesto. Desde `md`, los casos siguen apilados, sin carrusel.
- El mockup de VINBOOK puede ocultarse bajo `md`. El texto y el CTA de producto no.
- El popup de VINBOOK, cuando la ruta lo permite, es una tarjeta vertical con el mismo contenido en desktop y en mobile. Los botones ocupan el ancho de la tarjeta. El wordmark mide 32px de alto y, desde 640px, 36px. El fondo oscuro tapa el WhatsApp mientras el popup está abierto. El menú móvil sigue por encima.
- Formularios: una columna, teclado adecuado (`type="tel"`, `type="email"`), sin campos extra respecto a desktop.
- Ninguna página comercial termina en un bloque que solo enlace hacia fuera.

## Reglas de copy

El CTA dice la acción y el resultado.

| Intención | Texto |
| --- | --- |
| Hablar del proyecto | `Hablemos de tu proyecto` |
| Seguir por WhatsApp | `Continuar por WhatsApp` |
| Pedir un paquete ya visto | `Solicitar {paquete}` |
| Ver trabajo | `Ver proyectos` |
| Entrar a VINBOOK desde la franja o un caso | `Empezar ahora` o `Explorar VINBOOK`, hacia `https://vinbook.vincode.dev` |
| Alta de VINBOOK desde el popup | `Empezar gratis` → `https://vinbook.vincode.dev/admin/login` |
| Ver qué hace VINBOOK desde el popup | `Ver funciones` → `https://vinbook.vincode.dev/#funciones` |

Evitar `Enviar`, `Solicitar`, `Contáctanos` y `Empecemos` cuando el destino es empezar una conversación de proyecto.

## Regla para futuras modificaciones

Antes de modificar cualquier página comercial, componente de navegación, CTA, pricing o formulario, revisar este documento y verificar que el cambio mantenga o mejore el flujo de conversión.

Comprobar en concreto:

1. ¿La primaria sigue diciendo `Hablemos de tu proyecto` (`Hablemos de tu negocio` en el hero de la home) y sigue yendo a `/contacto`?
2. ¿VINBOOK sigue en un clic hacia la app, sin mezclarse con el formulario de la agencia?
3. ¿El cambio suma clics, una página intermedia o una decisión que el visitante no necesita?
4. ¿La página comercial sigue teniendo un siguiente paso visible, también en mobile?
5. ¿El texto del botón dice qué ocurre después del clic?

Si alguna respuesta empeora el funnel, el cambio no se publica así.

## Estado implementado (octubre 2026)

- Home (`src/pages/index.astro`): Hero → franja VINBOOK → confianza → problemas → soluciones → proyectos → proceso → servicios → clientes → precios → CTA final.
- Primaria `Hablemos de tu proyecto` → `/contacto` en cierre, problemas, header (desde 640px), menú móvil, `/servicios`, fichas, `/sobre-nosotros`, `/nuestros-proyectos` y la tarjeta `Solución a medida`. El hero de la home usa `Hablemos de tu negocio` hacia el mismo destino.
- Franja VINBOOK: `Empezar ahora` → `https://vinbook.vincode.dev`. El caso destacado sigue diciendo `Explorar VINBOOK` y abre el mismo dominio. Ese funnel no se modificó.
- Soluciones y proceso siguen sin enlaces propios.
- Fichas: primaria → `/contacto?servicio={slug}` vía `contactPath()`. `Ver precios` apunta a `#pricing` y solo aparece si la ficha tiene `pricing`. Si la ficha está disponible y no tiene `pricing`, aparece `Consultar por precio` hacia el contacto. Los paquetes dicen `Solicitar {nombre}` y abren WhatsApp.
- VIN DISPLAY en `CONSTANTS.projects` apunta a `/servicios/sistema-carteleria-digital`.
- `/contact` es un redirect 301 a `/contacto`. La página duplicada se eliminó.
- `/contacto`: pestaña WhatsApp abre `wa.me` con un `<a>`. Pestaña Email envía el formulario a `/api/contact`.
- No existe `/vinbook` ni página de confirmación.
- Siguen publicadas `/services`, `/projects` y `/about-us`. Sus CTAs de contacto apuntan a `/contacto`.
- Contacto público: teléfono `+51 986966477`, WhatsApp `51986966477`, correo `vincodedev@gmail.com`, definidos en `src/CONSTANTS.ts`. Footer, `/contacto` y `/soporte` usan esas constantes. El teléfono del sidebar no es un enlace `tel:`.
- 2026-10-09: botón flotante de WhatsApp en `MainLayout` (`WhatsAppFloat.astro`). Enlace `https://wa.me/51986966477?text=` con `Hola, quiero hablar sobre un proyecto para mi negocio.` No reemplaza la primaria.
- 2026-10-09: header, menú móvil y footer usan el logo horizontal de `public/brand/`. El isotipo es el favicon. El enlace del logo va a `/` y no sustituye la primaria.
- 2026-10-09: el carrusel de proyectos de la home, solo bajo `md`, se desliza con dedo o mouse. Los CTAs de cada caso y `Ver todos los proyectos` no cambian.
- 2026-10-04: `/politica-de-privacidad` y `/terminos-y-condiciones` están en el footer, junto al copyright. Son informativas. No llevan la primaria ni forman parte del funnel. Detalle en [HISTORY.md](./HISTORY.md).
- 2026-10-04: VINCRM vive en `/servicios/vincrm-crm-whatsapp-con-ia`. Primaria a `/contacto?servicio=vincrm`. Sin precio público. No es el funnel de VINBOOK. El conocimiento del agente está en [VINI.md](./VINI.md). Detalle en [HISTORY.md](./HISTORY.md).
- 2026-10-18: la ficha VINCRM reordena el relato. La primaria no cambia. No hay CTA de demo ni monto. Al escribir, responden en 24 h hábiles. FAQPage solo en esa ficha, sin `Offer`. Detalle en [HISTORY.md](./HISTORY.md).
- 2026-10-18: el mockup de la franja VINBOOK conserva su tarjeta y recorre el demo solo (servicio, especialista, fecha, hora y `¡Reserva confirmada!`) mientras está en pantalla. Un clic lo deja manual. No crea una reserva y no sustituye `Empezar ahora`. Sigue oculto bajo `md`. Estructura y recorrido en [widget-demo-animacion.md](./widget-demo-animacion.md). Contexto en [HISTORY.md](./HISTORY.md).
- 2026-10-22: `/soporte?servicio={slug}` rellena el selector y un mensaje de ayuda para las diez opciones publicadas (Setup Web, Landing Page, Tarjeta Digital, Link Bio, Portfolio, VINBOOK, Página Web de Reservas, VIN DISPLAY, Software a Medida y Software Licenciado). VINBOOK conserva `Hola, necesito ayuda con VINBOOK, el sistema de gestión de reservas.`. El resto usa `Hola, necesito ayuda con {opción}.`. El footer sigue en `/soporte`. No es un CTA de venta. Detalle en [HISTORY.md](./HISTORY.md).
- 2026-10-25: popup de VINBOOK a los 5 segundos en las páginas con `MainLayout`, salvo contacto, soporte, legales y la ficha VINCRM. `Empezar gratis` → `https://vinbook.vincode.dev/admin/login`. `Ver funciones` → `https://vinbook.vincode.dev/#funciones`. La franja sigue en `Empezar ahora` → `https://vinbook.vincode.dev`. No reemplaza la primaria. Detalle en [HISTORY.md](./HISTORY.md).
- 2026-11-14: Tienda Online vive en `/servicios/desarrollo-de-tiendas-online` (ficha con `ServicePageTemplate`). Primaria `Hablemos de tu proyecto` → `/contacto?servicio=tienda-online`, mensaje `Hola, estoy interesado en desarrollar una tienda online para mi negocio.`. Un solo paquete (`pricing` con los campos de setup + mensualidad, ver [AGENTS.md](../AGENTS.md)), `Tienda Emprende`: `S/ 549` de setup, pago único, más `S/ 59/mes` de alojamiento y mantenimiento, con `Precio referencial` y nota de alcance. Su botón sigue el patrón de paquetes (`Solicitar Tienda Emprende` → WhatsApp con `Hola, estoy interesado en el paquete Tienda Emprende de Desarrollo de Tiendas Online de VINCODE.`). Sin pagos en línea incluidos. Sin `Offer` en el JSON-LD (un solo precio no representa setup + mensualidad). Caso real publicado desde 2026-11-22: EUFORIA Makeup Store, con `Ver tienda online` (ver «Funnel servicios»). `/servicios/creacion-paginas-web-e-commerce` (con y sin barra final) redirige con 301 a la ficha nueva; `ecommerce` y el slug viejo siguen como alias de contacto. Detalle en [HISTORY.md](./HISTORY.md).
- 2026-12-29: VINPOS (antes VIN CASH) vive en `/servicios/sistema-de-inventario-y-punto-de-venta`, `available: true`, sin `pricing` (no hay precio aprobado). Primaria `Hablemos de tu proyecto` → `/contacto?servicio=vinpos`; secundaria `Consultar por precio` al mismo destino. Mensaje: `Hola, estoy interesado en VINPOS, el sistema de inventario, almacenes y punto de venta de VINCODE.`. Alias a `vinpos`: `sistema-de-inventario-y-punto-de-venta`, `punto-de-venta`, `vincash`, `vin-cash`, `point-of-service`. Entra en «Qué puedes contratar» de la home. Se presenta como disponible para demostraciones y cotizaciones, sin afirmar instalaciones en producción. Tres capturas reales (`vinpos-pos`, `vinpos-productos`, `vinpos-dashboard`) en la sección de casos. La facturación electrónica a SUNAT se anuncia como Próximamente, sin fecha; hoy el sistema emite un ticket interno sin validez tributaria. `/servicios/punto-de-venta` (con y sin barra) responde 301 a la ficha nueva. Detalle en [HISTORY.md](./HISTORY.md).
- 2026-12-29: VINPOS es el primer proyecto de `/nuestros-proyectos` (y de `/projects`, que usa la misma lista), seguido de EUFORIA, y el primer caso de «Trabajo seleccionado» de la home. Título `Sistema de inventario, almacenes y punto de venta para Coralla`; CTA `Conocer VINPOS` → `/servicios/sistema-de-inventario-y-punto-de-venta` (interno, sin pestaña nueva en el CTA). Las capturas se aclaran como versión demostrativa con datos ficticios, no datos reales de Coralla. No hay métricas, testimonios ni estado de producción. La primaria de esas páginas no cambia. `/services/point-of-service` (con y sin barra) responde 301 a la ficha en español; la ficha EN se eliminó. Detalle en [HISTORY.md](./HISTORY.md).
