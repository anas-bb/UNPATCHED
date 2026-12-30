<div align="center">

  <picture>
    <source media="(prefers-color-scheme: dark)"
            srcset="./assets/branding/logos/napcom-dark.svg">
    <source media="(prefers-color-scheme: light)"
            srcset="./assets/branding/logos/napcom.svg">
    <img src="./assets/branding/logos/napcom.svg"
         alt="NAPCOM"
         width="400">
  </picture>

  <h1>UNPATCHED</h1>

  <p>
    <em>Cada actualización te acerca más a tu eliminación.</em>
  </p>

  <p>
    <a href="./README.md">English</a> |
    <strong>Español</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Estado-Preproducci%C3%B3n-FFD43B?style=for-the-badge"
         alt="Estado: Preproducción">
    <img src="https://img.shields.io/badge/Plataforma-Web-2E3192?style=for-the-badge"
         alt="Plataforma: Web">
    <img src="https://img.shields.io/badge/G%C3%A9nero-Plataformas_y_puzles-4148BC?style=for-the-badge"
         alt="Género: Plataformas y puzles">
  </p>

</div>

---

## 🎮 Sobre el videojuego

**UNPATCHED** es un videojuego de plataformas y puzles 2D
en el que controlas a **NULL**, un error de programación que
ha adquirido conciencia propia dentro de un videojuego
en desarrollo.

Cada actualización transforma el mundo que te rodea.
Desaparecen plataformas, se introducen nuevas reglas y
herramientas de depuración cada vez más agresivas amenazan
tu existencia.

¿Tu mayor ventaja? Puedes manipular las propias herramientas
con las que se construyó tu universo.

Copia plataformas, modifica el entorno y aprovecha
comportamientos inesperados para sobrevivir al lanzamiento
de la versión definitiva.

> ¿Y si un error de programación no quisiera ser corregido?

### Estado del proyecto

🚧 **Actualmente en fase de preproducción.**

UNPATCHED se está desarrollando como un proyecto académico
que explora el desarrollo de videojuegos, la inteligencia
artificial, la ingeniería de software y el control de versiones.

---

## 💻 La historia

```console
EDEN ENGINE v0.1.0
Project: EDEN_final_ahora_si

Initializing environment...

[ OK ] Loading assets
[ OK ] Loading physics
[ OK ] Loading entities

[WARN] Unexpected entity detected.

Entity ID: NULL
Type: Undefined
Status: Alive

> Remove entity

[ERROR] Entity still in use.
```

Nueve semanas. Una fecha de entrega. Un error inesperado.

Nacho Vidal, estudiante de primero de Desarrollo de Aplicaciones
Web, está trabajando en **PROJECT EDEN**, un videojuego académico
desarrollado con ayuda de inteligencia artificial.

Todo parece ir según lo previsto hasta que una entidad inesperada
aparece dentro del juego.

Se mueve por su cuenta.
Manipula objetos.
Recuerda partidas anteriores.

Todos los intentos de eliminarla fracasan.

A medida que se acerca la fecha de entrega, Nacho desarrolla
herramientas cada vez más agresivas para solucionar el problema.

Mientras tanto, en algún lugar de su código, algo intenta
desesperadamente mantenerse con vida.

> Tú eres ese algo.

## 👾 Personajes

### NULL — El error

Una misteriosa entidad que ha adquirido conciencia propia
dentro de PROJECT EDEN.

Incapaz de hablar, NULL se comunica mediante movimientos e
interacciones con el entorno. Su capacidad para manipular el
editor del juego lo convierte en algo que Nacho jamás había
programado.

**Objetivo:** Sobrevivir a la siguiente actualización.

### Nacho Vidal — El desarrollador

Un estudiante de Desarrollo de Aplicaciones Web de 18 años
que intenta terminar su proyecto académico antes de la fecha
de entrega.

Su presencia se manifiesta mediante un cursor, comentarios
de código, mensajes de terminal y modificaciones del mundo
en tiempo real.

**Objetivo:** Entregar un videojuego funcional.

### THE PATCH — La corrección automática

Un sistema de limpieza automatizado diseñado para eliminar
entidades inesperadas antes del lanzamiento de la versión
definitiva de PROJECT EDEN.

Cumple sus instrucciones de manera implacable.

**Objetivo:** Cero errores. Cero excepciones.

---

## 🕹️ Mecánicas de juego

UNPATCHED combina las plataformas 2D tradicionales con puzles
ambientales inspirados en la programación y el desarrollo
de software.

Las siguientes mecánicas están previstas para el prototipo inicial.

### Copiar y pegar

NULL puede duplicar determinados objetos y colocarlos en
otras partes del escenario.

Construye puentes, alcanza plataformas inaccesibles y descubre
formas alternativas de superar obstáculos.

### Gestión de memoria

Cada objeto duplicado consume memoria RAM virtual.

Inicialmente, NULL solo puede mantener una copia activa
simultáneamente. El jugador deberá recuperar y reutilizar
la memoria disponible para avanzar por cada nivel.

### Entorno dinámico

El desarrollador puede modificar el mundo durante la partida.

Las plataformas pueden desaparecer, los objetos pueden eliminarse
y algunos elementos de la interfaz pueden volverse interactivos.

### Actualizaciones de software

Cada capítulo representa una nueva versión de PROJECT EDEN,
introduciendo nuevas mecánicas, cambios en el entorno y amenazas.

### Supervivencia

Evita ser eliminado, supera las herramientas de depuración
y alcanza el objetivo final antes de que el sistema complete
su proceso de limpieza.

Caer al vacío o ser eliminado reinicia la sala actual.
El jugador dispone de intentos ilimitados.

## ⌨️ Controles

| Tecla                 | Acción                                   |
| --------------------- | ---------------------------------------- |
| `A` / `D` o `←` / `→` | Desplazarse                              |
| `Espacio`             | Saltar                                   |
| `C`                   | Copiar el objeto válido más cercano      |
| `Flechas`             | Posicionar el objeto copiado             |
| `V`                   | Confirmar la colocación                  |
| `X`                   | Eliminar la copia activa y recuperar RAM |
| `R`                   | Reiniciar la sala actual                 |
| `Esc`                 | Pausar o cancelar la colocación          |
| `Enter`               | Empezar, reintentar o reiniciar el juego |

> Los controles se encuentran en fase de diseño y podrían
> cambiar durante el desarrollo.
