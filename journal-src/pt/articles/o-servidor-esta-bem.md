---
date: 2026-12-14 08:30:00 +0100
ref: the-server-is-fine
title: "o servidor está bem"
category: "Web Cafe"
tags: [web cafe, next.js, self-hosting, relatório de incidente, segurança web]
lede: "Um site que morria de novo e de novo enquanto o servidor parecia perfeitamente saudável: uma vulnerabilidade antiga do Next.js, bots batendo numa porta que o site nunca usou, mais cinco fraquezas escondidas nas paredes, e o que foi preciso para deixá-lo confiável, e não só ligado."
seo_title: "Site em Next.js trava com o servidor bem: um incidente real"
description: "Um relatório de incidente com humor negro: um site Next.js 13.5.1 auto-hospedado no Google Cloud com Coolify, Docker e Traefik travava com CPU e memória saudáveis. A causa foi a CVE-2024-56332, mais cinco fraquezas, uma atualização para Next.js 15 e React 19 e os testes que provaram a correção."
keywords:
  - "site Next.js trava mas o servidor está bem"
  - "CVE-2024-56332 negação de serviço em Server Actions do Next.js"
  - "bots enviando POST com o cabeçalho Next-Action"
  - "Next.js auto-hospedado com Coolify Docker e Traefik"
  - "atualizar do Next.js 13 para o Next.js 15 e React 19"
  - "erros de peer dependencies no React 19 sem legacy-peer-deps"
  - "timeout no cliente do Supabase no Next.js"
  - "desativar o otimizador de imagens do Next.js sem next/image"
  - "por que o middleware do Next.js não basta para autenticação"
  - "histórias de terror do desenvolvimento web"
image: https://wellyington.github.io/images/journal/the-server-is-fine/pt/01-cover.webp
image_alt: "Ilustração: um painel de servidor com todos os sinais em verde, memória do app 312 MB, CPU insignificante, reinícios zero, container rodando, ao lado de uma janela de navegador com um círculo de carregamento que nunca para, sob o título O servidor está bem."
image_caption: "Todas as luzes verdes. Ninguém consegue abrir o site."
---

Existe um tipo de silêncio que só acontece no desenvolvimento web. É o silêncio de um site que não está fora do ar, exatamente. Não joga erro em ninguém. Não mostra uma nuvem triste nem um 502. Simplesmente não responde. Você digita o endereço, a bolinha na aba começa a girar e continua girando, educadamente, para sempre, como um garçom que anota o seu pedido e depois emigra.

Aí você abre o painel do servidor, e está tudo bem.

A memória está bem. A CPU está bem. O container está rodando. Nada reiniciou. Nada foi morto. O monitoramento é um campo de luzes verdes, o equivalente digital de um médico dizendo à família que os sinais vitais do paciente estão ótimos enquanto o paciente está deitado ali sem respirar.

Esta é a história de um desses sites, o site de um cliente que recentemente tive de trazer de volta dos mortos. É também a história de como um site pode ser morto por um recurso que nunca usou, de por que um servidor maior não teria mudado nada, e de por que «o build passou e a home carrega» é a frase mais perigosa da internet.

## a cena do crime

O site rodava numa máquina virtual auto-hospedada no Google Cloud, gerenciada pelo Coolify, com a aplicação no seu próprio container Docker atrás do Traefik. Uma estrutura respeitável. Você controla os seus deploys, os seus recursos, a sua rede. Também controla os seus próprios desastres, que é a parte que ninguém coloca na landing page.

Os sintomas eram simples e cruéis. De tempos em tempos, o site parava de responder. As páginas não carregavam. As requisições entravam e nada saía. Reiniciar a aplicação trazia tudo de volta à vida, que é a coisa mais suspeita que um sistema quebrado pode fazer. Um site que se recupera depois de reiniciar não está curado. Está só esperando a próxima consulta.

O framework era o Next.js 13.5.1.

Guarde esse número. É a arma do crime.

## os sinais vitais estavam ótimos

O primeiro instinto diante de um site travado é culpar a máquina. Deve ter acabado a memória. A CPU deve estar em cem por cento. Alguma coisa deve estar caindo e reiniciando em loop. Então você confere, e os resultados voltam como um exame de sangue perfeito:

- Cerca de 3,8 GB de memória livre no servidor.
- Uns 312 MB de memória usados pela aplicação afetada.
- Uso de CPU insignificante.
- Nenhum reinício do container Docker.
- Nenhum sinal de morte por falta de memória.

O container continuava de pé mesmo quando o site estava inacessível. Esse é o detalhe que importa. Não era um servidor caído. Um servidor caído pelo menos tem a decência de parecer morto. Era algo dentro da aplicação, vivo e bem, segurando a porta fechada.

