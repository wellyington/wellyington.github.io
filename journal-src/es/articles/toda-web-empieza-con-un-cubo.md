---
date: 2026-12-08 14:00:00 +0100
ref: every-website-starts-with-a-cube
title: "toda web empieza con un cubo"
category: "Web Cafe"
tags: [web cafe, sátira, three.js, webs en 3d, rendimiento web]
lede: "Una historia breve y algo amarga de todos los proyectos con Three.js que han existido: el cubo inocente, la cámara que se escapa, los dieciséis milisegundos que te quedan de vida, el modelo de 480 MB y el cliente al que le encanta todo y querría el logo un poco más grande."
seo_title: "Sátira sobre Three.js: cómo una web sencilla acaba en misión espacial"
description: "Una mirada con humor negro a construir webs en 3D con Three.js, del primer cubo que gira a la cámara, el rendimiento en el móvil, los glTF gigantes y el feedback del cliente, con una lista seria para saber cuándo el 3D merece la pena y cuándo no."
keywords:
  - "historias divertidas de Three.js para desarrolladores web"
  - "sátira de desarrollo web sobre el feedback del cliente"
  - "merece la pena Three.js para la web de un negocio"
  - "optimizar el rendimiento de Three.js en móviles"
  - "cuándo no usar 3D en una web"
  - "archivo glTF demasiado pesado para la web"
  - "alternativa a WebGL para móviles antiguos"
  - "proyectos de diseño web que no paran de crecer"
  - "el cliente quiere el logo más grande"
  - "blog de humor sobre diseño web"
about:
  type: "SoftwareApplication"
  name: "Three.js"
  url: "https://threejs.org/"
image: https://wellyington.github.io/images/journal/three-js-cube/es/01-cover.webp
image_alt: "Ilustración: un cubo de cristal con un núcleo naranja brillante dentro de dos cubos de alambre, rodeado de órbitas como un satélite, bajo el titular Toda web empieza con un cubo, con telemetría de misión que marca 9 fps y una nota amarilla del cliente que pide el logo un poco más grande."
image_caption: "Estado de la misión: un cubo, nueve fotogramas por segundo, un ticket abierto."
---

Todos los proyectos con Three.js empiezan con el mismo ánimo, y es el ánimo de alguien que todavía no ha abierto Three.js.

Hay un cliente. Hay un encargo. El encargo es razonable. Una web moderna, limpia, con un elemento en 3D precioso en la primera pantalla, quizá algo que se mueva un poco al hacer scroll. Nada loco. Esas dos palabras se han pronunciado al principio de más proyectos condenados que cualquier otra frase del idioma, con la posible excepción de "esto es cosa de un día".

Abres el editor. Instalas la librería. Creas una escena, una cámara, un renderizador y una luz. Añades un cubo, porque todo el mundo añade un cubo, y el cubo aparece en tu pantalla y gira despacio en la oscuridad, a lo suyo.

Es un momento precioso. Disfrútalo. No vas a tener otro en una temporada.

Esta es una pieza de Web Cafe, lo que quiere decir que casi todo son chistes. Pero este otoño he construido bastante 3D en el navegador, para un reto en el que diseño cada día la web de un negocio real, y debajo de cada chiste de este artículo hay una historia verdadera. Al final hay una parte seria, con una lista, para quien esté a punto de decir que sí al 3D y quiera sobrevivir.

## el cubo es inocente

El cubo no pide nada. Tiene seis caras, ocho esquinas y ninguna opinión. Si todas las webs fueran cubos, los desarrolladores seríamos gente tranquila y descansada, y el sector del café estaría en serios apuros.

Entonces alguien pide sombras.

Las sombras son justas. Las cosas del mundo real tienen sombra, y un cubo sin ella parece recortado de una revista y pegado al monitor. Así que añades una luz direccional, activas los mapas de sombras, le dices al cubo que proyecte y al suelo que reciba, y descubres que tu sombra tiene los bordes dentados, como dibujada por un niño nervioso. Aprendes las palabras "shadow bias" y "shadow acne", y solo una suena a enfermedad, y no es la que esperas.

Luego alguien pide reflejos.

Así que aprendes qué son los mapas de entorno, fotografías de una habitación entera envueltas alrededor de la escena para que las cosas brillantes tengan algo que reflejar. Descargas unos cuantos. Uno hace que el cubo parezca el vestíbulo de un hotel. Otro, un quirófano. Eliges el vestíbulo, porque nadie quiere una portada que huela a desinfectante.

Después el cliente manda una referencia. Es un cubo de cristal. Pero no demasiado transparente. Refracción realista, reflejos sutiles, un aire algo futurista, y ¿podría brillar un poco por dentro, como si supiera algo?

