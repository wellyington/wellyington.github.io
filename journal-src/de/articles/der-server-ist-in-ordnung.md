---
date: 2026-12-14 08:30:00 +0100
ref: the-server-is-fine
title: "der server ist in ordnung"
category: "Web Cafe"
tags: [web cafe, next.js, self-hosting, störungsbericht, websicherheit]
lede: "Eine Website, die immer wieder starb, während ihr Server kerngesund aussah: eine alte Next.js-Schwachstelle, Bots, die an eine Tür klopfen, die die Website nie benutzt hat, fünf weitere Schwächen in den Wänden, und was nötig war, damit sie zuverlässig läuft und nicht nur eingeschaltet ist."
seo_title: "Next.js-Website hängt, der Server ist in Ordnung: ein echter Vorfall"
description: "Ein Störungsbericht mit schwarzem Humor: Eine selbst gehostete Next.js-13.5.1-Website auf Google Cloud mit Coolify, Docker und Traefik fror bei gesunder CPU und gesundem Speicher ein. Ursache war CVE-2024-56332, dazu fünf weitere Schwächen, ein Upgrade auf Next.js 15 und React 19 und die Tests, die die Lösung belegten."
keywords:
  - "Next.js Website hängt obwohl der Server in Ordnung ist"
  - "CVE-2024-56332 Denial of Service bei Next.js Server Actions"
  - "Bots senden POST-Anfragen mit Next-Action-Header"
  - "Next.js selbst hosten mit Coolify Docker und Traefik"
  - "Upgrade von Next.js 13 auf Next.js 15 und React 19"
  - "React 19 Peer-Dependency-Fehler ohne legacy-peer-deps"
  - "Timeout für den Supabase-Client in Next.js"
  - "Next.js Bildoptimierer abschalten ohne next/image"
  - "warum Next.js Middleware für Authentifizierung nicht reicht"
  - "Horrorgeschichten aus der Webentwicklung"
image: https://wellyington.github.io/images/journal/the-server-is-fine/de/01-cover.webp
image_alt: "Illustration: ein Server-Dashboard, auf dem alle Werte grün sind, App-Speicher 312 MB, CPU vernachlässigbar, Neustarts null, Container läuft, daneben ein Browserfenster mit einem Ladekreis, der nie aufhört, unter der Überschrift Der Server ist in Ordnung."
image_caption: "Alle Lampen grün. Niemand kann die Website öffnen."
---

Es gibt eine besondere Art von Stille, die es nur in der Webentwicklung gibt. Es ist die Stille einer Website, die nicht wirklich ausgefallen ist. Sie wirft niemandem Fehler entgegen. Sie zeigt keine traurige Wolke und keinen 502. Sie antwortet einfach nicht. Sie tippen die Adresse ein, der kleine Kreis im Tab beginnt sich zu drehen, und er dreht sich weiter, höflich, für immer, wie ein Kellner, der Ihre Bestellung aufnimmt und dann auswandert.

Dann öffnen Sie das Server-Dashboard, und alles ist in Ordnung.

Der Speicher ist in Ordnung. Die CPU ist in Ordnung. Der Container läuft. Nichts wurde neu gestartet. Nichts wurde beendet. Das Monitoring ist ein Feld grüner Lampen, das digitale Gegenstück zu einem Arzt, der der Familie erklärt, die Vitalwerte des Patienten seien hervorragend, während der Patient daliegt und nicht atmet.

Das ist die Geschichte einer solchen Website, der Website eines Kunden, die ich vor Kurzem von den Toten zurückholen musste. Es ist auch die Geschichte davon, wie eine Website an einer Funktion sterben kann, die sie nie benutzt hat, warum ein größerer Server nichts geändert hätte, und warum „der Build läuft und die Startseite lädt“ der gefährlichste Satz im Netz ist.

## der tatort

