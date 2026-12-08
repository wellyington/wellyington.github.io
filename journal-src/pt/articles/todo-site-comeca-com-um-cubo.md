---
date: 2026-12-08 14:00:00 +0100
ref: every-website-starts-with-a-cube
title: "todo site começa com um cubo"
category: "Web Cafe"
tags: [web cafe, sátira, three.js, sites em 3d, performance web]
lede: "Uma história curta e meio amarga de todo projeto com Three.js que já existiu: o cubo inocente, a câmera que foge, os dezesseis milissegundos que você tem de vida, o modelo de 480 MB e o cliente que ama tudo e queria o logo um pouquinho maior."
seo_title: "Sátira sobre Three.js: como um site simples vira missão espacial"
description: "Um olhar com humor ácido sobre fazer sites em 3D com Three.js, do primeiro cubo girando à câmera, à performance no celular, aos glTF gigantes e ao feedback do cliente, com um checklist sério para saber quando o 3D vale a pena e quando não."
keywords:
  - "histórias engraçadas de Three.js para desenvolvedores web"
  - "sátira de desenvolvimento web sobre feedback de cliente"
  - "vale a pena usar Three.js no site de uma empresa"
  - "otimizar a performance do Three.js no celular"
  - "quando não usar 3D em um site"
  - "arquivo glTF pesado demais para a web"
  - "alternativa ao WebGL para celulares antigos"
  - "escopo que só cresce em projetos de web design"
  - "cliente pedindo para aumentar o logo"
  - "blog de humor sobre web design"
about:
  type: "SoftwareApplication"
  name: "Three.js"
  url: "https://threejs.org/"
image: https://wellyington.github.io/images/journal/three-js-cube/pt/01-cover.webp
image_alt: "Ilustração: um cubo de vidro com um núcleo laranja brilhante dentro de dois cubos de arame, cercado por órbitas como um satélite, sob o título Todo site começa com um cubo, com telemetria de missão marcando 9 fps e um post-it amarelo do cliente pedindo o logo um pouco maior."
image_caption: "Status da missão: um cubo, nove quadros por segundo, um chamado aberto."
---

Todo projeto com Three.js começa no mesmo clima, e é o clima de alguém que ainda não abriu o Three.js.

Tem um cliente. Tem um briefing. O briefing é razoável. Um site moderno, limpo, com um elemento em 3D bonito na primeira tela, talvez alguma coisa que se mexa um pouco quando você rola. Nada de mais. Essas três palavras já foram ditas no começo de mais projetos condenados do que qualquer outra frase da língua, com a possível exceção de "isso é coisa de um dia".

Você abre o editor. Instala a biblioteca. Cria uma cena, uma câmera, um renderizador e uma luz. Coloca um cubo, porque todo mundo coloca um cubo, e o cubo aparece na sua tela e gira devagar no escuro, cuidando da própria vida.

É um momento lindo. Aproveite. Você não vai ter outro tão cedo.

Este é um texto do Web Cafe, o que quer dizer que é quase tudo piada. Mas neste outono eu construí bastante 3D no navegador, para um desafio em que faço todo dia o site de uma empresa real, e embaixo de cada piada deste artigo tem uma história verdadeira. No fim tem uma parte séria, com um checklist, para quem está prestes a dizer sim ao 3D e gostaria de sobreviver.

## o cubo é inocente

O cubo não pede nada. Tem seis faces, oito vértices e nenhuma opinião. Se todo site fosse um cubo, desenvolvedores seriam pessoas calmas e descansadas, e a indústria do café estaria em sérios apuros.

Aí alguém pede sombras.

Sombra é justo. As coisas do mundo real têm sombra, e um cubo sem sombra parece recortado de revista e colado no monitor. Então você coloca uma luz direcional, liga os mapas de sombra, manda o cubo projetar e o chão receber, e descobre que a sua sombra tem a borda serrilhada, como se tivesse sido desenhada por uma criança nervosa. Você aprende as expressões "shadow bias" e "shadow acne", e só uma soa como problema de pele, e não é a que você imagina.

Depois alguém pede reflexos.

Então você aprende o que são mapas de ambiente, fotos de um cômodo inteiro enroladas em volta da cena para as coisas brilhantes terem o que refletir. Você baixa alguns. Um deixa o cubo com cara de saguão de hotel. Outro, de centro cirúrgico. Você escolhe o saguão, porque ninguém quer uma página inicial com cheiro de desinfetante.

