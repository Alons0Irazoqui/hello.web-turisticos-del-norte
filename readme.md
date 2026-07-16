# Turísticos del Norte — Landing Page

Brief de negocio y dirección de diseño para la construcción de la landing page. Este documento complementa el prompt inicial ya entregado sobre la plantilla base en HTML: aquí está el contexto del negocio, el branding y las especificaciones visuales necesarias para iterar el diseño con Claude hasta llegar al resultado final.

> Toda la información de negocio (nombre, colores, logo, teléfonos, rutas) fue extraída directamente de las fotos y lonas publicitarias en la carpeta [`imagenes/`](imagenes/). Si algo no cuadra con la realidad actual del negocio, confírmalo con el cliente antes de publicarlo.

---

## 1. Resumen del proyecto

- **Tipo de proyecto:** Landing page de una página (single page) para una empresa de transporte foráneo/turístico.
- **Punto de partida:** Plantilla HTML base ya entregada + prompt inicial de modificación.
- **Forma de trabajo:** El desarrollador itera el proyecto conversando con Claude, dándole instrucciones sucesivas (contenido, estilo, secciones, animaciones, etc.) **hasta lograr el resultado deseado**. No es un solo prompt y ya — se espera iteración continua: ajustar, pedir cambios, refinar, repetir.
- **Objetivo visual:** Elevar una marca con identidad actual muy "casera"/artesanal (lonas pintadas a mano, colores saturados) a una landing page de nivel **premium, corporativo y high-tech**, sin perder el logo ni el nombre de la marca.

---

## 2. Información del negocio

### Datos generales

| Campo | Detalle |
|---|---|
| **Nombre comercial** | Turísticos del Norte |
| **Eslogan** | "La experiencia hace la diferencia" |
| **Giro** | Transporte de pasajeros / autobuses foráneos y turísticos |
| **Ubicación (oficina matriz)** | Instituto Tecnológico #22, Col. Las Delicias, Minatitlán, Veracruz |
| **Mensaje de marca observado** | "Turísticos del Norte agradece su puntualidad — Veracruz los espera con los brazos abiertos" |

### Ruta principal a destacar (foco de la landing)

Según indicación directa del cliente, esta es la ruta que debe tener mayor protagonismo en el Hero y CTAs principales:

- **Monterrey ⇄ Coatzacoalcos** y **Coatzacoalcos ⇄ Monterrey**
- **Salidas diarias: 1:00 pm y 3:00 pm**

### Otros destinos y rutas (contenido secundario / sección "más destinos")

Encontrados en lonas y anuncios del negocio — sirven como contenido real para secciones de rutas, no necesariamente todas deben tener el mismo peso que la ruta principal:

- **Ruta por autopista:** Tampico – Monterrey – Nuevo Laredo – Saltillo – Ramos Arizpe – Piedras Negras – Ciudad Acuña
- **Ruta centro:** Querétaro – San Luis Potosí – Zacatecas – Gómez Palacio – Torreón – Delicias – Jiménez – Chihuahua – Cd. Juárez
- **Ruta Pacífico:** Guadalajara – Nayarit – Mazatlán – Culiacán – Guasave – Los Mochis – Hermosillo – Guaymas – Cd. Obregón – Nogales – Agua Prieta – Mexicali – Tecate – Tijuana
- **Salida a todo Veracruz:** Tampico – Tuxpan – Nautla – Cardel – Veracruz Puerto – Cosamaloapan – Acayucan – Coatzacoalcos – Minatitlán
- **Destinos destacados en publicidad del negocio:** Monterrey, Ciudad Juárez, Tijuana, Cancún
- Nota: la publicidad de estas rutas "largas" muestra salidas **martes, jueves y sábado** (servicio por pista, 7:00 am–1:00 pm), a diferencia de la ruta Monterrey–Coatzacoalcos que es diaria. Si se muestran horarios en la landing, no mezclar ambos esquemas sin aclararlo.

### Teléfonos detectados (confirmar con el cliente cuál mostrar como principal)

| Número | Asociado a |
|---|---|
| 922 203 0583 | Reservaciones general |
| 922 203 0201 | Reservaciones general |
| 922 155 2118 | Reservaciones / Salida a todo Veracruz |
| 922 183 6184 | Ruta autopista (Monterrey, Nuevo Laredo, Piedras Negras, Cd. Acuña) |
| 811 856 2671 | Salida a todo Veracruz |
| 922 135 80 64 | Servicio Monterrey, Saltillo y Ciudad Juárez |

**Recomendación:** el negocio maneja varias líneas para distintas rutas/sucursales. Para la landing, lo ideal es negociar con el cliente **un solo número principal de WhatsApp** para el botón flotante de reservaciones, y dejar el resto (si aplica) en la sección de contacto/footer.

---

## 3. Identidad de marca (Branding)

### Logo

- Archivo disponible: [`imagenes/logo.png`](imagenes/logo.png)
- Es un emblema circular: figura 3D dorada (estilo "hombre dorado", brazos cruzados) apoyada sobre un globo terráqueo azul/verde, con el texto "Turísticos" en arco dorado (arriba) y "Del Norte" en arco rojo/dorado (abajo), un ícono de autobús a un costado y hojas de laurel en la parte inferior.

> ⚠️ **Acción obligatoria:** `logo.png` viene con **fondo circular azul marino sólido**. Antes de integrarlo en el sitio (navbar, footer, favicon y sobre todo el **spinner de carga**), el desarrollador debe **quitarle el fondo y dejarlo en PNG transparente** (remove.bg, rembg, Photoshop/GIMP, o pidiéndole a Claude que genere el recorte si tiene la capacidad). El logo debe verse limpio sobre fondos oscuros y claros.
- En algunas fotos de la carpeta aparece una variante más plana del isotipo (mismo personaje dorado + globo + texto, sin el círculo/fondo marino) que puede usarse como referencia visual para reconstruir una versión vectorial limpia si el recorte del PNG original queda con artefactos.

