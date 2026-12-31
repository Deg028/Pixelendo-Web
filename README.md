# Pixelendo-Web

Sitio de fans sobre Nintendo: un recorrido por doce juegos icónicos, de 1994 a 2023, y por tres de las personas que los hicieron. Está hecho con HTML, CSS y JavaScript, sin frameworks ni dependencias.

> Sitio de fans sin afiliación con Nintendo. Los juegos, personajes e imágenes pertenecen a sus dueños.

## Qué tiene

- **Juegos icónicos**: doce juegos en el orden en que salieron, dentro de una consola tipo Switch. Se recorren con la cruceta, con los botones de la pantalla o con la rueda del ratón, y un contador indica la posición ("1–4 de 12"). Cada tarjeta lleva a su artículo en Wikipedia.
- **Creadores de Nintendo**: Shigeru Miyamoto, Satoru Iwata y Eiji Aonuma.
- **Dónde comprar**: enlace a la tienda oficial de Nintendo.
- **Contacto**: formulario que se envía con [Formspree](https://formspree.io) sin salir de la página, con errores en español debajo de cada campo.
- **Modo oscuro**: sigue la preferencia del sistema y recuerda la elección del visitante.
- **Accesibilidad**: enlace para saltar al contenido, foco visible, menú que marca la sección actual, respeto por "reducir movimiento" y contenido visible aunque JavaScript no cargue.

## Verlo en local

No necesita instalación. Basta con abrir `index.html` en el navegador o servir la carpeta:

```bash
python -m http.server 4330
```

y entrar a http://localhost:4330.

## Estructura

```
index.html        Página completa
css/styles.css    Estilos (claro, oscuro, celular y tablet)
js/script.js      Modo oscuro, menú, carrusel, animaciones y formulario
img/              Portadas y fotos en WebP, logo, favicon
```

## Conectar el formulario

1. Crea un formulario en [formspree.io](https://formspree.io).
2. En `index.html`, reemplaza `TU_ID_DE_FORMSPREE` en el `action` del formulario por el ID que te da Formspree.

Mientras no tenga un ID, el formulario avisa al visitante que todavía no está conectado y no pierde lo que escribió.

## Revisión de diseño

El 30 de diciembre de 2026 se hizo una crítica de diseño de la página con la skill `impeccable` (revisión de diseño más escaneo automático).

**Puntuación inicial: 10 de 32 (deficiente)**, con 64 hallazgos:

| Prioridad | Hallazgos | Estado | Commit |
|---|---|---|---|
| Arreglar primero (P0 y P1) | 8 | Resueltos, salvo conectar Formspree | `407fabb` |
| Vale la pena arreglar (P2) | 31 | Resueltos | `a1eae56` |
| Detalles finales (P3) | 25 | Resueltos, salvo la portada de Pokémon Rubí | `59b2a94` |

### Pendiente

- [ ] **F1**: poner el ID de Formspree en el formulario (ver [Conectar el formulario](#conectar-el-formulario)).
- [ ] **F64**: cambiar la portada de Pokémon Rubí (`img/pkmruby.jpg`, 190×281) por una de unos 420 px de ancho.
- [ ] Volver a pasar la crítica para medir la nueva puntuación.

<details>
<summary>Los 64 hallazgos</summary>

✅ resuelto · ⏳ pendiente

| ID | Prioridad | Problema encontrado | Estado |
|---|---|---|---|
| F1 | P0 | El formulario enviaba a `#`, daba error y perdía el mensaje | ⏳ Envío con Formspree listo; falta el ID |
| F2 | P1 | La rueda del ratón quedaba atrapada sobre el carrusel | ✅ |
| F3 | P1 | El trackpad no movía el carrusel | ✅ |
| F4 | P1 | Las tarjetas no mostraban el título; en pantallas táctiles no se veía la información | ✅ |
| F5 | P1 | "Inicio" no llevaba a ningún lado (`#Inicio` contra `id="inicio"`) | ✅ |
| F6 | P1 | El encabezado fijo tapaba los títulos al navegar | ✅ |
| F7 | P1 | Encabezado de 213 px en celular y enlaces de 17 px | ✅ |
| F8 | P1 | Foco invisible en el botón de tema | ✅ |
| F9 | P2 | El botón de tema se anunciaba como "Luna", sin `aria-pressed` | ✅ |
| F10 | P2 | Foco de los campos del formulario casi invisible | ✅ |
| F11 | P2 | Foco de las tarjetas invisible | ✅ |
| F12 | P2 | Dos `h1`, `h3` antes de `h2` y subtítulos como `h2` | ✅ |
| F13 | P2 | Textos alternativos confusos | ✅ |
| F14 | P2 | El lector de pantalla leía "X Y A B" de los Joy-Con | ✅ |
| F15 | P2 | Placeholder con contraste 2.47:1 en modo oscuro | ✅ |
| F16 | P2 | Rojo sobre gris con contraste 4.3:1 | ✅ |
| F17 | P2 | Sin JavaScript, casi la mitad del texto quedaba invisible | ✅ |
| F18 | P2 | Las animaciones se repetían y no respetaban "reducir movimiento" | ✅ |
| F19 | P2 | Orbitron usada como texto corrido a 12–13 px | ✅ |
| F20 | P2 | Textos de 11–12 px | ✅ |
| F21 | P2 | Campos de 12 px que hacían zoom en iOS | ✅ |
| F22 | P2 | Faltaban acentos y signos | ✅ |
| F23 | P2 | Nombres de juegos incorrectos o abreviados | ✅ |
| F24 | P2 | Fechas de distintas regiones y versiones | ✅ |
| F25 | P2 | Dos títulos apilados, `<center>` y `<hr>` | ✅ |
| F26 | P2 | Las etiquetas del menú no coincidían con los títulos de sección | ✅ |
| F27 | P2 | La portada mostraba el logo de Nintendo, sin propuesta ni botón | ✅ |
| F28 | P2 | La sección de compra no tenía botón; la moneda era el único enlace | ✅ |
| F29 | P2 | El carrusel no tenía controles ni indicador de posición | ✅ |
| F30 | P2 | La consola desaparecía en celular | ✅ |
| F31 | P2 | Secciones pegadas a los bordes en celular | ✅ |
| F32 | P2 | Tarjeta huérfana y sección de 1800 px en celular | ✅ |
| F33 | P2 | El panel de información tapaba toda la portada | ✅ |
| F34 | P2 | Los juegos no seguían ningún orden | ✅ |
| F35 | P2 | El modo oscuro perdía el rojo y el logo | ✅ |
| F36 | P2 | Enlaces rotos o equivocados | ✅ |
| F37 | P2 | La página pesaba ~6 MB, sin carga diferida ni dimensiones | ✅ |
| F38 | P2 | Imágenes cargadas de sitios externos; champiñón descargado sin mostrarse | ✅ |
| F39 | P2 | El formulario aceptaba "a@b" y no tenía autocompletado | ✅ |
| F40 | P3 | Descripciones genéricas de los juegos | ✅ |
| F41 | P3 | Enlaces externos sin aviso | ✅ |
| F42 | P3 | Parámetros de seguimiento (`gclid`) en las URL | ✅ |
| F43 | P3 | Pesos de Poppins que no se usaban | ✅ |
| F44 | P3 | Imágenes sin usar en `img/` | ✅ |
| F45 | P3 | Botones del Joy-Con en cuadrícula en vez de rombo | ✅ |
| F46 | P3 | Fotos de los creadores de distinta altura | ✅ |
| F47 | P3 | La animación de entrada anulaba el efecto al pasar el ratón | ✅ |
| F48 | P3 | Destello del tema claro al cargar en modo oscuro | ✅ |
| F49 | P3 | El ícono luna/champiñón del tema era confuso | ✅ |
| F50 | P3 | El menú no marcaba la sección actual | ✅ |
| F51 | P3 | Edad en el pie de página y sin aviso de sitio de fans | ✅ |
| F52 | P3 | Sin favicon ni meta description | ✅ |
| F53 | P3 | Sin `preconnect` a Google Fonts | ✅ |
| F54 | P3 | Errores del formulario en globos del navegador | ✅ |
| F55 | P3 | Título de contacto pegado al formulario | ✅ |
| F56 | P3 | Título "Formulario de Contacto" | ✅ |
| F57 | P3 | El reset de CSS quitaba el estilo a `strong` y `em` | ✅ |
| F58 | P3 | Uso de `!important` | ✅ |
| F59 | P3 | El logo no llevaba al inicio | ✅ |
| F60 | P3 | Sin enlace para saltar al contenido | ✅ |
| F61 | P3 | "Bienvenido" en vez de un saludo neutro | ✅ |
| F62 | P3 | Espaciado de letras excesivo | ✅ |
| F63 | P3 | Jerarquía de tamaños plana (16 / 18.7 / 20 px) | ✅ |
| F64 | P3 | Portada de Pokémon Rubí agrandada y borrosa | ⏳ Falta una imagen más grande |

</details>

## Autor

Hecho por David Gomez · [GitHub](https://github.com/Deg028) · [Portafolio](https://portafolio-deg.vercel.app)