Die Website lief auf einer selbst gehosteten virtuellen Maschine bei Google Cloud, verwaltet über Coolify, die Anwendung in einem eigenen Docker-Container hinter Traefik. Ein respektables Setup. Sie kontrollieren Ihre Deployments, Ihre Ressourcen, Ihr Netzwerk. Sie kontrollieren auch Ihre eigenen Katastrophen, und das ist der Teil, den niemand auf die Landingpage schreibt.

Die Symptome waren einfach und grausam. Immer wieder antwortete die Website nicht mehr. Seiten luden nicht. Anfragen gingen hinein, und nichts kam heraus. Ein Neustart der Anwendung erweckte alles wieder zum Leben, und das ist das Verdächtigste, was ein kaputtes System tun kann. Eine Website, die sich nach einem Neustart erholt, ist nicht geheilt. Sie wartet nur auf ihren nächsten Termin.

Das Framework war Next.js 13.5.1.

Merken Sie sich diese Zahl. Sie ist die Tatwaffe.

## die vitalwerte waren hervorragend

Der erste Reflex bei einer eingefrorenen Website ist, der Maschine die Schuld zu geben. Der Speicher muss voll sein. Die CPU muss bei hundert Prozent stehen. Irgendetwas muss in einer Schleife abstürzen und neu starten. Also prüft man, und die Ergebnisse kommen zurück wie ein tadelloses Blutbild:

- Etwa 3,8 GB freier Arbeitsspeicher auf dem Server.
- Rund 312 MB Speicherverbrauch der betroffenen Anwendung.
- Vernachlässigbare CPU-Last.
- Keine Neustarts des Docker-Containers.
- Keine Spur eines Kills wegen Speichermangels.

Der Container blieb oben, auch während die Website unerreichbar war. Das ist das Detail, auf das es ankommt. Das war kein Serverabsturz. Ein abgestürzter Server hat wenigstens den Anstand, tot auszusehen. Das hier war etwas in der Anwendung, quicklebendig, das die Tür zuhielt.

![Infografik: der Obduktionsbericht. Verfügbarer Speicher, 3,8 GB, normal. Speicher der Anwendung, 312 MB, normal. CPU, vernachlässigbar, normal. Container-Neustarts, null, normal. Kills wegen Speichermangels, null, normal. Website, antwortet nicht, verstorben. Todesursache: ungeklärt.](/images/journal/the-server-is-fine/de/02-autopsy.webp)
*Der Obduktionsbericht. Alles normal, bis auf den Teil, den Menschen sehen.*

An dieser Stelle machen viele das Teure. Sie rüsten den Server auf. Mehr Speicher, mehr Kerne, eine größere Maschine, eine größere Rechnung. Und ein paar Tage lang sieht es vielleicht sogar so aus, als hätte es geholfen, weil die meisten Probleme eine Weile brauchen, bis sie zurückkommen. Aber wenn Ihre Anfrageverarbeitung ewig wartet, gibt ihr ein größerer Server nur ein bequemeres Zimmer zum Warten.

## die spur in den logs

In den Logs der Anwendung stand eine Zeile, die sich vom Rauschen abhob:

`TypeError: Cannot read properties of undefined (reading 'workers')`

Keine dramatische Zeile. Sie schreit nicht. Es ist die Art von Meldung, über die man an einem normalen Tag fünfzigmal hinwegscrollt. Aber sie zeigte weg von der Maschine und direkt auf das Framework, und in so einer Ermittlung ist das der Moment, in dem der Detektiv den Kaffee abstellt.

## die tür, die niemand eingebaut hat

Der Täter war CVE-2024-56332, eine Denial-of-Service-Schwachstelle in älteren Next.js-Versionen.

Sie betrifft Server Actions, eine Next.js-Funktion, mit der ein Formular oder ein Knopf direkt Code auf dem Server aufrufen kann. Anfragen an Server Actions tragen einen speziellen Header namens `Next-Action`. Automatische Bots, die ihr ganzes Leben damit verbringen, jede Türklinke im Internet zu probieren, schicken POST-Anfragen mit diesem Header, um zu sehen, was passiert. In den betroffenen Versionen passiert Folgendes: Next.js läuft bei der Verarbeitung in einen internen Fehler und lässt die Verbindung offen. Nicht eine Weile. Unbegrenzt.

