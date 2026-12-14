---
date: 2026-12-14 08:30:00 +0100
ref: the-server-is-fine
title: "el servidor está bien"
category: "Web Cafe"
tags: [web cafe, next.js, self-hosting, informe de incidencia, seguridad web]
lede: "Una web que se moría una y otra vez mientras su servidor parecía perfectamente sano: una vulnerabilidad antigua de Next.js, bots llamando a una puerta que la web nunca usó, cinco debilidades más escondidas en las paredes, y lo que hizo falta para que fuera fiable y no solo estuviera encendida."
seo_title: "Web en Next.js que se cuelga con el servidor bien: un incidente real"
description: "Un informe de incidencia con humor negro: una web Next.js 13.5.1 autoalojada en Google Cloud con Coolify, Docker y Traefik se quedaba congelada con CPU y memoria sanas. La causa fue CVE-2024-56332, más cinco debilidades, una actualización a Next.js 15 y React 19 y las pruebas que demostraron el arreglo."
keywords:
  - "web Next.js se cuelga pero el servidor está bien"
  - "CVE-2024-56332 denegación de servicio en Server Actions de Next.js"
  - "bots que envían POST con la cabecera Next-Action"
  - "Next.js autoalojado con Coolify Docker y Traefik"
  - "actualizar de Next.js 13 a Next.js 15 y React 19"
  - "errores de peer dependencies en React 19 sin legacy-peer-deps"
  - "tiempo límite en el cliente de Supabase en Next.js"
  - "desactivar el optimizador de imágenes de Next.js sin next/image"
  - "por qué el middleware de Next.js no basta para la autenticación"
  - "historias de terror del desarrollo web"
image: https://wellyington.github.io/images/journal/the-server-is-fine/es/01-cover.webp
image_alt: "Ilustración: un panel de servidor con todas las constantes en verde, memoria de la app 312 MB, CPU insignificante, reinicios cero, contenedor en marcha, junto a una ventana de navegador con un círculo de carga que no para nunca, bajo el titular El servidor está bien."
image_caption: "Todas las luces en verde. Nadie puede abrir la web."
---

Hay un tipo de silencio que solo existe en el desarrollo web. Es el silencio de una web que no está caída, exactamente. No le lanza errores a nadie. No enseña una nube triste ni un 502. Sencillamente no contesta. Escribes la dirección, el circulito de la pestaña empieza a girar y sigue girando, educadamente, para siempre, como un camarero que te toma nota y luego emigra.

Entonces abres el panel del servidor, y todo está bien.

La memoria está bien. La CPU está bien. El contenedor está en marcha. No se ha reiniciado nada. No se ha matado nada. La monitorización es un campo de luces verdes, el equivalente digital de un médico que le dice a la familia que las constantes del paciente son excelentes mientras el paciente está ahí tumbado sin respirar.

Esta es la historia de una de esas webs, la web de un cliente que hace poco tuve que traer de vuelta de entre los muertos. También es la historia de cómo a una web la puede matar una función que nunca usó, de por qué un servidor más grande no habría cambiado nada, y de por qué «compila y la home carga» es la frase más peligrosa de internet.

## la escena del crimen

La web corría en una máquina virtual autoalojada en Google Cloud, gestionada con Coolify, con la aplicación en su propio contenedor Docker detrás de Traefik. Un montaje respetable. Controlas tus despliegues, tus recursos, tu red. También controlas tus propios desastres, que es la parte que nadie pone en la página de inicio.

Los síntomas eran simples y crueles. Cada cierto tiempo, la web dejaba de responder. Las páginas no cargaban. Las peticiones entraban y no salía nada. Reiniciar la aplicación lo devolvía todo a la vida, que es lo más sospechoso que puede hacer un sistema roto. Una web que se recupera al reiniciarla no está curada. Solo está esperando su próxima cita.

El framework era Next.js 13.5.1.

Quédate con ese número. Es el arma del crimen.

## las constantes eran excelentes

El primer instinto con una web congelada es culpar a la máquina. Se habrá quedado sin memoria. La CPU estará al cien por cien. Algo se estará cayendo y reiniciando en bucle. Así que miras, y los resultados vuelven como un análisis de sangre impecable:

- Unos 3,8 GB de memoria libre en el servidor.
- Unos 312 MB de memoria usados por la aplicación afectada.
- Un uso de CPU insignificante.
- Ningún reinicio del contenedor Docker.
- Ni rastro de una muerte por falta de memoria.

El contenedor seguía en pie incluso cuando la web era inaccesible. Ese es el detalle que importa. Esto no era un servidor caído. Un servidor caído, al menos, tiene la decencia de parecer muerto. Esto era algo dentro de la aplicación, vivo y coleando, sujetando la puerta para que no se abriera.

