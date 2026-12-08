---
date: 2026-12-08 14:00:00 +0100
ref: every-website-starts-with-a-cube
title: "jede website beginnt mit einem würfel"
category: "Web Cafe"
tags: [web cafe, satire, three.js, 3d-websites, web-performance]
lede: "Eine kurze, leicht bittere Geschichte jedes Three.js-Projekts, das es je gab: der unschuldige Würfel, die Kamera, die ausbricht, die sechzehn Millisekunden, die Ihnen zum Leben bleiben, das 480-MB-Modell und der Kunde, der alles liebt und das Logo gern ein bisschen größer hätte."
seo_title: "Three.js-Satire: Wie aus einer einfachen Website eine Raumfahrtmission wird"
description: "Ein schwarzhumoriger Blick auf 3D-Websites mit Three.js, vom ersten rotierenden Würfel über die Kamera, die Performance auf dem Handy und riesige glTF-Dateien bis zum Kundenfeedback, mit einer ernsthaften Checkliste, wann sich 3D lohnt und wann nicht."
keywords:
  - "lustige Three.js-Geschichten für Webentwickler"
  - "Satire über Webentwicklung und Kundenfeedback"
  - "lohnt sich Three.js für eine Firmenwebsite"
  - "Three.js-Performance auf dem Handy optimieren"
  - "wann man auf 3D auf der Website verzichten sollte"
  - "glTF-Datei zu groß für das Web"
  - "WebGL-Fallback für ältere Handys"
  - "ausufernder Projektumfang im Webdesign"
  - "Kunde will das Logo größer"
  - "Humor-Blog über Webdesign"
about:
  type: "SoftwareApplication"
  name: "Three.js"
  url: "https://threejs.org/"
image: https://wellyington.github.io/images/journal/three-js-cube/de/01-cover.webp
image_alt: "Illustration: ein Glaswürfel mit einem leuchtend orangen Kern in zwei Drahtgitterwürfeln, umkreist von Umlaufbahnen wie ein Satellit, unter der Überschrift Jede Website beginnt mit einem Würfel, mit Missionstelemetrie bei 9 fps und einem gelben Klebezettel des Kunden, der das Logo etwas größer möchte."
image_caption: "Missionsstatus: ein Würfel, neun Bilder pro Sekunde, ein offenes Ticket."
---

Jedes Three.js-Projekt beginnt in derselben Stimmung, und es ist die Stimmung von jemandem, der Three.js noch nicht geöffnet hat.

Es gibt einen Kunden. Es gibt ein Briefing. Das Briefing ist vernünftig. Eine moderne Website, aufgeräumt, mit einem schönen 3D-Element auf dem ersten Bildschirm, vielleicht etwas, das sich beim Scrollen ein wenig bewegt. Nichts Verrücktes. Diese zwei Wörter standen am Anfang von mehr verlorenen Projekten als jeder andere Satz der Sprache, mit der möglichen Ausnahme von „das dauert höchstens einen Tag“.

Sie öffnen den Editor. Sie installieren die Bibliothek. Sie legen eine Szene an, eine Kamera, einen Renderer und ein Licht. Sie fügen einen Würfel hinzu, weil alle einen Würfel hinzufügen, und der Würfel erscheint auf Ihrem Bildschirm und dreht sich langsam im Dunkeln, ohne jemanden zu stören.

Es ist ein schöner Moment. Genießen Sie ihn. Der nächste lässt auf sich warten.

Dies ist ein Text aus dem Web Cafe, das heißt, er besteht überwiegend aus Witzen. Aber ich habe in diesem Herbst ziemlich viel 3D im Browser gebaut, für eine Challenge, in der ich jeden Tag die Website eines echten Unternehmens gestalte, und unter jedem Witz hier liegt eine wahre Geschichte. Am Ende gibt es einen ernsten Teil mit einer Checkliste, für alle, die gleich Ja zu 3D sagen wollen und das gern überleben würden.

## der würfel ist unschuldig