Jetzt der schwarze Teil. Diese Anwendung nutzte keine Server Actions. Keine einzige. Niemand hatte je eine gebaut.

Es spielte keine Rolle. Das alte Framework bot den Weg, der sie verarbeitet, trotzdem an. Als würde bei Ihnen durch eine Hintertür eingebrochen, die Sie nie bestellt haben, in einem Haus, das Ihnen ohne Hintertür verkauft wurde, von jemandem, der sie nur fand, weil er an jede Wand in der Straße klopft.

Eine hängende Anfrage ist nichts. Aber Bots schicken nicht eine. Während sich diese Anfragen stapelten, jede mit einer offenen Verbindung und ohne Ziel, ging der Anwendung nach und nach der Platz für echte Besucher aus. Der Container lebte. Die Speicherkurve blieb ruhig. Die CPU hatte einen entspannten Tag. Und die Website war von außen betrachtet tot.

![Infografik: Wie eine ungenutzte Funktion eine Website tötet. Erstens, ein Bot schickt eine POST-Anfrage mit Next-Action-Header. Zweitens, Next.js 13.5.1 läuft in einen internen Fehler. Drittens, die Verbindung bleibt für immer offen. Viertens, der Bot schickt die nächste. Fünftens, echte Besucher warten in einer Schlange, die sich nicht bewegt. Von der Website genutzte Server Actions: keine.](/images/journal/the-server-is-fine/de/03-hanging-request.webp)
*Wie eine Funktion, die Sie nie benutzt haben, Sie trotzdem lahmlegen kann.*

Die Lösung gab es. Die Schwachstelle wurde in Next.js 13.5.8 und späteren Versionen behoben. Die Website lief auf 13.5.1, ein paar kleine Zahlen von der Rettung entfernt, wie immer im Horrorfilm: eine Tür, ein Treppenabsatz, ein Patch-Release.

Das Framework zu aktualisieren war also keine Option, sondern Pflicht. Aber wenn man eine Wand öffnet, um ein Rohr zu reparieren, findet man meistens noch andere Dinge darin.

## fünf weitere leichen in den wänden

Das Sicherheitsaudit fand fünf weitere Schwächen. Keine davon verursachte das Einfrieren allein, aber jede gab dem Server unnötige Arbeit oder ließ ein Fenster für Missbrauch offen. Ein guter Vorfall ist nie nur eine Sache. Er ist eine Sache und ihre Nebendarsteller.

**Eins: ein Bildoptimierer, den niemand benutzte.** Next.js hat einen eingebauten Endpunkt zur Bildoptimierung. Auf dieser Website war er so eingestellt, dass er Bilder von Supabase-Hosts per Wildcard annahm, mit einer Cache-Dauer von dreißig Tagen. Die Anwendung nutzte `next/image` überhaupt nicht. Ihre Bilder wurden schon beim Build als WebP erzeugt und direkt ausgeliefert. Die Website betrieb also einen öffentlichen Dienst, der für jeden Bilder skalierte, der danach fragte, ohne jeden eigenen Nutzen. Das Server-Gegenstück zu einem Laden, der die ganze Nacht offen hat, mit Licht an und niemandem drin. Er wurde abgeschaltet.

**Zwei: Datenbankanfragen ohne Timeout.** Der Supabase-Client hatte kein ausdrückliches Timeout. Blieb eine Datenbankanfrage hängen, wartete die Anwendung. Und wartete. Es gab keinen Punkt, an dem sie aufgab, was bei einem Hund bewundernswert ist und bei einem Webserver katastrophal. Ein Timeout von acht Sekunden kam hinzu, und eine hängende Anfrage scheitert jetzt sauber, statt eine Verbindung bis zum Wärmetod des Universums offen zu halten.