![Infográfico: o laudo da autópsia. Memória disponível, 3,8 GB, normal. Memória da aplicação, 312 MB, normal. CPU, insignificante, normal. Reinícios do container, zero, normal. Mortes por falta de memória, zero, normal. Site, não responde, óbito. Causa da morte: a determinar.](/images/journal/the-server-is-fine/pt/02-autopsy.webp)
*O laudo da autópsia. Tudo normal, menos a única parte que as pessoas veem.*

É aqui que muita gente faz a coisa cara. Aumenta o servidor. Mais memória, mais núcleos, uma máquina maior, uma fatura maior. E por alguns dias pode até parecer que deu certo, porque a maioria dos problemas demora um pouco para voltar. Mas se o seu tratamento de requisições espera para sempre, um servidor maior só dá a ele um quarto mais confortável para esperar.

## a pista nos logs

Os logs da aplicação tinham uma linha que se destacava do barulho:

`TypeError: Cannot read properties of undefined (reading 'workers')`

Não é uma linha dramática. Não grita. É o tipo de mensagem que você ignora cinquenta vezes num dia normal. Mas ela apontava para longe da máquina e direto para o framework, e nesse tipo de investigação é o momento em que o detetive larga o café.

## a porta que ninguém instalou

O culpado era a CVE-2024-56332, uma vulnerabilidade de negação de serviço em versões antigas do Next.js.

Ela envolve as Server Actions, um recurso do Next.js que permite que um formulário ou um botão chame código no servidor diretamente. As requisições de Server Actions levam um cabeçalho especial chamado `Next-Action`. Bots automáticos, que passam a vida testando todas as maçanetas da internet, mandam requisições POST com esse cabeçalho para ver o que acontece. Nas versões afetadas, o que acontece é que o Next.js sofre um erro interno ao tratar a requisição e deixa a conexão aberta. Não por um tempo. Indefinidamente.

Agora a parte sombria. Esta aplicação não usava Server Actions. Nenhuma. Ninguém tinha criado uma sequer.

Não fez diferença. O framework antigo continuava expondo o caminho que tratava delas. É como ser assaltado por uma porta dos fundos que você nunca mandou instalar, numa casa que venderam sem porta dos fundos, por alguém que só a achou porque testa todas as paredes da rua.

Uma requisição travada não é nada. Mas bots não mandam uma só. Conforme essas requisições se acumulavam, cada uma segurando uma conexão aberta e indo a lugar nenhum, a aplicação ia ficando sem espaço para os visitantes reais. O container continuava vivo. O gráfico de memória continuava calmo. A CPU tinha um dia tranquilo. E o site, visto de fora, estava morto.

![Infográfico: como um recurso não usado derruba um site. Um, um bot envia uma requisição POST com o cabeçalho Next-Action. Dois, o Next.js 13.5.1 sofre um erro interno. Três, a conexão fica aberta para sempre. Quatro, o bot manda outra. Cinco, visitantes reais esperam numa fila que não anda. Server Actions usadas pelo site: nenhuma.](/images/journal/the-server-is-fine/pt/03-hanging-request.webp)
*Como um recurso que você nunca usou ainda pode te derrubar.*

A correção existia. A vulnerabilidade foi corrigida no Next.js 13.5.8 e em versões posteriores. O site estava na 13.5.1, a poucos números da salvação, como sempre acontece nos filmes de terror: uma porta, um lance de escada, uma versão de patch.

Então atualizar o framework não era opcional. Mas quando você abre uma parede para consertar um cano, costuma encontrar outras coisas lá dentro.

## mais cinco corpos nas paredes

A auditoria de segurança encontrou outras cinco fraquezas. Nenhuma causava o travamento sozinha, mas cada uma dava ao servidor um trabalho de que ele não precisava ou deixava uma janela aberta para abuso. Um bom incidente nunca é uma coisa só. É uma coisa e o seu elenco de apoio.

**Um: um otimizador de imagens que ninguém usava.** O Next.js tem um endpoint de otimização de imagens. Neste site ele estava configurado para aceitar imagens de domínios do Supabase com curinga, com cache de trinta dias. A aplicação não usava `next/image` em lugar nenhum. As imagens já eram convertidas em WebP no build e servidas diretamente. Ou seja, o site mantinha um serviço público que redimensionava fotos para qualquer um que pedisse, sem benefício nenhum para si mesmo. É o equivalente, em servidor, a deixar a loja aberta a noite toda com as luzes acesas e ninguém lá dentro. Foi desativado.

**Dois: requisições ao banco sem timeout.** O cliente do Supabase não tinha um timeout explícito. Se uma requisição ao banco travasse, a aplicação esperava. E esperava. Não havia momento em que ela desistisse, o que é admirável num cachorro e catastrófico num servidor web. Entrou um timeout de oito segundos, e uma requisição travada agora falha, de forma limpa, em vez de segurar uma conexão aberta até a morte térmica do universo.