### Paleta de colores

La marca actual usa colores muy saturados típicos de señalética pintada a mano (naranja, verde bandera, rojo, amarillo). **Para la landing premium NO se debe replicar esa paleta literal** — hay que hacer una interpretación elevada, tomando los colores base de marca (dorado, azul marino, verde) y llevándolos a un tratamiento minimalista/corporativo:

| Uso | Color sugerido | Hex aprox. | Origen |
|---|---|---|---|
| Fondo principal / secciones oscuras | Azul marino profundo | `#0B1E3D` | Fondo del emblema y "cielo/mar" del globo |
| Acento primario (CTA, detalles, líneas) | Dorado / bronce | `#C9A227` | Figura dorada y contorno del texto del logo |
| Acento secundario | Verde esmeralda oscuro | `#1B5E3B` | Continentes del globo / fachada verde del negocio |
| Acento puntual (usar con moderación) | Rojo marca | `#B3122E` | Texto "Del Norte" y unidades rojas de la flota |
| Base clara | Blanco hueso | `#F7F7F5` | Carrocería de autobuses, espacios en blanco |
| Texto / neutros | Gris carbón | `#16181D` | Tipografía sobre fondo claro |

La idea: **fondo azul marino o blanco hueso como base, dorado como acento de lujo, verde y rojo usados con moderación** como detalles de marca — no como bloques de color grandes.

### Tipografía sugerida

- **Títulos / Hero:** una sans-serif geométrica y firme (Poppins, Montserrat ExtraBold, Archivo) — transmite solidez corporativa.
- **Cuerpo de texto:** una sans-serif limpia y legible (Inter, Manrope) para mantener el look minimal.
- Evitar tipografías con curvas "juguetonas" o efectos 3D como los que tiene la señalética actual del negocio — eso es lo que se quiere dejar atrás.

### Tono / personalidad de marca a transmitir

Premium · Enterprise · Corporativo · High-tech · Elegante · Minimalista — como una marca de transporte confiable de alto nivel, aunque el negocio real sea una empresa regional. La landing debe generar confianza inmediata (seguridad, puntualidad, experiencia) sin verse "de terminal de autobús local".

---

## 4. Recursos disponibles (`imagenes/`)

La carpeta incluye, además del logo:

- Fotos reales de la flota de autobuses (exteriores e interiores/asientos).
- Fotos de la fachada de la oficina/terminal en Las Delicias, Minatitlán.
- Lonas publicitarias con rutas, horarios y teléfonos (ya extraídos arriba).

Son fotos tomadas con celular, en contextos informales (calle, cableado visible, fachadas con múltiples anuncios). Úsalas como contenido **real y auténtico** (autoridad de marca, "flota real"), pero:

- Recórtalas/edítalas con criterio (encuadres cerrados al autobús, no al entorno de calle).
- Aplica overlays/gradientes oscuros si se usan como fondo de Hero, para mantener legibilidad y el look premium.
- Optimízalas para web (WebP, compresión, lazy load) — son varias fotos en alta resolución.
- Si alguna sección necesita un ícono o gráfico limpio (no foto), es válido generar iconografía simple en vez de forzar una foto informal donde no encaje con el estilo minimal.

---

## 5. Estilo de diseño requerido

- **Premium, enterprise, corporativo**, con estética **high-tech y elegante**, a la vez **minimalista** (mucho espacio en blanco/negativo, jerarquía tipográfica clara, pocos elementos por pantalla).
- Referencia de nivel: landing pages de empresas de transporte/aerolíneas premium o fintech corporativo — no el estilo "cartel de camión" que tiene la marca hoy.
- El logo y los colores de marca deben reconocerse, pero tratados con sobriedad (dorado como detalle de lujo, no como bloque de color saturado).

---

## 6. Efectos, animaciones e interacciones requeridas

- [ ] **Pantalla de carga (loader):** spinner de carga con el **logo del negocio** (ya sin fondo) mientras carga el sitio, antes de mostrar el contenido.
- [ ] **Animaciones al hacer scroll:** revelado progresivo de secciones/elementos (fade-in, slide-up, etc.) conforme el usuario baja por la página.
- [ ] **Efecto "máquina de escribir" (typewriter):** en el título principal de la sección Hero, el texto debe escribirse letra por letra.
- [ ] **Cambio de color en las letras del título del Hero:** efecto donde las letras del título cambian de color (gradiente animado o transición de color por letra), como refuerzo visual del titular.
- [ ] Micro-interacciones consistentes en botones, enlaces y tarjetas (hover states, transiciones suaves) para reforzar la sensación premium.

---

## 7. Notas de flujo de trabajo para el desarrollador

- Puedes **iterar sobre el proyecto con Claude cuantas veces sea necesario** — dale instrucciones directas sobre contenido, estilo, animaciones o estructura, revisa el resultado y sigue ajustando hasta lograr lo especificado en este documento. No se espera un resultado perfecto a la primera iteración.
- Prioridad de tareas técnicas antes de cerrar el proyecto:
  - [ ] Quitar el fondo de `imagenes/logo.png` (dejarlo transparente) y usar esa versión en navbar, footer, favicon y loader.
  - [ ] Confirmar con el cliente el número de teléfono/WhatsApp principal a mostrar.
  - [ ] Verificar que el sitio sea responsive (mobile-first, ya que buena parte de los usuarios reservará desde celular).