**Drei: ein Cache ohne Augenmaß.** Das Content-Management-System leerte nach gewöhnlichen Inhaltsänderungen den Cache der gesamten Website. Ein Tippfehler in einem Artikel korrigiert, und die ganze Website sollte alles vergessen, was sie wusste, und von vorn anfangen. Das Caching wurde auf gezielte Revalidierung umgestellt: Cache-Tags pro Datenbanktabelle und eine sorgfältigere Invalidierung einzelner Pfade, damit eine Änderung nur auffrischt, was sie tatsächlich betrifft. Gemeinsam genutzte Datenbank-Lesefunktionen wurden außerdem in Reacts `cache()` gepackt, damit dieselbe Abfrage nicht dreimal in einer Anfrage läuft, nur weil drei Teile der Seite nie miteinander reden.

**Vier: ein Journal, das jedem aufmachte.** Unbekannte Journal-Adressen wurden spontan gerendert, also löste jede erfundene URL eine Datenbankabfrage aus. Bots lieben erfundene URLs. Das Routing wurde so geändert, dass ein unbekannter Artikel-Slug einfach einen 404 zurückgibt, ohne die Datenbank zu fragen. Es gibt einen ehrlichen Haken: Eine völlig neue Journal-Adresse zu veröffentlichen braucht jetzt ein neues Deployment. Bestehende Artikel lassen sich weiter ohne Neubau bearbeiten.

**Fünf: ein Schloss mit festgeklebtem Schlüssel.** Das private Studio, der Bereich, in dem Inhalte bearbeitet werden, nutzte für den Login einen festen Cookie-Wert. Einige seiner API-Routen prüften gar nicht selbst, ob der Aufrufer angemeldet war; sie verließen sich darauf, dass die Middleware das schon erledigt hatte. Middleware allein reichte nicht, wegen einer bekannten Next.js-Schwachstelle, mit der sich die Middleware umgehen lässt. Wenn der einzige Wächter am Tor steht und das Tor einen bekannten Umweg hat, haben Sie keinen Wächter. Sie haben Dekoration.

Der Studio-Login wurde auf signierte HMAC-SHA256-Sitzungen mit Ablaufzeit umgebaut. Geschützte Seiten und API-Routen prüfen die Sitzung jetzt auf dem Server, jede einzelne, jedes Mal. Das war keine Performance-Optimierung. Das war ein Sicherheitsfix, der bei einer Performance-Untersuchung gefunden wurde, und so werden die meisten Sicherheitsfixes gefunden: während man etwas anderes sucht.

![Infografik: die Gegenüberstellung der fünf weiteren Verdächtigen, vorher und nachher. Bildoptimierer: öffentlich, Supabase per Wildcard, dreißig Tage Cache; danach abgeschaltet. Datenbankanfragen: kein Timeout; danach acht Sekunden. Cache-Invalidierung: die ganze Website; danach gezielte Tags und Pfade. Unbekannte Journal-URLs: je eine Datenbankabfrage; danach ein 404. Studio-Login: fester Cookie-Wert; danach signierte HMAC-SHA256-Sitzungen, serverseitig geprüft.](/images/journal/the-server-is-fine/de/04-line-up.webp)
*Die Nebendarsteller. Keiner war es allein. Alle waren im Raum.*

## das upgrade, oder umziehen ohne kisten zu packen

Das Framework-Upgrade war kein kleiner Patch. Es war ein Umzug.

| Komponente | Vorher | Nachher |
|---|---|---|
| Next.js | 13.5.1 | 15.5.29 |
| React | 18.2.0 | 19.3.1 |
| Node.js | nicht ausdrücklich festgelegt | 22.x |

„Nicht ausdrücklich festgelegt“ verdient eine eigene Schweigeminute. Es heißt, dass die Node.js-Version, auf der die Website lief, die war, nach der der Build-Umgebung an diesem Tag gerade war. Meistens funktioniert das. Meistens.

