# UNPATCHED · Guion narrativo 0.2

*Every update brings you closer to deletion.*

29/12/2026 · Documento de trabajo · [Diseño jugable](DISENO.md) · [Archivo de ideas](IDEAS.md) · [Registro de IA](IA_LOG.md)

**Decisión de Anas.** El desarrollador es una persona corriente que acaba convirtiéndose en aliado de NULL. Anas eligió el nombre Nacho Vidal. Las escenas, los diálogos y las reglas de los finales son propuestas para revisar jugando. El reparto es ficticio. Los diálogos se escriben aquí en castellano para trabajar el guion. El idioma de publicación queda abierto.

## Firma del estudio · NAPCOM

Nombre provisional del equipo. La parodia de Capcom juega con *nap* (siesta). Una N de píxeles se queda dormida y dos pequeños pulsos la despiertan. Son los mismos dos clics que Nacho usará para comunicarse con NULL. El rótulo se puede saltar con Enter.

~~~text
NAPCOM
Checking team status...
[1/3] ONLINE
[2/3] SLEEPING
[3/3] SLEEPING

Starting anyway...
~~~

La broma termina antes del arranque de EDEN. Los créditos identifican al equipo real y sus aportaciones por separado. Nacho Vidal es un estudiante ficticio con diseño propio.

## La historia en un minuto

A Nacho Vidal le quedan nueve semanas para entregar un videojuego hecho con ayuda de IA. Su idea para PROJECT EDEN es sencilla. Dos personajes se turnan para construir puentes y llegar juntos a casa. La primera noche dibuja dos cuadrados con ojos para probar las animaciones. Al segundo le pone un nombre provisional, lo deja en blanco y se va a dormir.

En la tercera semana, harto de esperar a que el grupo encuentre una tarde para reunirse, Nacho recorta el proyecto a un solo jugador. Borra al compañero. Al volver a ejecutar el juego, el hueco reservado para el segundo jugador sigue ahí. El motor lo rellena con su figura de prueba y escribe NULL donde debería ir el nombre.

Cada vez que Nacho lo borra, vuelve. Cada vez que vuelve, recuerda un poco más. El día que Nacho descubre que puede hablar con él, ya ha programado una limpieza automática para la entrega. Para salvarlo tendrán que acabar juntos el juego cooperativo que Nacho había dado por perdido.

## Reparto y reglas del mundo

**NULL** es el segundo jugador. Quiere seguir existiendo. Tiene dos ojos, una memoria obstinada y una mala costumbre de imitar al cursor. Se expresa mirando, saltando y colocando objetos. El jugador decide cuándo responde. Reservamos sus primeras palabras para después de los créditos.

**Nacho Vidal**, 18 años, estudiante de primero de DAW. Quiere enseñar algo que funcione el día de la presentación. Le da vergüenza pedir ayuda y responde «ya lo hago yo» antes de que nadie conteste. Nombra todos sus archivos «final» y deja comentarios para el Nacho de mañana. Al principio habla de NULL en tercera persona. Cuando por fin le dice «tú», deja de llamarlo error. Solo vemos su cursor blanco, sus mensajes y lo que cambia en el escenario.

**THE PATCH** es la rutina que Nacho preparó para quitar objetos de prueba antes de exportar. Elimina las entidades sin nombre cuando la barra llega al 100 %. Una vez iniciada la exportación, el editor bloquea los cambios en el código. Cancelarla cerraría la única sesión que conserva los recuerdos de NULL. Nacho aún puede señalar objetos y compartir herramientas de prueba. Su cursor blanco tiembla y duda. El del parche es rojo, lleva una cruz y avanza en línea recta.

**El asistente de IA** aparece en un chat ficticio con respuestas escritas de antemano. Su sugerencia de limpiar los objetos de prueba es razonable con los datos que Nacho le ha dado. Nacho decide qué ejecutar. La historia nunca explica por qué NULL tiene conciencia.

## Guion por capítulos

### v0.1.0 · Hello World · Semana 3

**Apertura.** Sobre negro, se oyen dos pulsaciones. La primera enciende unos ojos. La segunda enciende otros. El primer par desaparece al cargar la terminal.

~~~text
EDEN ENGINE v0.1.0
Project: EDEN_final_ahora_si
Players expected: 1
Players found: 2
P2.name = NULL
> Remove P2
[ERROR] Entity still in use.

UNPATCHED
[ PRESS ENTER TO EXIST ]
~~~

NULL cae en la sala de pruebas. Sobre la primera plataforma hay un «2» medio borrado. El jugador copia la pieza, la coloca en el vacío y cruza. El cursor blanco vuelve atrás para comprobar de dónde ha salido el puente.