Aí o cliente manda uma referência. É um cubo de vidro. Mas não transparente demais. Refração realista, reflexos sutis, um ar meio futurista, e será que ele podia brilhar um pouco por dentro, como se soubesse de alguma coisa?

E é assim que, às vinte para as três da manhã, você se pega lendo sobre renderização baseada em física, o índice de refração do vidro de janela e uma coisa chamada espessura de transmissão, que parece defeito de câmbio. O seu cubo já tem mais ajustes que o seu carro. Tem rugosidade, verniz, iridescência e cor de atenuação. E continua parecendo, se você for sincero, uma bala que passou uma semana no bolso.

Mas você continua, porque já disse ao cliente que dá, e porque lá pelas três começa a ficar bom. Essa é a armadilha. Sempre começa a ficar bom logo antes de começar a dar errado.

![Infográfico: o diário de missão de uma página inicial em 3D. Dia 1, um cubo. Dia 2, sombras. Dia 4, reflexos. Dia 6, vidro, mas nem tanto. Dia 9, uma câmera que vai a qualquer lugar, inclusive para baixo do chão. Dia 14, o modelo de 480 MB do cliente. Dia 21, o logo, 10% maior.](/images/journal/three-js-cube/pt/02-mission-log.webp)
*O diário de missão. Cada entrada foi, na hora, um pedido perfeitamente razoável.*

## houston, temos uma câmera

O pedido seguinte é sempre sobre a câmera. "Dá para as pessoas andarem em volta?"

Claro que dá. O Three.js vem com controles prontos que deixam qualquer um arrastar para orbitar um objeto, rolar para aproximar e clicar com o botão direito para deslocar. Você liga, e em uns cinco segundos o cliente virou a cena de cabeça para baixo, atravessou o cubo no zoom, entrou embaixo do chão e deixou a câmera flutuando num vazio cinza onde a luz nunca esteve. Ele manda um print do vazio. Diz que está "meio quebrado".

Não está quebrado. Está fazendo exatamente o que você mandou. É o pior tipo de bug, aquele em que o computador tem razão.

Então você coloca limites. A câmera não pode descer abaixo do chão. Não pode chegar mais perto que certa distância, nem ir mais longe que outra. Não pode girar além de certo ângulo. Você coloca amortecimento, para ela deslizar em vez de dar tranco. Dá um alvo, para ela olhar sempre para o que deve. Depois de um dia nisso, você tem uma câmera que se comporta perfeitamente, desde que ninguém encoste nela.

Quando o tanque de oxigênio da Apollo 13 falhou em 1970, a tripulação disse pelo rádio "Houston, tivemos um problema", e o mundo transformou isso, sem alarde, em "Houston, temos um problema", frase que desde então todo desenvolvedor cita errado. Os astronautas tinham uma nave avariada a mais de trezentos mil quilômetros de casa. Você tem uma câmera que um gerente de marketing enfiou no chão. Tenha perspectiva. Eles voltaram para casa.