Der Wechsel auf React 19 tat, was große Upgrades immer tun: Er fand das eine alte Paket, das noch glaubt, es sei 2023. Das erste Deployment über Coolify scheiterte, weil eine ältere Version von `cmdk` eine Peer-Dependency auf React 18 angab und sich weigerte mitzumachen.

Es gibt einen berühmten Ausweg. Man hängt `--legacy-peer-deps` an die Installation, npm hört auf zu meckern, der Build wird grün, und alle gehen essen. Das ist das Software-Gegenstück dazu, die Batterie aus dem Rauchmelder zu nehmen, weil er ständig piept. Das kam nicht infrage. Die inkompatiblen Pakete wurden auf Versionen aktualisiert, die React 19 unterstützen, und die neuen Abhängigkeiten wurden mit einer normalen npm-Installation, strengen Peer-Dependency-Prüfungen und vollständigen Produktions-Builds getestet.

Das erfolgreiche Deployment ging über Coolify mit Railpack raus.

Und hier ist die einzige gute Nachricht der ganzen Geschichte, für die niemand kämpfen musste: Der gescheiterte Build hat die Website nicht vom Netz genommen. Coolify ließ den vorherigen Container weiter Traffic bedienen, bis der Ersatz erfolgreich gebaut war. Besucher haben den Fehler nie gesehen. Irgendwo in der Infrastruktur war etwas vernünftig, leise, ohne dass jemand darum gebeten hätte.

## die tests, oder prüfen, ob die leiche wirklich tot ist

Ein ungetesteter Fix ist eine Theorie. Also wurde die aktualisierte Anwendung genau mit den Anfragen angestupst, die ihr früher wehgetan hatten, und mit ein paar normalen, um sicherzugehen, dass nichts Alltägliches kaputt war.

| Test | Ergebnis nach dem Fix |
|---|---|
| Ungültige Server-Action-Anfrage | 404 in etwa 4 ms |
| Öffentlicher Endpunkt des Bildoptimierers | 404 |
| Unbekannter Journal-Artikel | 404 in etwa 18 ms |
| Schreibzugriff auf die Studio-API ohne Login | 401 |
| Normale öffentliche Seiten | 200 |

Schauen Sie sich die erste Zeile noch einmal an. Dieselbe Art von Anfrage, die die Website früher für immer aufgehängt hat, bekommt jetzt in etwa vier Millisekunden ein Nein. Das ist der ganze Vorfall in einer Zeile: der Unterschied zwischen einer Tür, die Menschen verschluckt, und einer Tür, die einfach abgeschlossen ist.

![Infografik: die Zehenzettel. Ungültige Server-Action-Anfrage, 404, etwa 4 ms. Öffentlicher Bildoptimierer, 404. Unbekannter Journal-Artikel, 404, etwa 18 ms. Schreibzugriff auf die Studio-API ohne Login, 401. Normale öffentliche Seiten, 200. Neu ausgerollt und am 14. Dezember 2026 als live bestätigt.](/images/journal/the-server-is-fine/de/05-toe-tags.webp)
*Die Testergebnisse. Vier höfliche Absagen und ein Willkommen.*

Die Website wurde neu ausgerollt und am 14. Dezember 2026 als live bestätigt.

Um genau zu sein, was erledigt ist und was nicht: Der vollständige Störungsbericht führt außerdem zusätzliche Schutzmaßnahmen am Proxy, Healthchecks und Ressourcenlimits als Folgearbeiten auf. Nicht alles davon war zum Zeitpunkt des Berichts als ausgerollt bestätigt. Das sage ich lieber klar, als ein ordentliches Ende wie ein fertiges aussehen zu lassen. Das Feuer ist aus. Die Rauchmelder stehen auf der Einkaufsliste.

## was die grünen lampen nicht sagen

