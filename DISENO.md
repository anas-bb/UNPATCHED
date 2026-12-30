# UNPATCHED · Diseño de juego 0.3
*Every update brings you closer to deletion.*

29/12/2026 · RA4 · Borrador para revisar entre los tres integrantes

## La partida

En PROJECT EDEN, un videojuego en construcción, un error acaba de cobrar conciencia. Se llama NULL. Es el segundo jugador de un modo cooperativo descartado. Nacho, el estudiante que intenta borrarlo, descubre que NULL lo entiende y se une a él para salvarlo de THE PATCH, la limpieza automática que programó. [Guion y finales](HISTORIA.md).

**Plataformas y puzles 2D de vista lateral para una persona.** La interfaz del editor también forma parte del escenario. Si tiene el símbolo de copia, hasta una barra de progreso puede convertirse en suelo.

### La primera sala

Al pulsar Enter, NULL cae sobre una cuadrícula. Un abismo separa al jugador de la salida. En la otra orilla hay una plataforma marcada con dos cuadrados superpuestos. Pulsa C para copiarla. Aparece una silueta que puedes mover con las flechas. Pulsa V para colocarla en el hueco y salta sobre ella. El desarrollador escribe «I never programmed that.»

En el segundo hueco necesitas otra plataforma y la RAM está llena. Desde tierra firme puedes recuperar la copia anterior con X. Al reutilizarla descubres cómo resolver el resto del juego.

### Reglas propuestas para probar

- A/D o flechas para caminar, espacio para saltar. Desde suelo firme, C selecciona el original marcado más cercano y abre el modo de colocación.
- NULL se queda quieto. Las flechas mueven la silueta por la cuadrícula visible. V confirma y Esc cancela. Una posición que invade un sólido, una trampa o a NULL muestra una cruz y no consume memoria.
- Una copia ocupa el único hueco de RAM. X la retira desde suelo firme original. El original permanece. Al llenarse la RAM, el indicador recuerda cómo liberarla.
- Caer o ser eliminado reinicia la sala con la RAM vacía. R permite reintentarlo y Esc fuera del editor abre la pausa. Intentos ilimitados.
- Cruzar la salida abre la siguiente sala. En la última, llegar al núcleo antes del 100 % permite escapar. Si el parche termina, se muestra PATCHED y Enter repite la sala. Tras ganar, Enter reinicia la aventura.

### Alcance inicial

1. **Hello World** enseña a construir y reutilizar el puente sin presión.
2. **Security Patch** introduce el cursor. Marca una plataforma durante tres segundos antes de borrarla. Hay que anticipar dónde aterrizar. El aviso continúa durante la colocación. En la salida segura, dos saltos permiten a NULL responder a Nacho. El cursor blanco de Nacho se convierte en aliado. El rojo con una cruz pertenece al parche.
3. **Final Release** combina ambas reglas. La última sala carece de plataformas marcadas. El símbolo aparece en la barra del parche. Copiarla crea un puente de longitud fija sin detener la cuenta atrás.

Primera prueba con figuras simples. Comprobar si otra persona cruza ambos huecos sin ayuda verbal, entiende por qué se llena la RAM y puede recuperarse de una mala colocación. Después probar el cursor y el desenlace. Las ampliaciones se conservan en [IDEAS.md](IDEAS.md).

---

## Guía visual y pantallas

**Pixel art de un editor en construcción.** Resolución interna propuesta de 640 × 360, cuadrícula de 16 × 16 y NULL de 16 × 24 píxeles. Escalado entero cuando sea posible. Tipografía monoespaciada del sistema, con texto legible sin distorsión.

| Color | Función y señal visual |
| --- | --- |
| #0B1020 | Fondo del editor |
| #263451 | Cuadrícula y paneles |
| #91A4BE | Suelo original de borde continuo |
| #F4F7FF | Texto y silueta de NULL con dos ojos oscuros |
| #43E8FF | Objeto copiable con dos cuadrados superpuestos |
| #FF59C7 | Estela de NULL y contorno discontinuo de las copias |
| #FF596B | Peligro con cruz o cuenta atrás |
| #65F5A4 | Salida con flecha y colocación válida con marca de verificación |

**Inicio** · Presentación opcional de NAPCOM, terminal de arranque, título, controles y «PRESS ENTER TO EXIST».

**Partida** · Versión y RAM arriba, escenario en el centro y comentarios del desarrollador abajo. La barra del parche ocupa una franja superior en la última sala. El cursor blanco de Nacho se mueve a mano alzada. El rojo del parche avanza en línea recta.

**Pausa** · Reanudar, ver controles o reiniciar la sala. Navegación con flechas y Enter.

**Final** · La terminal muestra el resultado y la acción de Enter. Al ganar, el registro cambia de «Unknown entity detected» a «Ignore and continue».

**Sonido y movimiento** · Pulsos distintos para copiar, pegar y rechazar. Aviso visual y sonoro antes del borrado. Reservar la distorsión para transiciones breves. Evitar que tape el salto o las instrucciones.