Y así es como, a las tres menos veinte de la mañana, te encuentras leyendo sobre renderizado basado en la física, el índice de refracción del vidrio de ventana y algo llamado grosor de transmisión, que suena a avería de la caja de cambios. Tu cubo tiene ya más ajustes que tu coche. Tiene rugosidad, barniz, iridiscencia y color de atenuación. Y sigue pareciendo, si eres sincero, un caramelo que ha pasado una semana en un bolsillo.

Pero sigues, porque ya le has dicho al cliente que se puede, y porque hacia las tres empieza a quedar bien. Esa es la trampa. Siempre empieza a quedar bien justo antes de empezar a ir mal.

![Infografía: la bitácora de misión de una portada en 3D. Día 1, un cubo. Día 2, sombras. Día 4, reflejos. Día 6, cristal, pero no tanto. Día 9, una cámara que va a todas partes, incluso debajo del suelo. Día 14, el modelo de 480 MB del cliente. Día 21, el logo, un 10 % más grande.](/images/journal/three-js-cube/es/02-mission-log.webp)
*La bitácora de misión. Cada entrada fue, en su momento, una petición perfectamente razonable.*

## houston, tenemos una cámara

La siguiente petición siempre va de la cámara. "¿La gente puede moverse alrededor?"

Claro que sí. Three.js trae unos controles hechos que permiten a cualquiera arrastrar para orbitar un objeto, hacer scroll para acercarse y pulsar el botón derecho para desplazarse. Los activas y, en unos cinco segundos, el cliente ha puesto la escena boca abajo, ha atravesado el cubo con el zoom, se ha metido debajo del suelo y ha dejado la cámara flotando en un vacío gris donde nunca ha entrado la luz. Te manda una captura del vacío. Dice que está "un poco roto".

No está roto. Hace exactamente lo que le dijiste que hiciera. Es el peor tipo de error, ese en el que el ordenador tiene razón.

Así que pones límites. La cámara no puede bajar del suelo. No puede acercarse más de cierta distancia ni alejarse más de otra. No puede girar más allá de cierto ángulo. Añades amortiguación, para que se deslice en vez de dar tirones. Le pones un objetivo, para que mire siempre lo que tiene que mirar. Después de un día así, tienes una cámara que se porta de maravilla, siempre que nadie la toque.

Cuando falló el tanque de oxígeno del Apolo 13 en 1970, la tripulación dijo por radio "Houston, hemos tenido un problema", y el mundo lo convirtió sin hacer ruido en "Houston, tenemos un problema", una frase que desde entonces ha citado mal cada desarrollador. Los astronautas tenían una nave dañada a más de trescientos mil kilómetros de casa. Tú tienes una cámara que un responsable de marketing ha metido en el suelo. Ten perspectiva. Ellos volvieron a casa.