Der Würfel verlangt nichts. Er hat sechs Flächen, acht Ecken und keine Meinung. Wären alle Websites Würfel, wären Entwickler ein ruhiges, ausgeschlafenes Volk, und die Kaffeeindustrie hätte ernste Probleme.

Dann fragt jemand nach Schatten.

Schatten sind fair. Dinge in der echten Welt haben Schatten, und ein Würfel ohne sieht aus, als hätte man ihn aus einer Zeitschrift geschnitten und auf den Monitor geklebt. Also fügen Sie ein gerichtetes Licht hinzu, schalten Schattenkarten ein, sagen dem Würfel, er soll werfen, und dem Boden, er soll empfangen, und stellen fest, dass Ihr Schatten gezackte Ränder hat, wie von einem nervösen Kind gezeichnet. Sie lernen die Begriffe „Shadow Bias“ und „Shadow Acne“, und nur einer klingt nach Hautarzt, und es ist nicht der, den Sie erwarten.

Dann fragt jemand nach Spiegelungen.

Also lernen Sie Umgebungstexturen kennen, Fotos eines ganzen Raums, die um die Szene gelegt werden, damit glänzende Dinge etwas zum Spiegeln haben. Sie laden ein paar herunter. Mit einer sieht der Würfel aus wie eine Hotellobby. Mit einer anderen wie ein OP-Saal. Sie nehmen die Lobby, denn niemand will eine Startseite, die nach Desinfektionsmittel riecht.

Dann schickt der Kunde eine Referenz. Es ist ein Glaswürfel. Aber nicht zu durchsichtig. Realistische Lichtbrechung, dezente Spiegelungen, ein leicht futuristischer Look, und könnte er nicht ein bisschen von innen leuchten, als wüsste er etwas?

Und so lesen Sie um zwanzig vor drei in der Nacht über physikalisch basiertes Rendering, den Brechungsindex von Fensterglas und etwas namens Transmissionsdicke, das nach einem Getriebeschaden klingt. Ihr Würfel hat inzwischen mehr Einstellungen als Ihr Auto. Er hat Rauheit, Klarlack, Irisieren und eine Dämpfungsfarbe. Und er sieht, ehrlich gesagt, immer noch aus wie ein Bonbon, das eine Woche in der Hosentasche war.

Aber Sie machen weiter, weil Sie dem Kunden schon gesagt haben, dass es geht, und weil es gegen drei Uhr gut auszusehen beginnt. Das ist die Falle. Es sieht immer kurz bevor es schiefgeht gut aus.

![Infografik: das Logbuch einer 3D-Startseite. Tag 1, ein Würfel. Tag 2, Schatten. Tag 4, Spiegelungen. Tag 6, Glas, aber nicht zu gläsern. Tag 9, eine Kamera, die überall hinkommt, auch unter den Boden. Tag 14, das 480-MB-Modell des Kunden. Tag 21, das Logo, 10 Prozent größer.](/images/journal/three-js-cube/de/02-mission-log.webp)
*Das Logbuch. Jeder Eintrag war zu seiner Zeit eine völlig vernünftige Bitte.*

## houston, wir haben eine kamera

Die nächste Bitte betrifft immer die Kamera. „Können die Leute drumherum gehen?“

Natürlich können sie. Three.js bringt fertige Steuerelemente mit: ziehen, um ein Objekt zu umkreisen, scrollen, um heranzuzoomen, Rechtsklick, um zu verschieben. Sie schalten sie ein, und nach etwa fünf Sekunden hat der Kunde die Szene auf den Kopf gestellt, mit dem Zoom den Würfel durchquert, ist unter den Boden geschwenkt und hat die Kamera in einem grauen Nichts zurückgelassen, in das nie ein Licht gefallen ist. Er schickt einen Screenshot vom Nichts. Es sei, schreibt er, „ein bisschen kaputt“.

Es ist nicht kaputt. Es tut genau das, was Sie ihm gesagt haben. Das ist die schlimmste Art von Fehler, die, bei der der Computer recht hat.