![Infografía: el informe de autopsia. Memoria disponible, 3,8 GB, normal. Memoria de la aplicación, 312 MB, normal. CPU, insignificante, normal. Reinicios del contenedor, cero, normal. Muertes por falta de memoria, cero, normal. Web, no responde, fallecida. Causa de la muerte: pendiente.](/images/journal/the-server-is-fine/es/02-autopsy.webp)
*El informe de autopsia. Todo normal, salvo lo único que ve la gente.*

Aquí es donde mucha gente hace lo caro. Amplía el servidor. Más memoria, más núcleos, una máquina más grande, una factura más grande. Y durante unos días hasta puede parecer que ha funcionado, porque la mayoría de los problemas tardan un poco en volver. Pero si tu gestor de peticiones espera para siempre, un servidor más grande solo le da una habitación más cómoda en la que esperar.

## la pista en los logs

Los logs de la aplicación tenían una línea que destacaba entre el ruido:

`TypeError: Cannot read properties of undefined (reading 'workers')`

No es una línea dramática. No grita. Es el tipo de mensaje que pasas de largo cincuenta veces en un día normal. Pero señalaba lejos de la máquina y directamente al framework, y en este tipo de investigación ese es el momento en que el detective deja el café.

## la puerta que nadie instaló

El culpable era CVE-2024-56332, una vulnerabilidad de denegación de servicio en versiones antiguas de Next.js.

Tiene que ver con las Server Actions, una función de Next.js que permite que un formulario o un botón llamen directamente a código del servidor. Las peticiones de Server Actions llevan una cabecera especial llamada `Next-Action`. Los bots automáticos, que se pasan la vida probando todos los picaportes de internet, envían peticiones POST con esa cabecera a ver qué pasa. En las versiones afectadas, lo que pasa es que Next.js sufre un error interno al procesar la petición y deja la conexión abierta. No un rato. Indefinidamente.

Aquí viene la parte negra. Esta aplicación no usaba Server Actions. Ni una. Nadie había creado ninguna.

Daba igual. El framework antiguo seguía exponiendo el camino que las gestionaba. Es como si te robaran por una puerta trasera que nunca mandaste instalar, en una casa que te vendieron sin puerta trasera, alguien que solo la encontró porque prueba todas las paredes de la calle.

Una petición colgada no es nada. Pero los bots no mandan una. A medida que esas peticiones se acumulaban, cada una con una conexión abierta y sin ir a ninguna parte, la aplicación se iba quedando sin sitio para las visitas reales. El contenedor seguía vivo. La gráfica de memoria seguía tranquila. La CPU tenía un día relajado. Y la web, vista desde fuera, estaba muerta.

![Infografía: cómo mata a una web una función que no usa. Uno, un bot envía una petición POST con la cabecera Next-Action. Dos, Next.js 13.5.1 sufre un error interno. Tres, la conexión se queda abierta para siempre. Cuatro, el bot manda otra. Cinco, las visitas reales esperan en una cola que no avanza. Server Actions que usa la web: ninguna.](/images/journal/the-server-is-fine/es/03-hanging-request.webp)
*Cómo te puede tumbar una función que nunca usaste.*

El arreglo existía. La vulnerabilidad se corrigió en Next.js 13.5.8 y versiones posteriores. La web estaba en la 13.5.1, a unos pocos números de la salvación, como siempre pasa en las películas de terror: una puerta, un tramo de escalera, una versión de parche.

Así que actualizar el framework no era opcional. Pero cuando abres una pared para arreglar una tubería, sueles encontrar otras cosas dentro.

## cinco cadáveres más en las paredes

La auditoría de seguridad encontró otras cinco debilidades. Ninguna causaba el bloqueo por sí sola, pero cada una le daba al servidor trabajo que no necesitaba o dejaba una ventana abierta al abuso. Un buen incidente nunca es una sola cosa. Es una cosa y su reparto secundario.

**Una: un optimizador de imágenes que nadie usaba.** Next.js trae un endpoint de optimización de imágenes. En esta web estaba configurado para aceptar imágenes de dominios de Supabase con comodín, con una caché de treinta días. La aplicación no usaba `next/image` para nada. Sus imágenes ya se convertían a WebP durante la compilación y se servían directamente. O sea, la web mantenía un servicio público que redimensionaba fotos para quien lo pidiera, sin ningún beneficio propio. Es el equivalente servidor de dejar la tienda abierta toda la noche, con las luces encendidas y nadie dentro. Se desactivó.

**Dos: peticiones a la base de datos sin tiempo límite.** El cliente de Supabase no tenía un tiempo límite explícito. Si una petición a la base de datos se atascaba, la aplicación esperaba. Y esperaba. No había ningún momento en que se rindiera, lo cual es admirable en un perro y catastrófico en un servidor web. Se puso un límite de ocho segundos, así que una petición atascada ahora falla, limpiamente, en lugar de tener una conexión abierta hasta la muerte térmica del universo.

