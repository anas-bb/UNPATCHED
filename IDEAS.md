# UNPATCHED · Archivo creativo

29/12/2026 · Visión inicial. [Diseño de partida](DISENO.md) recoge la versión que se propone probar primero.

El [guion narrativo](HISTORIA.md) desarrolla la alianza entre Nacho y NULL. Este archivo conserva las variantes anteriores, incluidos los diálogos originales en inglés. En caso de diferencias narrativas, consultar el guion.

## El desarrollador también cuenta la historia

Durante una sesión nocturna aparece una entidad sin tipo. Al principio parece un fallo gráfico. La curiosidad se convierte en preocupación cuando NULL demuestra que lee los comentarios. El desarrollador solo se manifiesta mediante el cursor, cambios en el mundo y texto. El tono empieza cómico y termina inquietante.

~~~text
EDEN ENGINE v0.0.1
Initializing environment...
[ OK ] Loading assets
[ OK ] Loading physics
[ OK ] Loading entities
[ OK ] Loading world
[WARN] Unexpected entity detected.
Entity ID: NULL
Type: Undefined
Status: Alive
> Attempting to remove entity...
[ERROR] Permission denied.
~~~

Interferencia, título y «PRESS ENTER TO EXIST». Posible secuencia de comentarios y conversación ficticia escrita de antemano.

~~~text
// TODO: Figure out why this thing keeps spawning.
// It just copied a platform.
// I never programmed that.

DEVELOPER: Why won't this entity disappear?
AI ASSISTANT: Have you tried restarting the engine?
DEVELOPER: Yes. It remembers what happened.

// Is it reading my comments?
// Stop.
// Please.
~~~

El cursor selecciona el suelo y abre «Delete selected object?». En tres segundos pulsa Delete. Además de saltar, el jugador podría alcanzar Cancel. Otra escena podría dejar que el cursor escribiera una regla nueva delante del jugador.

## Campaña completa imaginada

| Versión | Escena y posibilidad jugable |
| --- | --- |
| v0.1.0 Hello World | Plataformas provisionales, primer puente, primer intento de borrado. |
| v0.2.0 Physics Update | Cajas, gravedad, plataformas móviles y placas de presión. Cortar un muro y usarlo de escudo. |
| v0.3.0 Security Patch | Drones, cámaras, láseres y plataformas que desaparecen. Rebobinar para evitar una trampa. |
| v0.4.0 Memory Leak | Mezclar fragmentos de niveles anteriores, gravedad invertida por zonas, suelos invisibles y derrumbes. |
| v0.9.9 Release Candidate | Persecución con cuenta atrás y todas las herramientas aprendidas. |
| v1.0.0 Final Release | THE PATCH reconstruye el mapa, abre ventanas de error e intenta seleccionar a NULL. Escapar sobre una copia de la barra de progreso. |

~~~text
Preparing production build...
Scanning project...
1 critical error found.
> NULL
Applying final patch...
~~~

## Herramientas y límites

- Ctrl+C/V inspiraron la copia de plataformas, cajas, trampolines, interruptores y trampas. Estudiar RAM porcentual y costes distintos si se necesitan varias copias.
- El corte original de Ctrl+X permitiría mover muros para bloquear láseres o aplastar enemigos. En el primer diseño X solo recupera copias. Probar ambas funciones por separado.
- Ctrl+Z rebobinaría unos segundos con recarga. Definir qué ocurre con enemigos, trampas y temporizadores antes de añadirlo.
- Ctrl+S crearía checkpoints en zonas seguras. Ctrl+F revelaría rutas, coleccionables, paredes falsas y propiedades de enemigos.
- Los atajos con Ctrl pueden activar funciones del navegador. Priorizar teclas simples y estudiar reasignación o mando. Valorar vidas limitadas solo si mejoran las partidas.

## Reparto y presentación

NULL no habla durante la partida. Flotan píxeles al descansar, mira a cámara si esperas, deja una estela al correr, se fragmenta al saltar y se desintegra al morir. Los recuerdos recuperados podrían estabilizar su silueta. Añadir profundidad al fondo, partículas e interferencias suaves.

Debugger patrulla. Garbage Collector recupera las copias periódicamente. Firewall crea barreras. Antivirus persigue al detectar movimiento. Syntax Error altera el entorno temporalmente. The Cursor actúa directamente sobre el escenario. Introducir cada amenaza en una sala donde se entienda por sí sola.

## Desenlaces

- **PATCHED**. «Build successful. 0 errors. 0 warnings.» El mundo funciona y NULL ha desaparecido.
- **UNPATCHED**. «Build successful. 1 warning. Unknown entity detected. > Ignore and continue.» NULL sobrevive de forma independiente.
- **IT'S A FEATURE**. Al reunir todos los fragmentos de memoria, el desarrollador decide conservar a NULL. Último cambio antes de los créditos.

~~~diff
- entity.type = "bug";
+ entity.type = "player";
- entity.name = null;
+ entity.name = "NULL";
// It's not a bug. It's a feature.
~~~

Después de completar el juego, al volver a abrirlo, NULL rompe el silencio.

> Oh. You're back. I thought they deleted you too.

## Decisiones pendientes

Propuesta web con JavaScript, Phaser 3, HTML y CSS. Valorar Tiled para mapas, JSON para datos, Piskel o LibreSprite para sprites, localStorage para progreso y GitHub Pages para publicación. Ninguna herramienta está cerrada. Registrar autor y licencia de cada recurso utilizado.

Plan orientativo por semanas. 1 diseño y prototipo, 2 movimiento y colisiones, 3 copia y RAM, 4 salas, 5 cursor y reinicios, 6 narrativa, 7 desenlace y sonido, 8 pruebas y accesibilidad, 9 vídeo, publicación y defensa. Documentar y probar desde el primer cambio. Acordar entre los tres quién programa cada parte y quién revisa cada cambio.