No celular, a câmera tem mais um inimigo: o polegar. Um polegar arrastando sobre uma cena em 3D pode querer dizer "gira o carro" ou "eu queria continuar descendo a página, por favor", e o navegador precisa adivinhar. Se adivinhar errado, o visitante fica preso na sua primeira tela, girando um carro para sempre, como um fantasma numa concessionária. No dia 18, o site da Marbella VIP Ride, eu desisti dessa briga. [No computador você arrasta o Maybach para vê-lo por todos os lados; no celular ele só se mexe um pouco sozinho](https://wellyington.github.io/journal/pt/articles/chegar-sem-pressa/), e o seu polegar volta a fazer o que polegares fazem.

Aos poucos você entende que a parte difícil do 3D na web não é construir o objeto. É convencer o visitante de que ele deve olhar para ele, e depois deixar ele ir embora.

## dezesseis milissegundos de vida

No fim, tudo funciona. O vidro parece vidro. A câmera está domada. Na sua mesa, num computador com uma placa de vídeo que custou mais que o seu primeiro carro, roda que é uma seda.

Aí você abre no celular.

Este é o único número deste artigo que vale guardar. Para uma animação parecer fluida, a tela precisa de uma imagem nova umas sessenta vezes por segundo. Isso dá ao navegador uns 16,7 milissegundos para desenhar cada quadro: cada sombra, cada reflexo, cada brilho no vidro, mais o resto da página, mais o que o widget de chat estiver fazendo. Se não der tempo, a animação engasga. Se faltar muito, o seu lindo cubo se move como uma apresentação de slides num velório.

No seu celular intermediário, é um velório. O aparelho esquenta na mão. A bateria cai enquanto você olha. Ao longe, uma ventoinha que você nem sabia que o celular tinha começa a girar e soa como um teco-teco pedindo autorização para pousar.

Então você começa a otimizar, o que é como fazer dieta, porque cada especialista dá uma lista diferente e todas começam com "corte tudo de que você gosta". Menos polígonos. Texturas menores. Menos luzes. Sombras mais suaves, ou nenhuma. Instâncias, para mil cópias da mesma coisa custarem quase o mesmo que uma. Menos chamadas de desenho. Menos resolução em telas pequenas. Você passa uma tarde inteira raspando milissegundos como um monge raspa a cabeça: com cuidado, com grande devoção e com muito pouco para mostrar no fim.

O resultado são dois quadros por segundo a mais. Você fica olhando para eles um bom tempo. Pensa em outras profissões. Apicultura está fora, porque as abelhas também iam querer o logo maior.

![Infográfico: o orçamento de 16,7 milissegundos por quadro a 60 quadros por segundo, dividido entre sombras, refração do vidro, brilho de pós-processamento, o modelo de 480 MB do cliente, um widget de chat e uma fatia minúscula para o seu conteúdo de verdade. Fora de escala. Emocionalmente preciso.](/images/journal/three-js-cube/pt/03-frame-budget.webp)
*O orçamento de um quadro. Fora de escala, mas emocionalmente preciso.*

O truque, no fim, não é fazer uma versão perfeita. É a cena saber quanto pode gastar e gastar menos sem avisar. No dia 18, a página vigia a própria fluidez e, se o aparelho está sofrendo, [abre mão primeiro do reflexo no chão e depois de um pouco de nitidez, muito antes de engasgar](https://wellyington.github.io/journal/pt/articles/chegar-sem-pressa/). No dia 15, o site do DISC.ORDER, [a cabine de DJ em 3D é desenhada com menos resolução no celular e para de ser desenhada quando sai da tela](https://wellyington.github.io/journal/pt/articles/ordem-na-mixagem/), porque uma cabine que ninguém está olhando não precisa continuar tocando para uma pista vazia. No dia 14, para a Coolclima, [os celulares recebem menos linhas e menos correntes de ar](https://wellyington.github.io/journal/pt/articles/projetar-o-ar/). Ninguém nunca escreveu reclamando que um ar-condicionado de arame tinha um arame a menos.

Nada disso tem glamour. É o equivalente em 3D de apagar a luz dos cômodos que você não está usando. Mas é a diferença entre um site que impressiona num notebook e um site que funciona na mão de quem vai mesmo reservar alguma coisa.

## o modelo chega por motoboy

Aí, três dias antes do lançamento, o cliente manda o modelo.

"Foi o nosso designer que fez. Pode usar direto."

O arquivo tem 480 megas. Você não sabia que um carro podia pesar tanto num computador. Abre no Blender, que demora o suficiente para você passar um café, tomar e começar a refletir sobre a vida. O modelo tem milhões de polígonos, incluindo, ao que parece, cada parafuso do motor. São quarenta materiais. Três se chamam "Material.001". As texturas são tão grandes que daria para imprimir e forrar um prédio inteiro, sobrando para o elevador.

Você exporta para glTF, o formato que os criadores chamam de JPEG do 3D, feito para ser leve e carregar rápido na web. Carrega na cena.

Está de cabeça para baixo.

Você gira. Agora está do lado certo, e invisível.

Você abre o console. Tem um aviso sobre um material que o navegador não suporta, um erro sobre uma textura que ele não encontra e depois uma mensagem curta e arrepiante: o contexto WebGL foi perdido. Isso existe de verdade. O navegador, depois de ver a sua cena, decidiu que precisa de um tempo sozinho, e levou os gráficos junto.

Colocar um modelo desses num site é, basicamente, subtrair. Você apaga os parafusos que ninguém vai ver. Junta quarenta materiais em quatro. Reduz as texturas de tamanho outdoor para algo que um celular consiga guardar na memória. Comprime a geometria. Com sorte e paciência, os 480 megas viram poucos, e um celular numa praia da Costa del Sol baixa tudo antes de o visitante se entediar e ir nadar.

E enquanto baixa, você conta ao visitante o que está acontecendo. No dia 18, a página abre numa tela preta com uma única linha tranquila, [preparando o seu carro, e um contador que vai até cem enquanto o modelo carrega](https://wellyington.github.io/journal/pt/articles/chegar-sem-pressa/). É a versão web de um motorista dizendo "dois minutinhos, senhor", e compra a mesma paciência.

## o chefão final é um png

Três semanas depois, está pronto.

A luz está certa. O vidro dobra a luz como vidro deve. A câmera desliza entre as seções como se tivesse feito curso de etiqueta. Roda liso no seu celular, no de quem divide a casa com você e num tablet de cinco anos atrás que você pegou emprestado do vizinho e ainda não devolveu. Você manda o link da prévia e se recosta.

Vinte minutos depois chega a resposta. "Uau!! Ficou incrível!!" Duas exclamações cada vez. Você sente um calor raro. Reconhecimento. Arte. Talvez um futuro.

Aí vem a segunda mensagem: "Dá para deixar o logo um pouquinho maior?"

O logo é um PNG. Fica no canto superior esquerdo da página, numa tag de imagem comum do HTML, bem longe da cena. Nenhum shader jamais encostou nele. Depois de cento e vinte horas dentro de um universo virtual, você foi derrotado por uma imagem chapada com fundo transparente.

Você responde: "Claro".

Você responde "claro" porque é isso que a gente faz. Depois aumenta o logo em dez por cento, o cliente diz que agora ficou perfeito e, para ser justo com o cliente, ficou um pouco melhor mesmo.

![Infográfico: os cinco estágios de um projeto 3D. Negação: é só um cubo. Raiva: por que está de cabeça para baixo? Barganha: e se a gente fizer bake da iluminação? Depressão: nove quadros por segundo. Aceitação: claro, vou aumentar o logo.](/images/journal/three-js-cube/pt/04-five-stages.webp)
*Os cinco estágios de um projeto 3D. A maioria de nós passa por todos antes do almoço.*

## a parte em que eu defendo

Por trás das piadas, eu gosto muito do Three.js, e usaria de novo amanhã. Provavelmente vou usar.

É uma biblioteca JavaScript gratuita e de código aberto, publicada pela primeira vez por Ricardo Cabello, mais conhecido como Mr.doob, em 2010. Ela roda sobre o WebGL, a parte do navegador que conversa com a placa de vídeo, e transforma o que seriam páginas de código gráfico de baixo nível em algo que um web designer consegue entender: uma cena, uma câmera, algumas luzes, alguns objetos. Qualquer pessoa com um navegador moderno vê o resultado. Ninguém precisa instalar nada.

E, usado com critério, deixa um site explicar coisas que uma foto não explica.

No dia 16, para a Leonidas Ritual, uma boutique de chocolate belga em Marbella, [um único bombom se desmonta camada por camada enquanto você rola, como um desenho explodido de catálogo de relojoeiro](https://wellyington.github.io/journal/pt/articles/a-peso-a-mao/), para você ver o que tem dentro antes de escolher a caixa. No dia 14, os aparelhos de ar-condicionado da Coolclima são desenhados em linhas azuis finas, com o ar que eles movem desenhado como correntes de luz, porque um ofício técnico merece mais que uma foto de banco de imagens de uma caixa branca numa parede branca. No dia 13, para a Damorph, [uma forma de linhas vermelhas muda de figura enquanto você percorre as disciplinas da agência](https://wellyington.github.io/journal/pt/articles/uma-marca-em-movimento/), então a ideia de uma marca em movimento é algo que você vê, não que você lê. No dia 15, a primeira tela é uma balada: um DJ atrás das pickups na frente da pista, a 124 batidas por minuto.

Em cada caso, o 3D tem um trabalho. Mostra o que tem dentro, ou como algo funciona, ou como é estar num lugar. Esse é o teste inteiro, e é simples: se você tirasse o 3D, o visitante entenderia menos? Se a resposta for não, você construiu um protetor de tela caríssimo.

Construir em 3D também muda o jeito de pensar uma página. Você para de arrumar caixas e começa a arrumar espaço. Pensa em onde está o olhar do visitante, de onde vem a luz, o que está na frente do quê. É mais cenografia do que diagramação, e é ali que está quase toda a graça, e também quase todo o perigo.

## quando o cubo deve ficar na caixa

Agora a parte que não está na moda. A maioria dos sites não precisa de 3D, e alguns ficam piores com ele.

Dos últimos oito sites que fiz para o desafio, três não tinham 3D nenhum, e não fez falta. No dia 17, a Marcco Imóveis, [a cidade que passa do dia para a noite é um desenho plano em camadas](https://wellyington.github.io/journal/pt/articles/o-endereco-certo/), e carrega rápido num celular no Paraná. No dia 20, [a primeira tela da Marbella Superhost é uma foto de uma das casas com uma busca de reservas embaixo](https://wellyington.github.io/journal/pt/articles/como-em-casa/), porque é para isso que o hóspede veio. Ninguém planejando férias quer orbitar uma villa. Quer saber se ela está livre em agosto.

Três coisas para pensar antes de dizer sim. Primeiro, velocidade. O Google mede quanto tempo uma página leva para mostrar o conteúdo principal, e uma biblioteca de quase setecentos kilobytes, mais um modelo, mais as texturas, pode empurrar isso para além dos dois segundos e meio que ele considera bons. Escrevi sobre isso, e sobre outras nove formas de um site perder clientes em silêncio, em [dez motivos pelos quais o seu site não traz clientes](https://wellyington.github.io/journal/pt/articles/por-que-seu-site-nao-traz-clientes/). Segundo, manutenção. Uma cena em 3D é mais uma coisa que navegadores, celulares e bibliotecas vão mudar debaixo dos seus pés, e mais uma coisa de que alguém precisa cuidar, assunto de [o site que cuida de si mesmo](https://wellyington.github.io/journal/pt/articles/o-site-que-cuida-de-si-mesmo/). Terceiro, todo mundo que não consegue ver: celulares velhos, gráficos bloqueados, pessoas que pediram ao aparelho para reduzir o movimento. Também são seus visitantes, e merecem uma página que funcione.

Então, antes de qualquer 3D ir ao ar num site meu, ele passa pelo mesmo checklist pré-voo.

![Infográfico: checklist pré-voo para um site em 3D. O 3D tem uma função? Existe alternativa se o aparelho não desenhar 3D? Desenha menos no celular? Para quando sai da tela? Respeita reduzir movimento? O modelo fez dieta? A biblioteca e as fontes saem do seu próprio site? A página funciona sem ele?](/images/journal/three-js-cube/pt/05-preflight.webp)
*O checklist pré-voo. Oito perguntas, e cada uma foi aprendida do jeito difícil.*

Tem uma função? Se a resposta for "fica legal", esforce-se mais. Existe alternativa? Nos dias 13 e 14, se um aparelho não consegue desenhar 3D, [a cena é trocada por um degradê profundo e a página funciona do mesmo jeito](https://wellyington.github.io/journal/pt/articles/projetar-o-ar/). Desenha menos no celular? Para de desenhar quando ninguém está vendo? Respeita reduzir movimento? No dia 18, para quem pediu, a estrada para de correr, as rodas param de girar e a câmera corta direto para cada plano. O modelo fez dieta? A biblioteca e as fontes saem do seu próprio site, para abrir a página não contar a um terceiro quem está visitando? E a mais importante: se você desligasse a cena inteira, a página ainda venderia, explicaria e converteria? Se não, o problema não é o 3D. O problema é a página, e o cubo estava escondendo isso.

## só mais uma animação

Three.js não é para os fracos. É para quem olha um site perfeitamente bom e pensa: "e se fosse um mundo?". É para quem coloca de bom grado física, iluminação e aritmética de placa de vídeo num projeto que se resolveria com um bom fade em CSS, e depois reclama longamente, em artigos como este.

E vale a pena. Porque existe um momento, geralmente bem tarde, em que a luz bate no vidro do jeito certo, a câmera se acomoda no lugar, o celular continua frio na mão e tudo gira no navegador como se sempre tivesse estado ali. Um site comum raramente dá essa sensação. É o mais perto que o web design chega de um foguete deixando a torre para trás.

Aí o cliente pede o logo um pouquinho maior, e é de volta para a plataforma de lançamento.

O cubo não liga. O cubo vai ficar bem. Vai continuar girando devagar no escuro muito depois de o seu fim de semana ser declarado legalmente morto, muito depois de este artigo ser esquecido, muito depois de o cliente trocar o logo de novo. Ele não julga. Não tem pressa. Só gira, indiferente, como o planeta, como o prazo.

Sou web designer em Estepona, na Costa del Sol, e faço sites para negócios na Espanha e em outros países, alguns com cubos, a maioria sem. Se você está se perguntando se o seu site precisa de 3D, ou se só precisa carregar mais rápido e dizer o que você faz, escreva-me pelo [site principal](https://wellyington.github.io/pt/). Eu digo com sinceridade, em linguagem clara, qual dos dois é. E se quiser ver os cubos no habitat natural, a série inteira está no [arquivo dos 100 dias](https://wellyington.github.io/journal/pt/archive/).