**Tres: una caché sin sentido de la proporción.** El gestor de contenidos vaciaba la caché de toda la web después de actualizaciones normales de contenido. Corriges una errata en un artículo y a toda la web se le dice que olvide todo lo que sabía y empiece de cero. La caché se rediseñó en torno a la revalidación dirigida: etiquetas de caché por tabla de la base de datos e invalidación más cuidadosa de rutas concretas, para que un cambio solo refresque lo que de verdad toca. Además, las lecturas compartidas de la base de datos se envolvieron en `cache()` de React, para que la misma consulta no se ejecute tres veces en una sola petición por tres partes de la página que nunca hablan entre sí.

**Cuatro: un journal que abría a cualquiera.** Las direcciones desconocidas del journal se generaban al vuelo, así que cada URL inventada lanzaba una consulta a la base de datos. A los bots les encantan las URLs inventadas. Se cambió el enrutado para que un slug de artículo desconocido devuelva sin más un 404, sin preguntarle nada a la base de datos. Hay una contrapartida honesta: publicar una dirección completamente nueva en el journal ahora requiere redesplegar. Editar artículos existentes sigue funcionando sin recompilar nada.

**Cinco: una cerradura con la llave pegada con celo.** El estudio privado, la zona donde se edita el contenido, usaba un valor fijo de cookie para el acceso. Algunas de sus rutas de API no comprobaban si quien las llamaba había iniciado sesión; confiaban en que el middleware ya lo hubiera hecho. El middleware solo no bastaba, por una vulnerabilidad conocida de Next.js que permite saltárselo. Si el único guardia está en la puerta, y la puerta tiene un rodeo conocido, no tienes guardia. Tienes decoración.

El acceso al estudio se rehízo con sesiones firmadas HMAC-SHA256 con caducidad. Las páginas y las rutas de API protegidas comprueban ahora la sesión en el servidor, cada una, cada vez. Eso no fue un ajuste de rendimiento. Fue un arreglo de seguridad que apareció durante una investigación de rendimiento, que es como se encuentran casi todos: buscando otra cosa.

![Infografía: la rueda de reconocimiento de los otros cinco sospechosos, antes y después. Optimizador de imágenes: público, Supabase con comodín, caché de treinta días; después, desactivado. Peticiones a la base de datos: sin tiempo límite; después, ocho segundos. Invalidación de caché: toda la web; después, etiquetas y rutas concretas. URLs desconocidas del journal: una consulta cada una; después, un 404. Acceso al estudio: cookie con valor fijo; después, sesiones firmadas HMAC-SHA256 comprobadas en el servidor.](/images/journal/the-server-is-fine/es/04-line-up.webp)
*El reparto secundario. Ninguno lo hizo solo. Todos estaban en la habitación.*

## la actualización, o cómo mudarse sin hacer cajas

La actualización del framework no fue un retoque de parche. Fue una mudanza.

| Componente | Antes | Después |
|---|---|---|
| Next.js | 13.5.1 | 15.5.29 |
| React | 18.2.0 | 19.3.1 |
| Node.js | sin fijar explícitamente | 22.x |

«Sin fijar explícitamente» merece su propio minuto de silencio. Significa que la versión de Node.js que movía la web era la que le apeteciera ese día al entorno de compilación. Casi siempre funciona. Casi siempre.

Pasar a React 19 hizo lo que hacen siempre las actualizaciones grandes: encontró el único paquete viejo que aún cree que estamos en 2023. El primer despliegue en Coolify falló porque una versión antigua de `cmdk` declaraba una dependencia peer de React 18 y se negaba a colaborar.

Hay un atajo famoso. Añades `--legacy-peer-deps` a la instalación, npm deja de quejarse, la compilación sale en verde y todo el mundo se va a comer. Es el equivalente informático de quitarle las pilas al detector de humo porque no para de pitar. No se usó. Los paquetes incompatibles se actualizaron a versiones compatibles con React 19, y el nuevo conjunto de dependencias se probó con una instalación normal de npm, comprobaciones estrictas de dependencias peer y compilaciones de producción completas.

El despliegue bueno salió por Coolify usando Railpack.

Y aquí está la única buena noticia de toda la historia por la que nadie tuvo que pelear: la compilación fallida no tumbó la web. Coolify mantuvo el contenedor anterior sirviendo tráfico hasta que el nuevo compiló bien. Las visitas nunca vieron el fallo. En algún rincón de la infraestructura, algo estaba siendo sensato, en silencio, sin que nadie se lo pidiera.

## las pruebas, o comprobar que el muerto está muerto