Eigene Infrastruktur zu betreiben ist so ähnlich, wie ein Haus zu besitzen statt zu mieten. Sie entscheiden alles. Sie reparieren auch alles, einschließlich Dinge, von denen Sie nicht wussten, dass ein Haus sie haben kann.

Ein Container mit dem Status „läuft“ heißt nicht, dass die Anwendung darin gesund ist. Es heißt, dass ein Prozess existiert. Eine tote Website kann ein tadellos laufender Container sein, so wie ein Laden geöffnet haben kann, während die Tür klemmt. Niedrige CPU-Last heißt nicht, dass alles funktioniert; manchmal heißt sie, dass nichts funktioniert und die Maschine das sehr gelassen nimmt. Und mehr Kapazität repariert nie eine Anfrage, die ewig wartet. Sie gibt dem Warten nur mehr Platz.

Die Lehre, zu der ich immer wieder zurückkomme, ist die langweilige. Untersuchen Sie die Anwendung, nicht nur die Maschine, auf der sie lebt. Bei einer Next.js-Website in Produktion sind ein aktuelles Framework, kompatible Abhängigkeiten, Timeouts für die Datenbank, diszipliniertes Caching und serverseitig erzwungene Authentifizierung keine Aufgaben, die nach der Infrastruktur kommen. Sie sind die Infrastruktur.

Vor einer Weile habe ich über [die website, die sich selbst pflegt](https://wellyington.github.io/journal/de/articles/die-website-die-sich-selbst-pflegt/) geschrieben, und darüber, wofür es sich zu zahlen lohnt, wenn eine Website erst einmal live ist. Das hier ist die weniger glamouröse Seite derselben Idee. Eine Website pflegt sich nicht selbst, weil sie einmal gut gebaut wurde. Sie pflegt sich selbst, weil jemand das Framework aktuell hält, die Türen schließt, die niemand benutzt, und die Schlösser der Türen prüft, die benutzt werden.

Es ist auch ein gutes Gegengewicht zu meinem eigenen [jede website beginnt mit einem würfel](https://wellyington.github.io/journal/de/articles/jede-website-beginnt-mit-einem-wuerfel/), wo die Gefahr eine 3D-Szene war, die zu viel wollte. Hier war die Gefahr das Gegenteil: eine Website, die ruhig und einfach aussah und still von Anfragen erwürgt wurde, die sie nie hätte bekommen sollen.

## das fazit

Ein Deployment ist nicht fertig, weil der Build geklappt und die Startseite geladen hat. Das ist nur der Moment, in dem der Patient sich im Bett aufsetzt. Die eigentliche Frage ist, was um drei Uhr nachts passiert, wenn die Website allein mit dem Internet ist und ein Bot, der nie schläft, anfängt, jede Klinke an jeder Tür zu probieren, auch an denen, die Sie vergessen haben.

Diese Website brauchte keinen größeren Server. Sie brauchte ein sichereres Framework, Datenbankanfragen, die wissen, wann sie aufgeben, einen Cache, der nur vergisst, was er soll, Routen, die schnell Nein sagen, und einen Login, der jedes Mal prüft, wer Sie sind.

Das ist der Unterschied zwischen einer Website, die läuft, und einer, die zuverlässig genug für den Produktivbetrieb ist. Die eine sieht auf dem Dashboard gut aus. Die andere ist in Ordnung.

Ich bin Webdesigner in Estepona an der Costa del Sol und baue und betreue Websites für Unternehmen in Spanien und darüber hinaus, einschließlich des unglamourösen Teils, der nach dem Launch kommt. Wenn Ihre Website immer wieder umfällt, während Ihr Server schwört, alles sei in Ordnung, schreiben Sie mir über [die Hauptseite](https://wellyington.github.io/de/). Ich sage Ihnen in klarer Sprache, ob sie eine größere Maschine braucht oder, viel wahrscheinlicher, einen genaueren Blick auf das, was in ihr läuft.
