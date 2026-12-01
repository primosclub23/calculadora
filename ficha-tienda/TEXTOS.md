# Ficha de la Chrome Web Store — Calculadora Retro

Textos listos para copiar y pegar en el panel del desarrollador
(https://chrome.google.com/webstore/devconsole).

---

## Nombre
Calculadora Retro

## Resumen (máx. 132 caracteres) — ya está en `manifest.json` → `description`
Calculadora de bolsillo clásica a un clic: historial de operaciones, 4 sonidos de teclas, atajos de teclado y copia del resultado.

*(130 caracteres)*

## Categoría
Herramientas

## Idioma
Español

## Descripción

Calculadora Retro es una calculadora rápida y bonita que vive en la barra de Chrome. Ábrela con un clic (o con Alt+Shift+C), haz la cuenta y sigue con lo que estabas haciendo, sin abrir pestañas nuevas ni buscar «calculadora» en Google.

Tiene el aspecto de una calculadora de bolsillo clásica: pantalla ámbar que brilla, teclas con relieve y un rollo de papel para el historial.

Funciones principales:
• Suma, resta, multiplicación, división, porcentajes y cambio de signo.
• Historial con tus últimas 30 operaciones: toca una línea para volver a usar su resultado.
• 4 sonidos de teclas (Clásico, Mecánico, Suave y 8-bit) o silencio.
• Tecla ⌫ para borrar el último número si te equivocas.
• Uso completo con el teclado: números, + − × ÷, Enter, Esc, % y borrar.
• Copia el resultado con un clic en la pantalla o con Ctrl+C.
• Formato español: 1.234,56 (puedes escribir el decimal con punto o con coma).
• Recuerda el último resultado al volver a abrirla.
• Cálculos sin errores de redondeo típicos (0,1 + 0,2 = 0,3).

Privacidad: no pide ningún permiso, no recoge datos y funciona sin conexión. Todo se guarda solo en tu navegador.

---

## Imágenes (en esta carpeta)

| Campo de la tienda | Archivo | Tamaño |
|---|---|---|
| Icono de la tienda | `../icons/icon128.png` | 128×128 |
| Captura 1 | `captura-1-calculadora.png` | 1280×800 |
| Captura 2 | `captura-2-historial.png` | 1280×800 |
| Captura 3 | `captura-3-sonidos.png` | 1280×800 |
| Captura 4 | `captura-4-teclado.png` | 1280×800 |
| Captura 5 | `captura-5-copiar.png` | 1280×800 |
| Mosaico promocional pequeño | `mosaico-440x280.png` | 440×280 |
| Imagen de marquesina | `marquesina-1400x560.png` | 1400×560 |

Las capturas usan la calculadora real (no son dibujos). Para regenerarlas tras un cambio:
`node ficha-tienda/fuente/generar.js`

---

## Pestaña «Prácticas de privacidad»

- **Propósito único:** Calculadora para hacer cuentas rápidas desde la barra del navegador.
- **Permisos:** ninguno (no hay que justificar nada).
- **Código remoto:** No, no uso código remoto.
- **Uso de datos:** no se recoge ningún dato del usuario (dejar todas las casillas sin marcar) y marcar las tres certificaciones.

## Campos adicionales (recomendado por Google para generar confianza)
- **Sitio web:** pendiente (puede ser la página del repositorio en GitHub o una página sencilla).
- **URL de asistencia:** pendiente (por ejemplo, un correo de contacto o la página de "Issues" del repositorio).

## Lo que Google pide y cómo se cumple
- Resumen concreto, sin frases tipo «la mejor extensión»: ✔
- Descripción = párrafo + lista corta de funciones, sin relleno de palabras clave: ✔
- Icono sencillo, sin capturas dentro, coherente con la marca: ✔
- 5 capturas 1280×800, nítidas, esquinas cuadradas, toma completa, poco texto, enseñan la experiencia real: ✔
- Imágenes promocionales con colores saturados, sin blanco ni gris claro, región completa, sin «Nº 1» ni «Selección del editor»: ✔
- Misma marca (colores ámbar/naranja sobre marrón oscuro) en icono, capturas y promocionales: ✔