**Três: um cache sem senso de proporção.** O gerenciador de conteúdo limpava o cache do site inteiro depois de atualizações comuns de conteúdo. Corrigir um erro de digitação num artigo fazia o site todo esquecer tudo o que sabia e começar de novo. O cache foi redesenhado em torno da revalidação direcionada: tags de cache por tabela do banco e invalidação mais cuidadosa de caminhos específicos, para que uma mudança só atualize o que realmente afeta. As leituras compartilhadas do banco também foram envolvidas no `cache()` do React, para que a mesma consulta não rode três vezes numa só requisição por três partes da página que nunca conversam entre si.

**Quatro: um journal que atendia qualquer batida.** Endereços desconhecidos do journal eram gerados na hora, então cada URL inventada disparava uma consulta ao banco. Bots adoram URLs inventadas. O roteamento foi alterado para que um slug de artigo desconhecido simplesmente devolva 404, sem perguntar nada ao banco. Existe uma troca honesta aqui: publicar um endereço totalmente novo no journal agora exige um novo deploy. Editar artigos existentes continua funcionando sem rebuild.

**Cinco: uma fechadura com a chave colada nela.** O estúdio privado, a área onde o conteúdo é editado, usava um valor fixo de cookie para o login. Algumas das rotas de API não verificavam se quem chamava estava logado; confiavam que o middleware já tinha feito isso. Só o middleware não bastava, por causa de uma vulnerabilidade conhecida do Next.js que permite contorná-lo. Se o único guarda está no portão, e o portão tem um desvio conhecido, você não tem guarda. Tem decoração.

O login do estúdio foi refeito com sessões assinadas HMAC-SHA256 com expiração. Páginas e rotas de API protegidas agora verificam a sessão no servidor, cada uma, toda vez. Isso não foi um ajuste de desempenho. Foi uma correção de segurança encontrada durante uma investigação de desempenho, que é como a maioria das correções de segurança aparece: procurando outra coisa.

![Infográfico: a fila de reconhecimento dos outros cinco suspeitos, antes e depois. Otimizador de imagens: público, Supabase com curinga, cache de trinta dias; depois, desativado. Requisições ao banco: sem timeout; depois, oito segundos. Invalidação de cache: o site inteiro; depois, tags e caminhos específicos. URLs desconhecidas do journal: uma consulta cada; depois, um 404. Login do estúdio: cookie com valor fixo; depois, sessões assinadas HMAC-SHA256 verificadas no servidor.](/images/journal/the-server-is-fine/pt/04-line-up.webp)
*O elenco de apoio. Nenhum fez isso sozinho. Todos estavam na sala.*

## a atualização, ou como se mudar sem fazer caixas

A atualização do framework não foi um ajuste de patch. Foi uma mudança de casa.

| Componente | Antes | Depois |
|---|---|---|
| Next.js | 13.5.1 | 15.5.29 |
| React | 18.2.0 | 19.3.1 |
| Node.js | sem versão fixada | 22.x |

«Sem versão fixada» merece um minuto de silêncio. Significa que a versão do Node.js que rodava o site era a que o ambiente de build quisesse naquele dia. Quase sempre funciona. Quase sempre.

Passar para o React 19 fez o que toda atualização grande faz: encontrou o único pacote velho que ainda acha que estamos em 2023. O primeiro deploy no Coolify falhou porque uma versão antiga do `cmdk` declarava uma peer dependency do React 18 e se recusava a colaborar.

Existe um atalho famoso. Você adiciona `--legacy-peer-deps` na instalação, o npm para de reclamar, o build fica verde e todo mundo vai almoçar. É o equivalente em software a tirar a pilha do detector de fumaça porque ele não para de apitar. Não foi usado. Os pacotes incompatíveis foram atualizados para versões que suportam o React 19, e o novo conjunto de dependências foi testado com uma instalação normal do npm, verificação estrita de peer dependencies e builds de produção completos.

O deploy que deu certo saiu pelo Coolify usando o Railpack.

E aqui está a única boa notícia da história toda pela qual ninguém precisou brigar: o build que falhou não derrubou o site. O Coolify manteve o container anterior servindo tráfego até o novo compilar com sucesso. Os visitantes nunca viram a falha. Em algum canto da infraestrutura, alguma coisa estava sendo sensata, em silêncio, sem ninguém pedir.

## os testes, ou conferir se o morto está mesmo morto

Uma correção não testada é uma teoria. Então a aplicação atualizada foi cutucada exatamente com o tipo de requisição que antes a machucava, e com algumas normais para garantir que nada comum tinha quebrado.