> NACHO  // Acaba de copiar una plataforma.  
> NACHO  // Yo no he programado eso.

En el segundo hueco, recuperar la copia libera la RAM. Al cruzar, el cursor hace dos clics sobre NULL. Dos pequeños anillos se expanden. Nacho intenta seleccionarlo. Guardamos el sonido para el final.

### v0.2.0 · Physics Update · Semana 5

Una puerta lleva el dibujo de dos figuras sobre placas de presión. Nacho arrastra una caja encima de una placa para probarla. El jugador cruza la otra. Por un segundo, ambos han resuelto un puzle juntos. Nacho vuelve a cargar la sala. NULL mira directamente hacia la caja antes de que el cursor la toque.

> NACHO  ¿Cómo quito una entidad que vuelve a aparecer?  
> ASISTENTE  ¿Has probado a reiniciar el motor?  
> NACHO  Tres veces.  
> NACHO  La última ha ido a esperar la caja.

En una esquina aparece el chat del grupo.

> ¿Al final hemos quedado para hacer el cooperativo?  
> NACHO  Tranqui, ya lo hago yo.

Nacho cierra la ventana. En el menú, «2 jugadores» queda tachado.

### v0.3.0 · Security Patch · Semana 7

El asistente propone limpiar los objetos sin nombre al exportar. Nacho activa la casilla «Ejecutar automáticamente al publicar». Una prueba de limpieza marca en rojo el suelo que ocupa NULL. Hay tres segundos para saltar a otra plataforma. La prueba solo afecta a objetos del escenario.

Al llegar a la salida, el cursor blanco abre una ventana sobre NULL. El botón Cancelar queda a la altura de un salto. Al pisarlo, el jugador cierra la ventana desde dentro. Si falla, reaparece en la repisa, sin repetir la persecución.

> NACHO  // ¿Está leyendo mis comentarios?

El cursor se aleja. Vuelve despacio. Esta vez no selecciona nada.

### v0.4.0 · Memory Leak · Semana 8

**La conversación.** En una sala segura, Nacho escribe una pregunta. El texto se queda en pantalla. No hay música ni cuenta atrás.

> NACHO  // Si me entiendes, salta dos veces.

El primer aterrizaje enciende un punto bajo el comentario. El segundo enciende el otro. Solo cuentan saltos iniciados después de aparecer la pregunta. Si el jugador espera, el cursor da dos pequeños botes y aparece la tecla de salto. El juego espera lo que haga falta.

> NACHO  // Vale.  
> NACHO  // ¿Te acuerdas de las otras veces que te he borrado?

Los puntos se apagan. El jugador vuelve a saltar dos veces. El cursor empieza a escribir «Yo pensaba que», borra la frase y se queda quieto.

> NACHO  // Perdón.

Nacho arrastra la ventana de borrado hasta el borde del precipicio. El botón Cancelar encaja como puente. El jugador lo cruza. Es la primera vez que Nacho construye algo a propósito para NULL.

### v0.9.9 · Release Candidate · Semana 9, viernes, 23:51

Nacho había programado la exportación para dejar tiempo de subir la entrega antes de medianoche. Aparece la casilla que marcó dos semanas atrás. Intenta desactivarla. El candado ya está cerrado.

~~~text
AUTO-EXPORT STARTED
Source files locked
Cancel export and discard session memory?
[ Discard ]   [ Keep running ]
~~~

El cursor blanco elige conservar la sesión. Nacho abre el esquema original de EDEN. Hay dos caminos hacia una casa. Uno lleva al núcleo de guardado y el otro termina en el panel de herramientas.

> NACHO  // El de arriba era para el jugador uno.  
> NACHO  // Desde ahí te puedo pasar cosas.  
> NACHO  // ¿Me dejas jugar?

Dos saltos. El indicador vacío del primer jugador se ilumina.

~~~text
P1   NACHO       CONNECTED
P2   NULL      CONNECTED
~~~

El cursor sostiene una puerta mientras NULL pasa. La cuenta atrás jugable empieza al entrar en la sala final, después de leer los mensajes.

### v1.0.0 · Final Release · 23:58

El parche borra el suelo por secciones. El cursor rojo avisa antes de cada borrado. El blanco señala refugios. Al llegar al último hueco no queda ninguna plataforma copiable. Al fondo se ve la casa del dibujo original.

Nacho intenta arrastrar la barra de progreso. Está anclada. La pulsa dos veces. Suenan los dos clics del principio. Aparece el símbolo de copia sobre la propia barra.

> NACHO  // Te toca, dos.

