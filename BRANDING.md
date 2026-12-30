# NAPCOM · Identidad visual del estudio

**UNPATCHED · Práctica RA4 · 29–30 de diciembre de 2026**

![Logotipo de NAPCOM con Nappy dormido en la O](assets/branding/logos/napcom.png)

**Diseño y ejecución vectorial** — Anas Baazzy Benbya en VectorCraft 0.27.0 sobre Fedora. Anas propuso el nombre, eligió la tipografía, dibujó la mascota, ajustó las variantes y realizó las exportaciones. La IA aportó ideas, instrucciones y revisión de capturas. Codex instaló fuentes, preparó una comparativa auxiliar, comprobó los archivos, los organizó y redactó esta guía. El [registro de IA](IA_LOG.md) recoge las decisiones y las correcciones.

## 1. De dónde sale NAPCOM

El equipo quería una firma colectiva. Anas propuso una parodia del nombre Capcom mediante *nap*, «siesta» en inglés. La broma encaja con la historia de un estudiante que intenta terminar un juego en equipo a última hora. El amarillo y el azul evocan los juegos arcade. La composición se construyó en VectorCraft a partir de texto, trazos y formas propias.

La primera propuesta del [guion](HISTORIA.md) situaba el sueño en la N. Durante el diseño se eligió la **O** porque su hueco ya parecía una boca bostezando. Con dos párpados y tres Z apareció Nappy. La letra sigue cumpliendo su función al leer el nombre y también sirve como icono independiente. Esta es la versión gráfica elegida. El arranque animado y el eslogan «We make games. Sometimes.» siguen siendo ideas.

NAPCOM identifica al estudio. NULL protagoniza [UNPATCHED](DISENO.md). La paleta de esta página corresponde a la firma del estudio.

## 2. Cómo se construyó el logotipo

![Pruebas de NAPCOM, de arriba abajo Source Sans 3, Archivo Black y Kanit](design/branding/typography.png)

La mesa de propuestas conserva tres pruebas. Source Sans 3 dejaba más espacio en el interior de las letras. Archivo Black daba más peso y anchura al conjunto. Anas eligió **Kanit Black**, la tercera, por sus trazos gruesos y la forma compacta de la O. Russo One también se instaló y se probó en una comparativa auxiliar.

### Construcción por capas

En una mesa RGB de 1920 × 1080 px, escribir NAPCOM en mayúsculas a 250 pt. Ajustar el espaciado general a 50 en el campo VA. Las tres copias comparten texto, tamaño y espaciado. La tabla describe el orden de delante hacia atrás.

| Elemento | Relleno | Trazo | Posición |
| --- | --- | --- | --- |
| Letras | Nappy Yellow | Ninguno | Referencia |
| Contorno | Arcade Blue | 30 pt, uniones redondas | Misma posición |
| Profundidad | Midnight Blue | 30 pt, uniones redondas | 12 px hacia abajo |

El primer ensayo aplicaba un trazo de 20 pt directamente sobre el texto. El azul invadía el amarillo y reducía los huecos de la A y la P. Al colocar el trazo detrás, la copia superior conserva la silueta amarilla. Con el espaciado inicial algunas letras se tocaban. Al aumentarlo, la banda azul mantuvo unido el conjunto mientras las caras amarillas se separaron. Las esquinas redondeadas y la copia inferior aportan volumen sin degradados.

### Nappy

1. Bloquear la base. Dibujar con la pluma dos curvas Bézier abiertas sobre la boca. Usar extremos redondos, sin relleno. Como referencia inicial, cada párpado mide unos 35 px de ancho, con unos 10 px de caída y un trazo de 7 pt.
2. Mantener el hueco de la O como boca. Colocar tres Z de Kanit Black en diagonal ascendente. La propuesta inicial fue 24, 38 y 56 pt con giros de −10°, 8° y −12°. Conservarlas separadas en el editable para poder animarlas.
3. Duplicar el conjunto y convertir el texto de la copia en trazados. Aislar las tres O superpuestas, los ojos y las Z. Conservar el hueco interior de cada O.
4. En una mesa de 1024 × 1024 px, escalar con las proporciones bloqueadas y los efectos y trazos activados. El conjunto ocupa unos 850 px de alto. Revisar la lectura de la cara a tamaño reducido.

## 3. Paleta y variantes

![Paleta corporativa y aplicación de los colores a Nappy](design/branding/color-palette.png)

| Color | HEX | Aplicación |
| --- | --- | --- |
| Nappy Yellow | `#FFD43B` | Letras y cara en ambas variantes |
| Arcade Blue | `#2E3192` | Contorno y Z sobre claro, párpados en ambas variantes |
| Midnight Blue | `#171956` | Profundidad sobre claro |
| Dream Blue | `#4148BC` | Contorno sobre oscuro |
| Deep Dream | `#252978` | Profundidad sobre oscuro |
| Sleep Lavender | `#9298FF` | Z sobre oscuro |
| Night Background | `#0B1020` | Fondo de presentación para probar el contraste |

**Fondo oscuro.** En la primera prueba se perdían las Z y la sombra. Se aclararon ambas y el contorno. El sufijo `-dark` indica el fondo de destino. El fondo se dibuja por separado para poder cambiarlo en el juego.

**Monocromo.** Se retiraron el contorno y la profundidad, se compactó la palabra y se acercaron las Z. Los ojos se recortaron en la O mediante una resta de formas. Sobre un fondo de color, los párpados y la boca dejan ver ese color. La variante usa negro `#000000` y transparencia.