| Teste | Resultado depois da correção |
|---|---|
| Requisição inválida de Server Action | 404 em cerca de 4 ms |
| Endpoint público do otimizador de imagens | 404 |
| Artigo desconhecido do journal | 404 em cerca de 18 ms |
| Escrita na API do estúdio sem login | 401 |
| Páginas públicas normais | 200 |

Olhe de novo a primeira linha. O mesmo tipo de requisição que antes travava o site para sempre agora recebe um não em uns quatro milissegundos. É o incidente inteiro numa linha: a diferença entre uma porta que engole as pessoas e uma porta que simplesmente está trancada.

![Infográfico: as etiquetas do necrotério. Requisição inválida de Server Action, 404, cerca de 4 ms. Otimizador de imagens público, 404. Artigo desconhecido do journal, 404, cerca de 18 ms. Escrita na API do estúdio sem login, 401. Páginas públicas normais, 200. Reimplantado e confirmado no ar em 14 de dezembro de 2026.](/images/journal/the-server-is-fine/pt/05-toe-tags.webp)
*Os resultados. Quatro recusas educadas e um bem-vindo.*

O site foi reimplantado e confirmado no ar em 14 de dezembro de 2026.

Para ser preciso sobre o que está feito e o que não está: o relatório completo do incidente também lista proteções extras no proxy, healthchecks e limites de recursos como trabalho de acompanhamento. Nem tudo estava confirmado como implantado no momento do relatório. Prefiro dizer isso com clareza a deixar um final bonito parecer um final concluído. O fogo está apagado. Os alarmes de incêndio estão na lista de compras.

## o que as luzes verdes não contam

Ter a sua própria infraestrutura é muito parecido com ser dono de uma casa em vez de alugar. Você escolhe tudo. Também conserta tudo, inclusive coisas que você nem sabia que uma casa podia ter.

Um container marcado como rodando não quer dizer que a aplicação dentro dele está saudável. Quer dizer que existe um processo. Um site morto pode ser um container funcionando perfeitamente, do mesmo jeito que uma loja pode estar aberta com a porta emperrada. CPU baixa não quer dizer que tudo funciona; às vezes quer dizer que nada funciona e a máquina está muito tranquila com isso. E aumentar a capacidade nunca vai consertar uma requisição que espera para sempre. Só dá mais espaço para a espera.

A lição a que sempre volto é a chata. Investigue a aplicação, não só a máquina onde ela mora. Para um site Next.js em produção, manter o framework atualizado, manter as dependências compatíveis, colocar timeouts no banco, usar cache com alguma disciplina e exigir autenticação no servidor não são tarefas que vêm depois da infraestrutura. Elas são a infraestrutura.

Escrevi há um tempo sobre [o site que cuida de si mesmo](https://wellyington.github.io/journal/pt/articles/o-site-que-cuida-de-si-mesmo/) e sobre o que vale a pena pagar depois que um site está no ar. Este é o lado menos glamoroso dessa mesma ideia. Um site não cuida de si mesmo porque foi bem feito uma vez. Ele cuida de si mesmo porque alguém mantém o framework atualizado, fecha as portas que ninguém usa e confere as fechaduras das que são usadas.

Também é um bom contraponto ao meu próprio [todo site começa com um cubo](https://wellyington.github.io/journal/pt/articles/todo-site-comeca-com-um-cubo/), em que o perigo era uma cena 3D que queria demais. Aqui o perigo era o contrário: um site que parecia calmo e simples e estava sendo estrangulado em silêncio por requisições que nunca deveria ter recebido.

## a lição

Um deploy não está terminado porque o build passou e a home carregou. Esse é só o momento em que o paciente se senta na cama. A pergunta de verdade é o que acontece às três da manhã, quando o site está sozinho com a internet e um bot que nunca dorme começa a testar todas as maçanetas de todas as portas, inclusive as que você esqueceu que tinha.

Este site não precisava de um servidor maior. Precisava de um framework mais seguro, de requisições ao banco que sabem quando desistir, de um cache que só esquece o que deve, de rotas que dizem não rápido e de um login que confere quem você é toda vez.

Essa é a diferença entre colocar um site no ar e deixá-lo confiável o bastante para produção. Um deles parece bem no painel. O outro está bem.

Sou web designer em Estepona, na Costa del Sol, e construo e cuido de sites para negócios na Espanha e em outros países, incluindo a parte pouco glamorosa que vem depois do lançamento. Se o seu site cai de novo e de novo enquanto o servidor jura que está tudo bem, escreva-me pelo [site principal](https://wellyington.github.io/pt/). Eu digo em linguagem clara se ele precisa de uma máquina maior ou, muito mais provável, de alguém que olhe com atenção o que está rodando lá dentro.