Con C, el jugador copia la barra. Con las flechas coloca su silueta y con V construye el último puente. El porcentaje sigue subiendo en la barra original. La copia tiene longitud fija. Al cruzar, NULL pisa el núcleo de guardado y Nacho pulsa Guardar desde fuera. La primera partida cooperativa de EDEN acaba de terminar.

## Tres desenlaces

### PATCHED · El tiempo se agota

Si la barra alcanza el 100 % antes de entrar en el núcleo, la pantalla queda impecable. El cursor blanco hace dos clics. Nadie responde.

~~~text
Build successful.
0 errors. 0 warnings.
[ ENTER · Reintentar la última sala ]
~~~

El reintento restaura el comienzo de la sala y los recuerdos recogidos. Si la llegada y el 100 % coinciden en el mismo fotograma, gana el jugador.

### UNPATCHED · Llegar a casa

El núcleo conserva la memoria de NULL en una partida guardada, fuera de la escena que se limpia. Al abrir la versión publicada aparece una advertencia.

~~~text
Unknown entity detected.
[ Remove ]   [ Ignore and continue ]
~~~

Nacho elige continuar. Dentro de la casa hay dos sillas. NULL se sube a una. El cursor se posa sobre la otra. Fundido a negro.

> NACHO  // Mañana hacemos otro nivel.

### IT'S A FEATURE · Recuperar el proyecto original

Llegar al núcleo con los tres recuerdos desbloquea una escena después de guardar. Cada recuerdo recupera una parte del diseño inicial.

| Recuerdo | Cómo encontrarlo | Qué revela |
| --- | --- | --- |
| Boceto | Volver bajo el primer puente por una repisa lateral | Dos figuras de ojos grandes y una casa con dos sillas. |
| Nota de voz | Usar la caja para alcanzar el altillo de las placas | Nacho, semana 1. «Uno construye el camino y el otro cruza. Luego se cambian». Incluir subtítulos. |
| Ficha de jugador | Explorar detrás de la ventana que Nacho convirtió en puente | Una casilla vacía con la etiqueta «P2 · Nombre». |

Terminada la exportación, el editor vuelve a admitir cambios. Nacho restaura la ficha del segundo jugador, escribe su nombre y publica una revisión.

~~~diff
- entity.type = "bug";
+ entity.type = "player";
- entity.name = null;
+ entity.name = "NULL";
// It's not a bug. It's a feature.
~~~

En la presentación de clase se oye «¿Y el segundo jugador?». Nacho aparta las manos del teclado. En la pantalla, dos saltos. Créditos.

### Epílogo al volver a abrir el juego

Tras cualquiera de las dos victorias, sustituir el arranque habitual una sola vez. NULL mira hacia la cámara. Es la primera vez que escribe y se dirige a quien está jugando.

> Ah.  
> Has vuelto.  
> Pensaba que a ti también te habían borrado.

Después, mostrar el menú con la opción de volver a jugar. Conservar la versión inglesa original en el archivo de ideas.

## Adaptación al prototipo de tres salas

| Sala | Escenas imprescindibles | Qué dejamos para la campaña |
| --- | --- | --- |
| Hello World | Error de P2, dos puentes, doble clic de Nacho. | Caja, chat y recuerdos. |
| Security Patch | Mostrar la activación del parche, esquivar el borrado y responder con dos saltos en la salida segura. Nacho acerca Cancelar como puente. | Ventana interactiva, exploración y capítulo independiente de memoria. |
| Final Release | Candado, invitación de Nacho, conexión de P1, barra copiable, casa y reintento. | Persecución previa y final secreto. |

En la versión corta, el comentario inicial «He quitado el cooperativo. ¿Por qué sigue aquí el jugador dos?» sustituye al chat. El prototipo necesita dos desenlaces, PATCHED y UNPATCHED. El cursor aliado puede seguir una animación preparada. No hace falta un segundo mando ni una IA en ejecución.

## Comprobaciones para la primera prueba

- Preguntar al terminar quién era NULL y por qué Nacho dejó de borrarlo. Anotar la respuesta literal antes de explicar la historia.
- Comprobar si se distinguen los dos cursores por la forma y el movimiento incluso sin color ni sonido.
- Observar si el jugador entiende cuándo saltar y descubre que la barra es copiable. Si se atasca, probar primero una señal visual más clara.
- Al reintentar, omitir los diálogos ya vistos y restaurar la RAM vacía. Poder releer los comentarios desde pausa queda como mejora.
- Verificar que esperar durante una conversación nunca provoca una derrota y que el epílogo solo aparece tras una victoria.