Un arreglo sin probar es una teoría. Así que a la aplicación actualizada se le lanzaron justo las peticiones que antes le hacían daño, y algunas normales para asegurarse de que no se había roto nada.

| Prueba | Resultado tras el arreglo |
|---|---|
| Petición inválida de Server Action | 404 en unos 4 ms |
| Endpoint público del optimizador de imágenes | 404 |
| Artículo del journal desconocido | 404 en unos 18 ms |
| Escritura en la API del estudio sin sesión | 401 |
| Páginas públicas normales | 200 |

Mira otra vez la primera fila. El mismo tipo de petición que antes dejaba la web colgada para siempre ahora recibe un no en unos cuatro milisegundos. Ahí está todo el incidente en una fila: la diferencia entre una puerta que se traga a la gente y una puerta que simplemente está cerrada con llave.

![Infografía: las etiquetas del depósito. Petición inválida de Server Action, 404, unos 4 ms. Optimizador de imágenes público, 404. Artículo del journal desconocido, 404, unos 18 ms. Escritura en la API del estudio sin sesión, 401. Páginas públicas normales, 200. Redesplegada y confirmada en línea el 14 de diciembre de 2026.](/images/journal/the-server-is-fine/es/05-toe-tags.webp)
*Los resultados. Cuatro negativas educadas y una bienvenida.*

La web se redesplegó y se confirmó en línea el 14 de diciembre de 2026.

Para ser preciso con lo que está hecho y lo que no: el informe completo de la incidencia también recoge protecciones extra en el proxy, healthchecks y límites de recursos como trabajo pendiente. No todo estaba confirmado como desplegado en el momento del informe. Prefiero decirlo claro antes que dejar que un final bonito parezca un final terminado. El fuego está apagado. Las alarmas de incendio están en la lista de la compra.

## lo que no te dicen las luces verdes

Tener tu propia infraestructura se parece mucho a ser dueño de una casa en lugar de alquilar. Eliges todo. También arreglas todo, incluidas cosas que no sabías que una casa podía tener.

Un contenedor marcado como en marcha no significa que la aplicación de dentro esté sana. Significa que existe un proceso. Una web muerta puede ser un contenedor funcionando perfectamente, igual que una tienda puede estar abierta con la puerta atascada. Una CPU baja no significa que todo funcione; a veces significa que no funciona nada y la máquina está muy tranquila al respecto. Y añadir capacidad nunca arreglará una petición que espera para siempre. Solo le da más espacio a la espera.

La lección a la que siempre vuelvo es la aburrida. Investiga la aplicación, no solo la máquina en la que vive. En una web Next.js en producción, mantener el framework al día, mantener las dependencias compatibles, ponerle tiempos límite a la base de datos, cachear con algo de disciplina y exigir la autenticación en el servidor no son tareas que se hacen después de la infraestructura. Son la infraestructura.

Hace un tiempo escribí sobre [la web que se cuida sola](https://wellyington.github.io/journal/es/articles/la-web-que-se-cuida-sola/) y sobre qué merece la pena pagar una vez que una web está en línea. Esta es la cara menos glamurosa de esa misma idea. Una web no se cuida sola porque se construyó bien una vez. Se cuida sola porque alguien mantiene el framework al día, cierra las puertas que nadie usa y revisa las cerraduras de las que sí.

También es un buen contrapeso a mi propio [toda web empieza con un cubo](https://wellyington.github.io/journal/es/articles/toda-web-empieza-con-un-cubo/), donde el peligro era una escena 3D que quería demasiado. Aquí el peligro era el contrario: una web que parecía tranquila y sencilla y a la que estaban estrangulando en silencio peticiones que nunca debió recibir.

## la conclusión

Un despliegue no está terminado porque la compilación salió bien y la home cargó. Ese es solo el momento en que el paciente se incorpora. La pregunta de verdad es qué pasa a las tres de la mañana, cuando la web está sola con internet y un bot que no duerme empieza a probar todos los picaportes de todas las puertas, incluidas las que olvidaste que tenías.

Esta web no necesitaba un servidor más grande. Necesitaba un framework más seguro, peticiones a la base de datos que sepan cuándo rendirse, una caché que solo olvide lo que debe, rutas que digan que no rápido y un acceso que compruebe quién eres cada vez.

Esa es la diferencia entre poner una web en marcha y hacerla lo bastante fiable para producción. Una de las dos se ve bien en el panel. La otra está bien.

Soy diseñador web en Estepona, en la Costa del Sol, y construyo y mantengo webs para negocios de España y otros países, incluida la parte poco glamurosa que viene después del lanzamiento. Si tu web se cae una y otra vez mientras tu servidor jura que está bien, escríbeme desde [la web principal](https://wellyington.github.io/es/). Te diré en un lenguaje claro si necesita una máquina más grande o, mucho más probable, que alguien mire bien lo que corre dentro.