![Versión monocromática para superficies claras](assets/branding/logos/napcom-mono.png)

**Composición de la guía.** Las muestras de 320 × 180 px se distribuyeron en cuatro columnas con márgenes laterales de 104 px y separaciones de 144 px. Las posiciones X de referencia son 104, 568, 1032 y 1496 px. Los textos se alinearon a la izquierda de cada muestra. La cuarta posición superior enseña los colores aplicados a la mascota.

## 4. Archivos y mesas de trabajo

| Mesa | Uso | Archivos finales |
| --- | --- | --- |
| 01 · Logo | Superficies claras | [SVG](assets/branding/logos/napcom.svg) · [PNG](assets/branding/logos/napcom.png) |
| 02 · Nappy | Mascota sobre claro | [SVG](assets/branding/mascot/nappy.svg) · [PNG](assets/branding/mascot/nappy.png) |
| 03 · Logo-Fondo | Superficies oscuras | [SVG](assets/branding/logos/napcom-dark.svg) · [PNG](assets/branding/logos/napcom-dark.png) |
| 04 · Propuestas-Fuentes | Comparación tipográfica | [PNG](design/branding/typography.png) |
| 05 · Nappy-Fondo | Mascota sobre oscuro | [SVG](assets/branding/mascot/nappy-dark.svg) · [PNG](assets/branding/mascot/nappy-dark.png) |
| 06 · Logo-Monochrome-v1 | Una tinta | [SVG](assets/branding/logos/napcom-mono.svg) · [PNG](assets/branding/logos/napcom-mono.png) |
| 07 · Brand-Colors | Guía de color | [PNG](design/branding/color-palette.png) |

En [design/source](design/source) se conservan el documento principal [LOGO.vectorcraft](design/source/LOGO.vectorcraft), la [copia de trabajo](design/source/LOGO%20copy.vectorcraft) y las versiones [LOGO1](design/source/LOGO1.vectorcraft) y [PROPUESTAS-FUENTES-LOGO](design/source/PROPUESTAS-FUENTES-LOGO.vectorcraft). Para futuros cambios, partir del principal y conservar una copia editable antes de convertir texto en formas.

## 5. Repetir la exportación

En VectorCraft, usar **File → Export → Export for Screens**, por mesas, sin sangrado y con subcarpetas por formato. Usar `design/exports/` como destino temporal. La carpeta se puede crear al exportar. Git omite las carpetas vacías.

- **Recursos del juego**. Seleccionar `1-3,5-6`. En una copia, convertir todo el texto a trazados, incluidas las Z. Ocultar los fondos dibujados, desactivar *Include Artboard Fill* y exportar PNG a 1× y SVG. Deben salir diez archivos.
- **Documentación**. Seleccionar `4,7`. Exportar únicamente PNG a 1× con *Include Artboard Fill*. Para asegurar el blanco, colocar detrás de cada mesa un rectángulo blanco sin trazo de 1924 × 1084 px centrado. Los 2 px de exceso por lado quedan fuera del recorte.
- **Publicación**. Revisar el resultado y trasladar los archivos con los nombres de la tabla. Los logotipos conservan la mesa completa de 1920 × 1080. Tener en cuenta el margen transparente al posicionarlos. Las mascotas conservan 1024 × 1024.

### Incidencias y pruebas del 30/12/2026

| Prueba | Problema encontrado | Resultado tras corregir |
| --- | --- | --- |
| Comparar colores | El logo principal usaba `#FFD500` | Los cuatro diseños en color usan `#FFD43B` |
| Revisar los SVG | Quedaba texto que dependía de Kanit | Cinco SVG sin texto ni referencias tipográficas. Se compararon con los PNG mediante un renderizado local |
| Probar transparencia | Los ojos blancos ocultaban el fondo en el diseño inicial | La versión final monocroma deja pasar el fondo por ojos y boca |
| Inspeccionar los bordes | Con el rectángulo del tamaño exacto de la mesa quedaban franjas de un píxel | Ambos PNG de documentación tienen alfa 255 en toda la imagen y bordes blancos |
| Organizar archivos | Había nombres de exportación y originales dispersos | Se verificó el contenido de los 16 archivos mediante SHA-256 antes y después de moverlos |

Queda pendiente comprobar la lectura a tamaño de juego y en la proyección de clase. El resultado actual incluye cinco diseños estáticos y dos láminas de documentación.

## 6. Créditos y licencias

Diseño vectorial de NAPCOM y Nappy realizado por Anas Baazzy Benbya. La referencia a Capcom forma parte del juego de palabras. El proyecto no incluye archivos de las fuentes. Para editar los textos originales, consultar las familias y sus licencias SIL Open Font License 1.1.

| Familia | Autoría | Licencia |
| --- | --- | --- |
| Kanit | The Kanit Project Authors | [OFL](https://github.com/google/fonts/blob/main/ofl/kanit/OFL.txt) |
| Source Sans 3 | Adobe | [OFL](https://github.com/google/fonts/blob/main/ofl/sourcesans3/OFL.txt) |
| Archivo Black | The Archivo Black Project Authors | [OFL](https://github.com/google/fonts/blob/main/ofl/archivoblack/OFL.txt) |

Al preparar el README del juego, incluir la autoría de los gráficos, los créditos tipográficos y un enlace a esta guía. La licencia de distribución del trabajo gráfico del equipo queda por decidir.