Also setzen Sie Grenzen. Die Kamera darf nicht unter den Boden. Sie darf nicht näher als eine bestimmte Entfernung heran und nicht weiter als eine andere weg. Sie darf sich nicht über einen bestimmten Winkel hinaus drehen. Sie fügen Dämpfung hinzu, damit sie gleitet statt ruckt. Sie geben ihr ein Ziel, damit sie immer dorthin schaut, wohin sie schauen soll. Nach einem Tag haben Sie eine Kamera, die sich perfekt benimmt, solange niemand sie anfasst.

Als 1970 auf Apollo 13 der Sauerstofftank versagte, funkte die Besatzung „Houston, we've had a problem“, wir hatten ein Problem, und die Welt machte daraus still und leise „Houston, wir haben ein Problem“, einen Satz, den seitdem jeder Entwickler falsch zitiert. Die Astronauten hatten ein beschädigtes Raumschiff, über dreihunderttausend Kilometer von zu Hause entfernt. Sie haben eine Kamera, die ein Marketingleiter in den Boden gefahren hat. Bewahren Sie Perspektive. Die anderen sind heimgekommen.

Auf dem Handy hat die Kamera noch einen Feind: den Daumen. Ein Daumen, der über eine 3D-Szene zieht, kann „dreh das Auto“ bedeuten oder „ich würde jetzt gern weiterscrollen, bitte“, und der Browser muss raten. Rät er falsch, sitzt der Besucher auf Ihrem ersten Bildschirm fest und dreht für immer ein Auto, wie ein Geist im Autohaus. An Tag 18, der Website für Marbella VIP Ride, habe ich diesen Kampf aufgegeben. [Am Computer lässt sich der Maybach ziehen und von allen Seiten betrachten, auf dem Handy treibt er nur ein wenig von selbst](https://wellyington.github.io/journal/de/articles/ohne-eile-ankommen/), und der Daumen darf wieder tun, was Daumen tun.

Langsam verstehen Sie, dass das Schwierige an 3D im Web nicht ist, das Objekt zu bauen. Sondern den Besucher davon zu überzeugen, dass er es ansehen soll, und ihn dann wieder gehen zu lassen.

## sechzehn millisekunden zu leben

Irgendwann funktioniert alles. Das Glas ist gläsern. Die Kamera ist gezähmt. Auf Ihrem Schreibtisch, an einem Rechner mit einer Grafikkarte, die mehr gekostet hat als Ihr erstes Auto, läuft es wie Seide.

Dann öffnen Sie es auf dem Handy.

Hier ist die einzige Zahl in diesem Text, die Sie sich merken sollten. Damit eine Animation flüssig wirkt, braucht der Bildschirm etwa sechzigmal pro Sekunde ein neues Bild. Das lässt dem Browser rund 16,7 Millisekunden für jedes Bild: jeden Schatten, jede Spiegelung, jeden Glanz auf dem Glas, dazu den Rest der Seite, dazu, was immer das Chat-Widget gerade tut. Verpassen Sie das Fenster, ruckelt die Animation. Verpassen Sie es deutlich, bewegt sich Ihr schöner Würfel wie eine Diashow auf einer Beerdigung.

Auf Ihrem Mittelklasse-Handy ist es eine Beerdigung. Das Telefon wird warm in der Hand. Der Akku sinkt, während Sie zusehen. Irgendwo in der Ferne springt ein Lüfter an, von dem Sie nicht wussten, dass das Handy einen hat, und klingt wie ein kleines Flugzeug, das um Landeerlaubnis bittet.

Also beginnen Sie zu optimieren, was wie eine Diät ist: Jeder Experte gibt Ihnen eine andere Liste, und alle beginnen mit „streichen Sie alles, was Ihnen Freude macht“. Weniger Polygone. Kleinere Texturen. Weniger Lichter. Weichere Schatten oder gar keine. Instancing, damit tausend Kopien desselben Dings fast so viel kosten wie eine. Weniger Draw Calls. Geringere Auflösung auf kleinen Bildschirmen. Sie verbringen einen ganzen Nachmittag damit, Millisekunden abzuschaben, so wie ein Mönch sich den Kopf rasiert: sorgfältig, mit großer Hingabe und mit sehr wenig, das man am Ende vorzeigen kann.

Das Ergebnis sind zwei Bilder pro Sekunde mehr. Sie starren lange darauf. Sie denken über andere Berufe nach. Imkerei fällt aus, denn die Bienen würden das Logo auch größer wollen.

![Infografik: das Budget von 16,7 Millisekunden pro Bild bei 60 Bildern pro Sekunde, aufgeteilt auf Schatten, Glasbrechung, Nachbearbeitungs-Glühen, das 480-MB-Modell des Kunden, ein Chat-Widget und einen winzigen Rest für Ihren eigentlichen Inhalt. Nicht maßstabsgetreu. Emotional exakt.](/images/journal/three-js-cube/de/03-frame-budget.webp)
*Das Frame-Budget. Nicht maßstabsgetreu, aber emotional exakt.*

Der Trick ist, wie sich herausstellt, nicht die eine perfekte Version. Sondern dass die Szene weiß, was sie sich leisten kann, und still weniger ausgibt. An Tag 18 beobachtet die Seite ihre eigene Bildrate, und wenn das Gerät kämpft, [verzichtet sie zuerst auf die Spiegelung im Boden, dann auf etwas Schärfe, lange bevor sie je ruckeln würde](https://wellyington.github.io/journal/de/articles/ohne-eile-ankommen/). An Tag 15, der Website für DISC.ORDER, [wird das 3D-DJ-Pult auf dem Handy in geringerer Auflösung gezeichnet und hört ganz auf, wenn es aus dem Bild scrollt](https://wellyington.github.io/journal/de/articles/ordnung-im-mix/), denn ein Pult, das niemand ansieht, muss nicht vor leerem Saal weiterspielen. An Tag 14, für Coolclima, [bekommen Handys weniger Linien und weniger Luftströme](https://wellyington.github.io/journal/de/articles/die-luft-gestalten/). Noch nie hat sich jemand beschwert, dass eine Drahtgitter-Klimaanlage ein paar Drähte weniger hatte.

Nichts davon ist glamourös. Es ist die 3D-Version davon, in Räumen, die man nicht nutzt, das Licht auszumachen. Aber es ist der Unterschied zwischen einer Website, die auf dem Laptop beeindruckt, und einer, die in der Hand der Person funktioniert, die tatsächlich etwas buchen will.

## das modell kommt per kurier

Dann, drei Tage vor dem Start, schickt der Kunde das Modell.

„Hat unser Designer gemacht. Das können Sie einfach nehmen.“

Die Datei hat 480 Megabyte. Sie wussten nicht, dass ein Auto auf einem Computer so viel wiegen kann. Sie öffnen sie in Blender, was genau so lange dauert, dass Sie einen Kaffee kochen, ihn trinken und beginnen, über Ihr Leben nachzudenken. Das Modell hat Millionen Polygone, darunter, soweit erkennbar, jede einzelne Schraube im Motor. Es gibt vierzig Materialien. Drei heißen „Material.001“. Die Texturen sind so groß, dass man sie ausdrucken und damit einen Wohnblock tapezieren könnte, mit Resten für den Aufzug.

Sie exportieren nach glTF, dem Format, das seine Macher das JPEG für 3D nennen, schlank und schnell geladen im Web. Sie laden es in die Szene.

Es steht auf dem Kopf.

Sie drehen es. Jetzt steht es richtig, und ist unsichtbar.

Sie öffnen die Konsole. Dort stehen eine Warnung zu einem Material, das der Browser nicht unterstützt, ein Fehler zu einer Textur, die er nicht findet, und dann eine kurze, eisige Meldung: Der WebGL-Kontext ging verloren. Das gibt es wirklich. Der Browser hat sich Ihre Szene angesehen, beschlossen, dass er etwas Zeit für sich braucht, und die Grafik mitgenommen.

Ein solches Modell auf eine Website zu bringen ist vor allem Subtraktion. Sie löschen die Schrauben, die niemand sieht. Sie fassen vierzig Materialien zu vier zusammen. Sie schrumpfen Texturen von Plakatgröße auf etwas, das ein Handy im Speicher halten kann. Sie komprimieren die Geometrie. Mit Glück und Geduld werden aus 480 Megabyte ein paar wenige, und ein Handy an einem Strand der Costa del Sol lädt sie, bevor sich der Besucher langweilt und schwimmen geht.

Und während es lädt, sagen Sie dem Besucher, was passiert. An Tag 18 öffnet die Seite mit einem schwarzen Bildschirm und einer ruhigen Zeile: [Ihr Wagen wird vorbereitet, dazu ein Zähler, der bis hundert läuft, während das Modell lädt](https://wellyington.github.io/journal/de/articles/ohne-eile-ankommen/). Es ist die Web-Version eines Chauffeurs, der sagt „zwei Minuten, der Herr“, und es kauft dieselbe Geduld.

## der endgegner ist ein png

Drei Wochen später ist es fertig.

Das Licht stimmt. Das Glas bricht das Licht, wie Glas es soll. Die Kamera gleitet zwischen den Bereichen, als hätte sie ein Schweizer Internat besucht. Es läuft flüssig auf Ihrem Handy, auf dem Ihres Partners und auf einem fünf Jahre alten Tablet, das Sie sich beim Nachbarn geliehen und nie zurückgegeben haben. Sie schicken den Vorschaulink und lehnen sich zurück.

Zwanzig Minuten später kommt die Antwort. „Wow!! Das sieht fantastisch aus!!“ Jedes Mal zwei Ausrufezeichen. Sie spüren eine seltene Wärme. Anerkennung. Kunst. Vielleicht eine Zukunft.

Dann die zweite Nachricht: „Können wir das Logo etwas größer machen?“

Das Logo ist ein PNG. Es sitzt oben links auf der Seite, in einem ganz normalen HTML-Bild-Tag, weit weg von der Szene. Kein einziger Shader hat es je berührt. Nach hundertzwanzig Stunden in einem virtuellen Universum hat Sie ein flaches Bild mit transparentem Hintergrund besiegt.

Sie antworten: „Selbstverständlich.“

Sie antworten „selbstverständlich“, weil wir das so machen. Dann machen Sie das Logo zehn Prozent größer, der Kunde sagt, jetzt sei es perfekt, und um fair zu sein: Es sieht wirklich ein bisschen besser aus.

![Infografik: die fünf Phasen eines 3D-Projekts. Leugnen: ist doch nur ein Würfel. Wut: warum steht er auf dem Kopf? Verhandeln: und wenn wir das Licht backen? Depression: neun Bilder pro Sekunde. Akzeptanz: selbstverständlich, ich mache das Logo größer.](/images/journal/three-js-cube/de/04-five-stages.webp)
*Die fünf Phasen eines 3D-Projekts. Die meisten von uns durchlaufen alle vor dem Mittagessen.*

## der teil, in dem ich es verteidige

Hinter den Witzen mag ich Three.js sehr, und ich würde morgen wieder damit bauen. Werde ich wahrscheinlich auch.

Es ist eine kostenlose Open-Source-Bibliothek für JavaScript, die Ricardo Cabello, besser bekannt als Mr.doob, 2010 zum ersten Mal veröffentlicht hat. Sie sitzt auf WebGL, dem Teil des Browsers, der mit der Grafikkarte sprechen kann, und macht aus dem, was seitenweise Grafikcode auf niedriger Ebene wäre, etwas, über das ein Webdesigner nachdenken kann: eine Szene, eine Kamera, ein paar Lichter, ein paar Objekte. Jeder mit einem modernen Browser sieht das Ergebnis. Niemand muss etwas installieren.

Und mit etwas Urteilsvermögen eingesetzt, lässt sie eine Website Dinge erklären, die ein Foto nicht erklären kann.

An Tag 16, für Leonidas Ritual, eine Boutique für belgische Schokolade in Marbella, [zerlegt sich eine einzelne Praline beim Scrollen Schicht für Schicht, wie eine Explosionszeichnung im Katalog eines Uhrmachers](https://wellyington.github.io/journal/de/articles/nach-gewicht-von-hand/), damit man sieht, was drin ist, bevor man eine Schachtel wählt. An Tag 14 sind die Klimageräte von Coolclima als feine blaue Drahtgitter gezeichnet, die Luft, die sie bewegen, als Lichtströme, weil ein technisches Handwerk mehr verdient als ein Stockfoto eines weißen Kastens an einer weißen Wand. An Tag 13, für Damorph, [verändert eine rote Linienform ihre Gestalt, während man durch die Disziplinen der Agentur scrollt](https://wellyington.github.io/journal/de/articles/eine-marke-in-bewegung/), sodass die Idee einer Marke in Bewegung etwas ist, das man sieht, nicht liest. An Tag 15 ist der erste Bildschirm ein Club: ein DJ hinter den Decks vor der Menge, bei 124 Schlägen pro Minute.

In jedem Fall hat das 3D eine Aufgabe. Es zeigt, was drin ist, wie etwas funktioniert oder wie sich ein Ort anfühlt. Das ist der ganze Test, und er ist einfach: Wenn Sie das 3D entfernen, versteht der Besucher dann weniger? Wenn nein, haben Sie einen sehr teuren Bildschirmschoner gebaut.

In 3D zu bauen verändert auch, wie man über eine Seite denkt. Man hört auf, Kästen anzuordnen, und beginnt, Raum anzuordnen. Man denkt darüber nach, wohin der Blick des Besuchers geht, woher das Licht kommt, was vor was steht. Es ist näher am Bühnenbild als am Layout, und dort liegt fast der ganze Spaß, und auch fast die ganze Gefahr.

## wann der würfel in der schachtel bleiben sollte

Jetzt der unmoderne Teil. Die meisten Websites brauchen kein 3D, und manchen schadet es.

Von den letzten acht Websites, die ich für die Challenge gebaut habe, hatten drei überhaupt kein 3D, und es hat ihnen nicht gefehlt. An Tag 17, Marcco Imóveis, [ist die Stadt, die vom Tag in die Nacht wechselt, eine flache Zeichnung in Ebenen](https://wellyington.github.io/journal/de/articles/die-richtige-adresse/), und sie lädt schnell auf einem Handy in Brasilien. An Tag 20 [ist der erste Bildschirm von Marbella Superhost ein Foto eines ihrer Häuser mit einer Buchungssuche am unteren Rand](https://wellyington.github.io/journal/de/articles/wie-zu-hause/), weil ein Gast genau dafür kommt. Niemand, der einen Urlaub plant, will eine Villa umkreisen. Er will wissen, ob sie im August frei ist.

Drei Dinge, über die Sie nachdenken sollten, bevor Sie Ja sagen. Erstens Geschwindigkeit. Google misst, wie lange eine Seite braucht, um ihren Hauptinhalt zu zeigen, und eine Bibliothek von fast siebenhundert Kilobyte, dazu ein Modell, dazu dessen Texturen, kann das über die zweieinhalb Sekunden schieben, die Google als gut ansieht. Darüber, und über neun weitere Arten, wie eine Website still Kunden verliert, habe ich in [zehn gründe, warum ihre website keine kunden bringt](https://wellyington.github.io/journal/de/articles/warum-ihre-website-keine-kunden-bringt/) geschrieben. Zweitens Pflege. Eine 3D-Szene ist eine Sache mehr, die Browser, Handys und Bibliotheken unter Ihnen verändern, und eine Sache mehr, um die sich jemand kümmern muss, darum ging es in [die website, die sich selbst pflegt](https://wellyington.github.io/journal/de/articles/die-website-die-sich-selbst-pflegt/). Drittens alle, die es nicht sehen können: alte Handys, blockierte Grafik, Menschen, die ihr Gerät gebeten haben, Bewegung zu reduzieren. Auch das sind Ihre Besucher, und sie verdienen eine Seite, die funktioniert.

Deshalb geht bei mir kein 3D online, ohne denselben Check vor dem Start.

![Infografik: Checkliste vor dem Start einer 3D-Website. Hat das 3D eine Aufgabe? Gibt es einen Ersatz, wenn das Gerät kein 3D kann? Zeichnet es auf dem Handy weniger? Hält es an, wenn es aus dem Bild scrollt? Respektiert es Bewegung reduzieren? Hat das Modell eine Diät gemacht? Kommen Bibliothek und Schriften von der eigenen Website? Funktioniert die Seite auch ohne?](/images/journal/three-js-cube/de/05-preflight.webp)
*Die Checkliste vor dem Start. Acht Fragen, und jede wurde auf die harte Tour gelernt.*

Hat es eine Aufgabe? Wenn die Antwort „sieht cool aus“ lautet, strengen Sie sich mehr an. Gibt es einen Ersatz? An den Tagen 13 und 14 wird die Szene, wenn ein Gerät gar kein 3D zeichnen kann, [durch einen tiefen Farbverlauf ersetzt, und die Seite funktioniert genauso](https://wellyington.github.io/journal/de/articles/die-luft-gestalten/). Zeichnet es auf dem Handy weniger? Hört es auf zu zeichnen, wenn niemand hinsieht? Respektiert es „Bewegung reduzieren“? An Tag 18 hört für alle, die darum gebeten haben, die Straße auf zu strömen, die Räder hören auf, sich zu drehen, und die Kamera springt direkt zu jeder Einstellung. Hat das Modell eine Diät gemacht? Kommen Bibliothek und Schriften von Ihrer eigenen Website, damit das Öffnen der Seite keinem Dritten verrät, wer zu Besuch ist? Und die wichtigste Frage: Wenn Sie die ganze Szene abschalten, verkauft, erklärt und überzeugt die Seite dann immer noch? Wenn nicht, ist nicht das 3D das Problem. Das Problem ist die Seite, und der Würfel hat es versteckt.

## ich mache nur noch eine animation

Three.js ist nichts für schwache Nerven. Es ist für Menschen, die eine völlig gute Website ansehen und denken: „Und wenn das eine ganze Welt wäre?“ Für Menschen, die mit Freude Physik, Licht und Grafikkarten-Arithmetik in ein Projekt holen, das man mit einer ordentlichen CSS-Überblendung hätte abschließen können, und sich dann ausführlich darüber beschweren, in Texten wie diesem.

Und es lohnt sich. Denn es gibt einen Moment, meist sehr spät, in dem das Licht genau richtig auf das Glas fällt, die Kamera an ihren Platz gleitet, das Handy in der Hand kühl bleibt und sich alles im Browser dreht, als wäre es schon immer dort gewesen. Eine normale Website gibt einem dieses Gefühl selten. Näher kommt Webdesign einer Rakete, die den Startturm hinter sich lässt, nicht.

Dann möchte der Kunde ein etwas größeres Logo, und es geht zurück zur Startrampe.

Dem Würfel ist das egal. Dem Würfel geht es gut. Er wird sich noch langsam im Dunkeln drehen, lange nachdem Ihr Wochenende für rechtlich tot erklärt wurde, lange nachdem dieser Text vergessen ist, lange nachdem der Kunde das Logo wieder geändert hat. Er urteilt nicht. Er hat es nicht eilig. Er dreht sich nur, gleichgültig, wie der Planet, wie die Deadline.

Ich bin Webdesigner in Estepona an der Costa del Sol und baue Websites für Unternehmen in Spanien und darüber hinaus, manche mit Würfeln, die meisten ohne. Wenn Sie sich fragen, ob Ihre Website 3D braucht oder einfach schneller laden und klar sagen sollte, was Sie tun, schreiben Sie mir über [die Hauptseite](https://wellyington.github.io/de/). Ich sage Ihnen ehrlich und in klarer Sprache, welches von beiden es ist. Und wenn Sie die Würfel in ihrem natürlichen Lebensraum sehen möchten: Die ganze Reihe steht im [Archiv der 100 Tage](https://wellyington.github.io/journal/de/archive/).