En el móvil, la cámara tiene un enemigo más: el pulgar. Un pulgar que arrastra sobre una escena en 3D puede querer decir "gira el coche" o "quiero seguir bajando por la página, por favor", y el navegador tiene que adivinarlo. Si adivina mal, el visitante se queda atrapado en tu primera pantalla, girando un coche para siempre, como un fantasma en un concesionario. En el día 18, la web de Marbella VIP Ride, renuncié a esa pelea. [En el ordenador puedes arrastrar el Maybach para verlo por todos lados; en el móvil se limita a moverse un poco solo](https://wellyington.github.io/journal/es/articles/llegar-sin-prisa/), y tu pulgar vuelve a hacer lo que hacen los pulgares.

Poco a poco entiendes que lo difícil del 3D en la web no es construir el objeto. Es convencer al visitante de que tiene que mirarlo, y luego dejarle marchar.

## dieciséis milisegundos de vida

Al final, todo funciona. El cristal parece cristal. La cámara está domada. En tu mesa, en un ordenador con una tarjeta gráfica que costó más que tu primer coche, va como la seda.

Entonces lo abres en el móvil.

Este es el único número del artículo que conviene recordar. Para que una animación se vea fluida, la pantalla necesita una imagen nueva unas sesenta veces por segundo. Eso deja al navegador unos 16,7 milisegundos para dibujar cada fotograma: cada sombra, cada reflejo, cada destello en el cristal, más el resto de la página, más lo que esté haciendo el widget del chat. Si no llegas, la animación da saltos. Si no llegas por mucho, tu precioso cubo se mueve como un pase de diapositivas en un funeral.

En tu móvil de gama media, es un funeral. El teléfono se calienta en la mano. La batería baja mientras miras. A lo lejos, un ventilador que no sabías que tenía el teléfono se pone en marcha y suena como una avioneta pidiendo permiso para aterrizar.

Así que empiezas a optimizar, que es como hacer dieta, porque cada experto te da una lista distinta y todas empiezan con "quita todo lo que te gusta". Menos polígonos. Texturas más pequeñas. Menos luces. Sombras más suaves, o ninguna. Instancias, para que mil copias de lo mismo cuesten casi lo que una. Menos llamadas de dibujo. Menos resolución en pantallas pequeñas. Pasas una tarde entera rascando milisegundos como un monje se afeita la cabeza: con cuidado, con gran devoción y con muy poco que enseñar al final.

El resultado son dos fotogramas por segundo más. Te quedas mirándolos un buen rato. Piensas en otras profesiones. La apicultura queda descartada, porque las abejas también querrían el logo más grande.

![Infografía: el presupuesto de 16,7 milisegundos por fotograma a 60 fotogramas por segundo, repartido entre sombras, refracción del cristal, brillo de posprocesado, el modelo de 480 MB del cliente, un widget de chat y una tira diminuta para tu contenido de verdad. No está a escala. Emocionalmente exacto.](/images/journal/three-js-cube/es/03-frame-budget.webp)
*El presupuesto de un fotograma. No está a escala, pero es emocionalmente exacto.*

El truco, resulta, no es hacer una versión perfecta. Es que la escena sepa cuánto se puede permitir y gaste menos sin decir nada. En el día 18, la página vigila su propia fluidez y, si el dispositivo sufre, [renuncia primero al reflejo del suelo y luego a un poco de nitidez, mucho antes de dar un tirón](https://wellyington.github.io/journal/es/articles/llegar-sin-prisa/). En el día 15, la web de DISC.ORDER, [la cabina de DJ en 3D se dibuja con menos resolución en el móvil y deja de dibujarse del todo cuando sale de la pantalla](https://wellyington.github.io/journal/es/articles/orden-en-la-mezcla/), porque una cabina que nadie mira no necesita seguir pinchando para una sala vacía. En el día 14, para Coolclima, [los móviles reciben menos líneas y menos corrientes de aire](https://wellyington.github.io/journal/es/articles/disenar-el-aire/). Nadie ha escrito nunca para quejarse de que un aire acondicionado de alambre tuviera algún alambre menos.

Nada de esto es glamuroso. Es el equivalente en 3D de apagar la luz de las habitaciones que no usas. Pero es la diferencia entre una web que impresiona en un portátil y una web que funciona en las manos de quien de verdad va a reservar algo.

## el modelo llega por mensajería

Entonces, tres días antes del lanzamiento, el cliente manda el modelo.

"Lo ha hecho nuestro diseñador. Puedes usarlo tal cual."

El archivo pesa 480 megas. No sabías que un coche podía pesar tanto en un ordenador. Lo abres en Blender, que tarda lo justo para que te hagas un café, te lo bebas y empieces a reflexionar sobre tu vida. El modelo tiene millones de polígonos, incluidos, por lo que parece, todos los tornillos del motor. Hay cuarenta materiales. Tres se llaman "Material.001". Las texturas son tan grandes que podrías imprimirlas y empapelar un bloque de pisos, con sobras para el ascensor.

Lo exportas a glTF, el formato que sus creadores llaman el JPEG del 3D, pensado para ser ligero y cargar rápido en la web. Lo cargas en la escena.

Está boca abajo.

Lo giras. Ahora está del derecho, e invisible.

Abres la consola. Hay un aviso sobre un material que el navegador no admite, un error sobre una textura que no encuentra y luego un mensaje breve y escalofriante: se ha perdido el contexto de WebGL. Esto existe de verdad. El navegador, después de ver tu escena, ha decidido que necesita estar solo un tiempo, y se ha llevado los gráficos.

Meter un modelo así en una web es sobre todo restar. Borras los tornillos que nadie va a ver. Juntas cuarenta materiales en cuatro. Encoges las texturas de tamaño valla publicitaria a algo que un móvil pueda guardar en la memoria. Comprimes la geometría. Si tienes suerte y paciencia, los 480 megas se quedan en unos pocos, y un móvil en una playa de la Costa del Sol puede descargarlo antes de que el visitante se aburra y se vaya a nadar.

Y mientras se descarga, le cuentas al visitante qué está pasando. En el día 18, la página se abre con una pantalla negra y una sola línea tranquila, [preparando tu coche, y un contador que llega a cien mientras carga el modelo](https://wellyington.github.io/journal/es/articles/llegar-sin-prisa/). Es la versión web de un chófer que dice "dos minutos, señor", y compra la misma paciencia.

## el jefe final es un png

Tres semanas después, está listo.

La luz es la buena. El cristal dobla la luz como debe. La cámara se desliza entre secciones como si hubiera ido a un colegio suizo. Va fluido en tu móvil, en el de tu pareja y en una tableta de hace cinco años que le pediste prestada a un vecino y todavía no has devuelto. Mandas el enlace de la vista previa y te reclinas.

Veinte minutos después llega la respuesta. "¡¡Guau!! ¡¡Esto está increíble!!" Dos exclamaciones cada vez. Sientes un calor poco habitual. Reconocimiento. Arte. Quizá un futuro.

Luego el segundo mensaje: "¿Podemos poner el logo un poco más grande?"

El logo es un PNG. Está en la esquina superior izquierda de la página, en una etiqueta de imagen normal de HTML, lejísimos de la escena. Ningún shader lo ha tocado jamás. Después de ciento veinte horas dentro de un universo virtual, te ha derrotado una imagen plana con fondo transparente.

Contestas: "Por supuesto".

Contestas "por supuesto" porque es lo que hacemos. Luego pones el logo un diez por ciento más grande, el cliente dice que ahora está perfecto y, para ser justos con el cliente, queda un poco mejor.

![Infografía: las cinco etapas de un proyecto 3D. Negación: es solo un cubo. Ira: ¿por qué está boca abajo? Negociación: ¿y si horneamos la iluminación? Depresión: nueve fotogramas por segundo. Aceptación: por supuesto, pongo el logo más grande.](/images/journal/three-js-cube/es/04-five-stages.webp)
*Las cinco etapas de un proyecto 3D. La mayoría las pasamos todas antes de comer.*

## la parte en la que lo defiendo

Detrás de los chistes, Three.js me gusta mucho, y volvería a usarlo mañana. Seguramente lo haga.

Es una librería de JavaScript gratuita y de código abierto que publicó por primera vez Ricardo Cabello, más conocido como Mr.doob, en 2010. Funciona sobre WebGL, la parte del navegador que puede hablar con la tarjeta gráfica, y convierte lo que serían páginas de código gráfico de bajo nivel en algo que un diseñador web puede entender: una escena, una cámara, unas luces, unos objetos. Cualquiera con un navegador moderno puede ver el resultado. Nadie tiene que instalar nada.

Y usado con criterio, permite que una web explique cosas que una foto no puede.

En el día 16, para Leonidas Ritual, una boutique de chocolate belga en Marbella, [un solo bombón se abre capa a capa al hacer scroll, como un despiece en un catálogo de relojero](https://wellyington.github.io/journal/es/articles/al-peso-a-mano/), para que veas qué hay dentro antes de elegir la caja. En el día 14, los aparatos de aire acondicionado de Coolclima se dibujan en finas líneas azules, con el aire que mueven dibujado como corrientes de luz, porque un oficio técnico merece algo mejor que una foto de stock de una caja blanca en una pared blanca. En el día 13, para Damorph, [una forma de líneas rojas cambia de figura a medida que recorres las disciplinas de la agencia](https://wellyington.github.io/journal/es/articles/una-marca-en-movimiento/), así que la idea de una marca en movimiento es algo que ves, no algo que lees. En el día 15, la primera pantalla es un club: un DJ detrás de los platos frente a la gente, a 124 pulsaciones por minuto.

En cada caso, el 3D tiene un trabajo. Enseña qué hay dentro, o cómo funciona algo, o cómo se siente un lugar. Esa es toda la prueba, y es sencilla: si quitaras el 3D, ¿el visitante entendería menos? Si la respuesta es no, has construido un salvapantallas carísimo.

Construir en 3D también cambia cómo piensas una página. Dejas de colocar cajas y empiezas a colocar espacio. Piensas en dónde está la mirada del visitante, de dónde viene la luz, qué está delante de qué. Se parece más a la escenografía que a la maquetación, y ahí está casi toda la diversión, y también casi todo el peligro.

## cuándo el cubo debe quedarse en la caja

Ahora la parte que no está de moda. La mayoría de las webs no necesitan 3D, y algunas salen perdiendo con él.

De las últimas ocho webs que he hecho para el reto, tres no tenían nada de 3D, y no les hacía ninguna falta. En el día 17, Marcco Imóveis, [la ciudad que pasa del día a la noche es un dibujo plano por capas](https://wellyington.github.io/journal/es/articles/la-direccion-correcta/), y carga rápido en un móvil en Brasil. En el día 20, [la primera pantalla de Marbella Superhost es una foto de una de sus casas con un buscador de reservas abajo](https://wellyington.github.io/journal/es/articles/como-en-casa/), porque a eso viene un huésped. Nadie que planea unas vacaciones quiere orbitar una villa. Quiere saber si está libre en agosto.

Tres cosas que pensar antes de decir que sí. Primero, la velocidad. Google mide cuánto tarda una página en mostrar su contenido principal, y una librería de casi setecientos kilobytes, más un modelo, más sus texturas, puede llevar eso más allá de los dos segundos y medio que considera buenos. Escribí sobre eso, y sobre otras nueve maneras en que una web pierde clientes sin hacer ruido, en [diez razones por las que tu web no consigue clientes](https://wellyington.github.io/journal/es/articles/por-que-tu-web-no-consigue-clientes/). Segundo, el mantenimiento. Una escena en 3D es una cosa más que navegadores, móviles y librerías van a cambiar bajo tus pies, y una cosa más que alguien tiene que cuidar, de lo que hablé en [la web que se cuida sola](https://wellyington.github.io/journal/es/articles/la-web-que-se-cuida-sola/). Tercero, todos los que no pueden verla: móviles viejos, gráficos bloqueados, gente que ha pedido a su dispositivo que reduzca el movimiento. También son tus visitantes, y merecen una página que funcione.

Así que, antes de que ningún 3D salga en una web mía, pasa la misma revisión previa al vuelo.

![Infografía: lista de comprobación previa al vuelo para una web en 3D. ¿El 3D cumple una función? ¿Hay alternativa si el dispositivo no puede dibujar 3D? ¿Dibuja menos en el móvil? ¿Se detiene cuando sale de pantalla? ¿Respeta reducir movimiento? ¿El modelo ha hecho dieta? ¿La librería y las fuentes se sirven desde tu web? ¿La página funciona sin él?](/images/journal/three-js-cube/es/05-preflight.webp)
*La lista previa al vuelo. Ocho preguntas, y cada una se aprendió a las malas.*

¿Cumple una función? Si la respuesta es "queda chulo", esfuérzate más. ¿Hay alternativa? En los días 13 y 14, si un dispositivo no puede dibujar 3D, [la escena se sustituye por un degradado profundo y la página funciona igual](https://wellyington.github.io/journal/es/articles/disenar-el-aire/). ¿Dibuja menos en el móvil? ¿Deja de dibujar cuando nadie la ve? ¿Respeta reducir movimiento? En el día 18, para quien lo ha pedido, la carretera deja de correr, las ruedas dejan de girar y la cámara salta directamente a cada plano. ¿El modelo ha hecho dieta? ¿La librería y las fuentes se sirven desde tu propia web, para que abrir la página no le cuente a un tercero quién la visita? Y la más importante: si apagaras toda la escena, ¿la página seguiría vendiendo, explicando y convirtiendo? Si no, el problema no es el 3D. El problema es la página, y el cubo la estaba tapando.

## solo una animación más

Three.js no es para pusilánimes. Es para gente que mira una web perfectamente buena y piensa: "¿y si fuera un mundo?". Es para gente que mete con gusto física, iluminación y aritmética de tarjeta gráfica en un proyecto que se habría resuelto con un buen fundido en CSS, y que luego se queja largo y tendido, en artículos como este.

Y merece la pena. Porque hay un momento, normalmente muy tarde, en que la luz cae justo en el cristal, la cámara se asienta en su sitio, el móvil sigue frío en la mano y todo gira en el navegador como si siempre hubiera estado ahí. Una web normal rara vez te da esa sensación. Es lo más parecido que tiene el diseño web a un cohete que deja atrás la torre.

Luego el cliente pide el logo un poco más grande, y vuelta a la plataforma de lanzamiento.

Al cubo le da igual. El cubo va a estar bien. Seguirá girando despacio en la oscuridad mucho después de que tu fin de semana haya sido declarado legalmente muerto, mucho después de que este artículo se olvide, mucho después de que el cliente cambie el logo otra vez. No juzga. No tiene prisa. Solo gira, indiferente, como el planeta, como la fecha de entrega.

Soy diseñador web en Estepona, en la Costa del Sol, y hago webs para negocios de España y otros países, algunas con cubos, la mayoría sin ellos. Si te preguntas si tu web necesita 3D, o si simplemente necesita cargar más rápido y decir a qué te dedicas, escríbeme desde [la web principal](https://wellyington.github.io/es/). Te diré con sinceridad, en un lenguaje claro, cuál de las dos es. Y si quieres ver los cubos en su hábitat natural, la serie entera está en [el archivo de 100 días](https://wellyington.github.io/journal/es/archive/).
