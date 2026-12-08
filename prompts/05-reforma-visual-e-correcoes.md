PAPEL
Você é um designer-desenvolvedor front-end sênior (HTML/CSS/JS semântico, acessibilidade WCAG 2.2 AA, design editorial). Vai reformar o site estático "Conecta Seguro", blog de segurança digital para a comunidade de Acopiara, para que pareça um veículo real e profissional. A paleta, a tipografia e o conteúdo dos 6 artigos não mudam.

ANEXOS: index.html, styles.css, app.js, data/posts.js, README.md e prompts/*.md do projeto atual. São a fonte da verdade do conteúdo. Leia tudo antes de escrever qualquer código.

==================================================
1. REGRAS INEGOCIÁVEIS
==================================================
1.1 CONTEÚDO DOS ARTIGOS (intocável). Copie de data/posts.js, sem reescrever, resumir, "melhorar" ou reordenar uma palavra: id, título, categoria, tag, data, minutos, resumo (excerpt), texto (body, com todos os h2/p/ol/li/strong), texto visual (visual) e fontes (nome + URL). Mantenha a ordem do array.
Invariantes (id | título | categoria | min | observação):
- phishing-sem-cair | Phishing: como reconhecer uma mensagem falsa antes de clicar | Golpes digitais | 4
- senhas-contas | Senhas seguras: proteja suas contas sem precisar decorar tudo | Contas e senhas | 4
- backup-que-funciona | Backup que funciona: como proteger fotos, documentos e arquivos | Proteção de arquivos | 4
- duas-etapas | Verificação em duas etapas: um guia prático para proteger suas contas | Contas e senhas | 5 | tag "Guia prático"
- wifi-publico | Wi-Fi público é seguro? Cuidados antes de se conectar | Conexões seguras | 4
- privacidade-lgpd | Privacidade e LGPD: cuide dos dados que você compartilha | Privacidade | 4
Todas com data 2026-11-23, 3 fontes cada.
Verificação obrigatória ao final: palavras do body (tags removidas, separado por espaços) = 347 / 344 / 364 / 339 / 332 / 354; quantidade de h2 = 3 / 3 / 3 / 2 / 3 / 3. Apresente essa tabela conferida na entrega.
Não altere URLs de fontes. Se achar algo suspeito (ex.: wifi-publico cita a mesma URL duas vezes com rótulos diferentes), mantenha como está e registre em PENDÊNCIAS.

1.2 PALETA. Núcleo: #353535, #3C6E71, #FFFFFF, #D9D9D9, #284B63. Tons de superfície derivados dessas cores (os atuais #EDF2F1, #EAF1EF, #DCE3E1 etc.) são permitidos, mas consolidados em tokens. Tema escuro mantém: fundo #202B2D, superfície #263335/#293739, texto #EDF3F1, acento #91C6B8, azul claro #B5D0DC, rodapé #172124. Âmbar (#D89D42) só como detalhe decorativo minúsculo, nunca texto nem foco. Nenhum matiz novo.

1.3 TIPOGRAFIA. Montserrat (400, 500, 600, 700, 800), fallback Arial, sans-serif. Mantenha o caráter atual: títulos pesados (800) com a última palavra-chave em verde-petróleo (<em> sem itálico).

1.4 PLATAFORMA. GitHub Pages, 100% estático: sem backend, sem etapa de build obrigatória, sem frameworks, sem CDN, sem analytics, sem cookies, sem formulário que envie dados. Todos os caminhos RELATIVOS (nunca começando com "/"), porque o site pode ficar em usuario.github.io/repositorio/. Incluir arquivo .nojekyll. Deve funcionar também abrindo por file://.

1.5 HONESTIDADE. Não invente nomes de integrantes, e-mail, números, depoimentos, prêmios, redes sociais, newsletter, comentários, avaliações, estatísticas, logos de parceiros ou citações. Números exibidos devem ser calculados a partir dos dados (ex.: nº de artigos, categorias, fontes citadas). Não afirme que revisões, testes ou checagens foram feitos além do que já consta no site atual. O site continua sendo um projeto educativo de Acopiara. Microcopy novo (rótulos de botão, aria-labels, breadcrumbs) é permitido; novas alegações, não.

1.6 SEM EMOJIS E SEM UNICODE DECORATIVO como ícone (✳ ⌑ ⌁ ✦ ⌕ ☾ ☀ ↗ ✓ ◉ ▤ etc.). Troque por um conjunto único de ícones SVG inline (traço 2px, pontas arredondadas, viewBox 24).

==================================================
2. DIAGNÓSTICO DO SITE ATUAL — CORRIJA TUDO
==================================================
BUGS FUNCIONAIS
a) O skip-link href="#conteudo" cai no roteador por hash e devolve o visitante ao Início.
b) O checklist do guia afirma "salvas somente neste navegador", mas app.js não salva nada. Implemente a persistência (localStorage em try/catch) e mostre progresso ("2 de 3").
c) Artigo inexistente gera document.title "undefined | Conecta Seguro"; decodeURIComponent sem try/catch pode quebrar a página.
d) No guia, o link "Leia sobre senhas seguras" aponta para a lista de artigos, não para o artigo senhas-contas. Aponte para o artigo certo e acrescente "Ler o artigo completo" para duas-etapas.
e) Rascunhos do localStorage são misturados ao feed público (home e lista). Rascunhos devem existir só na área da equipe.
f) Inconsistência tag × categoria: o card mostra "tag", o artigo mostra "categoria" (duas-etapas: "Guia prático" × "Contas e senhas") e o filtro não tem "Guia prático". Regra nova: card e artigo mostram a categoria; se a tag for diferente, exibem um selo secundário com a tag. Filtros usam só categoria.
g) safeUrl escapa HTML e depois o valor vai para setAttribute (duplo escape de & em URLs). Corrija.
h) O tema escuro é aplicado depois do carregamento (flash de tema claro). Aplique o tema com um script inline mínimo no <head>, antes da pintura.
i) Ao "trocar de página" não há movimento de foco, nem aria-current no link ativo; o menu mobile não fecha com Escape nem gerencia foco.
j) Google Fonts contradiz o texto "nenhum dado é enviado" (o IP do visitante vai ao Google). Hospede a Montserrat localmente (woff2 variável, subsets latin, em assets/fonts/, @font-face com font-display: swap e <link rel="preload">). Se não puder baixar os arquivos, deixe o @font-face pronto, diga exatamente quais arquivos a equipe deve baixar (licença OFL) e mantenha o fallback Arial.
k) Sem favicon, Open Graph, sitemap, robots, 404 e noscript. Uma única URL e um único <title> para o site todo: compartilhar um artigo no WhatsApp mostra sempre a home.

VISUAL E UX
- Ícones Unicode inconsistentes entre sistemas; ilustrações em CSS improvisadas (formas + glifos).
- Fontes minúsculas: 9px (3 usos), 10px (11), 11px (13), 12px (13). Texto de cards, metadados, rodapé e legendas ficam ilegíveis para o público (inclui idosos).
- Contrastes abaixo de 4,5:1 medidos: #869292 em #FBFCFC = 3,1; #899494 em branco = 3,1; #7B8787 = 3,7; #7A8585 = 3,8; #778282 = 4,0; #718081 = 4,1. Anel de foco âmbar #D89D42 em branco = 2,4 (mínimo 3:1).
- Cerca de 40 hex soltos; tema escuro e alto contraste feitos com listas gigantes de overrides e !important. Refatore para tokens semânticos.
- O botão flutuante de acessibilidade cobre o conteúdo no desktop (fixo no meio da lateral direita).
- O CTA "Escrever no blog" está no menu público. Placeholders visíveis ao público ("nomes a preencher", "adicionar e-mail antes da publicação"). A página Transparência contém instruções internas para a equipe ("O que a equipe deve registrar"). O bloco chamado "newsletter" não tem newsletter. A faixa "FEITO PARA A VIDA DIGITAL..." parece faixa de logos, mas só lista palavras.
- O CSS usa px em tudo, então o modo "Texto maior" só aumenta alguns elementos.

==================================================
3. ARQUITETURA-ALVO (multipágina estática, pré-renderizada)
==================================================
Motivo: URL, título, descrição e prévia (Open Graph) próprios por artigo, leitura sem JavaScript e indexação. JavaScript só melhora a experiência.

Estrutura:
- index.html (home)
- artigos/index.html (lista + busca + filtros)
- artigos/<id>/index.html (um por artigo, 6 no total)
- guia/index.html (guia de 2FA)
- sobre/index.html
- transparencia/index.html
- contato/index.html
- equipe/index.html (editor local; noindex, nofollow; fora do menu e do sitemap; link discreto no rodapé "Área da equipe")
- 404.html
- assets/css/site.css (um arquivo com @layer tokens, base, layout, components, pages, themes, utilities) e assets/css/print.css
- assets/js/main.js (tema, acessibilidade, menu, compartilhar, TOC, barra de progresso, checklist), assets/js/listing.js (busca/filtros), assets/js/editor.js (só na /equipe/)
- assets/fonts/ (Montserrat), assets/icons/favicon.svg, assets/og-image.svg (+ instrução de exportar og-image.png 1200x630, pois a maioria das redes não aceita SVG)
- data/posts.js (mesmo formato window.POSTS, fonte da verdade), robots.txt, sitemap.xml, feed.xml (Atom, opcional), .nojekyll, README.md atualizado
- tools/build.mjs (opcional, Node 18+, sem dependências): lê data/posts.js e regenera as páginas de artigo, os cards, o sitemap e o feed, para a equipe publicar novos artigos sem editar HTML à mão. Se a resposta ficar longa demais, entregue em uma segunda etapa.

Regras:
- Header, rodapé e cards idênticos em todas as páginas; cuide do prefixo de caminhos por profundidade (../../assets/...).
- Compatibilidade com links antigos: no index.html, um pequeno script converte #artigo/<id> para artigos/<id>/ e #artigos, #guia, #sobre, #transparencia, #contato, #criar para as novas páginas (#criar vai para equipe/).
- URL base do site: use o placeholder visível https://SEU-USUARIO.github.io/SEU-REPOSITORIO/ em canonical, og:url, sitemap, robots e feed, em UM lugar fácil de trocar. Liste em PENDÊNCIAS.
- Sem JS: todo o conteúdo de leitura aparece. Busca e filtros ficam ocultos (classe no-js/js definida por script inline no <head>).

==================================================
4. DESIGN SYSTEM
==================================================
TOKENS (custom properties semânticas; tema claro, escuro e alto contraste só redefinem tokens, sem !important em cascata):
--bg, --surface, --surface-2 (tom verde claro), --text, --text-muted (≥4,5:1; sugestão #596768, aprox. 5,9:1 em branco), --border, --accent (#3C6E71 / #91C6B8 no escuro), --accent-strong (#284B63 / #B5D0DC), --on-accent, --focus (#284B63 no claro, #91C6B8 no escuro; anel de 3px com offset de 2px), --footer-bg (#303F43 / #172124), --shadow (uma só, suave), --radius-sm 10px / --radius 16px / --radius-lg 24px.
Alto contraste: fundo #000, texto #FFF, acento/links #FFEB3B, bordas #FFF, por tokens. Respeitar também forced-colors.

TIPOGRAFIA (rem; raiz 16px; nada abaixo de 0,8125rem = 13px):
- H1 home: clamp(2.5rem, 5vw, 3.75rem)/1.08, peso 800, letter-spacing -0.025em (em, não px fixos)
- H1 de página: clamp(2.25rem, 4vw, 3.25rem)/1.12, peso 800
- H2 de seção: clamp(1.75rem, 3vw, 2.25rem)/1.2, peso 800
- H3 (título de card): 1.25rem/1.35, peso 700
- Corpo geral: 1.0625rem/1.75; texto secundário mínimo 0,9375rem
- Corpo de artigo: 1.125rem/1.85, largura máxima ~68ch, peso 400; h2 do artigo 1.5rem com margem superior generosa
- Eyebrow/metadados: 0,8125rem, peso 700, caixa alta, tracking 0.08em
- Como tudo é rem, o modo "Texto maior" muda o font-size da raiz (112,5% / 125%) e escala o site todo.

ESPAÇAMENTO E LAYOUT: escala de 4/8px; container 1200px (artigo: coluna de leitura 720px); seções com padding vertical de 72–96px no desktop e 48px no mobile; grid de 12 colunas no desktop, 1 coluna no mobile.

COMPONENTES (todos com estados hover, focus-visible, active e disabled):
- Botões: primário (fundo --accent-strong), secundário (contorno), link com seta SVG; altura mínima 48px, raio 10px.
- Chips de filtro com contagem, ex.: "Privacidade (1)".
- Card de artigo: ilustração 3:2 (aspect-ratio, não altura fixa), selo de categoria, título (até 3 linhas), resumo (3 linhas), meta com ícone de relógio + "X min de leitura", e "Ler artigo" com seta SVG. O card inteiro é clicável (um único <a> no título com ::after cobrindo o card). Hover: elevação de no máximo 4px e transição de 150–200ms.
- Selos, breadcrumb, caixa de aviso (guia), caixa de fontes, passos numerados com linha conectora, checklist com barra de progresso, seletor de tema (ícone + sr-only), popover de acessibilidade.
- Sem animações decorativas contínuas. Qualquer movimento respeita prefers-reduced-motion e a opção do painel.

==================================================
5. PÁGINAS (use só o conteúdo existente; reorganize, estilize e acrescente apenas elementos derivados dos dados)
==================================================
HEADER (todas as páginas): altura 72px, sticky, borda inferior sutil e sombra leve ao rolar. Marca: escudo-check SVG atual refinado + "conecta" + "seguro" (verde) + "informação que protege". Navegação: Início, Artigos, Guia prático, Sobre, com aria-current="page" no ativo. Utilidades à direita: botão Buscar (ícone; leva a artigos/ com foco na busca), alternador de tema (só ícone, rótulo acessível), botão de Acessibilidade (o painel passa a ser um popover ancorado no header e sai do meio da lateral). REMOVA o CTA "Escrever no blog". Mobile: menu em gaveta com itens de no mínimo 44px, fecha com Escape, foco preso enquanto aberto e devolvido ao botão ao fechar. Skip-link funcional apontando para <main id="conteudo" tabindex="-1">.

HOME
1. Hero (textos exatos atuais): eyebrow "SEGURANÇA DIGITAL PARA A COMUNIDADE", H1 "Internet mais segura começa com informação.", parágrafo, botões "Explore os artigos" e "Conheça o projeto", nota "Conteúdo simples, útil e feito para pessoas de verdade." À direita, nova ilustração SVG (celular + escudo + conexão, mesma ideia do atual, mais refinada, adaptada ao tema).
2. Faixa de indicadores calculados dos dados: nº de artigos, nº de categorias, nº de fontes citadas. Mantém também a frase de público (Famílias · Estudantes · Comércio local · Comunidade) como linha discreta. Nada inventado.
3. "Conhecimento que cuida.": o primeiro artigo em destaque (card horizontal grande) e os dois seguintes em cards menores, na ordem do array. Link "Ver todos os artigos".
4. "Explore por tema": um card por categoria (nome + quantidade calculada + link para artigos/?tema=...), com ícone SVG.
5. Bloco do guia: "Ative a verificação em duas etapas." com os 5 títulos de passo já existentes em lista numerada e botão para o guia.
6. Faixa de chamada (hoje chamada "newsletter" no código): renomeie para cta-band, mantendo os textos "Uma boa dica pode evitar um grande problema." etc. e o botão "Comece pelo guia prático".

ARTIGOS (lista): banner com eyebrow/H1/subtítulo atuais; busca com ícone SVG, botão limpar e contador de resultados em aria-live="polite"; chips de categoria com contagem; grid 3/2/1 colunas; estado vazio amigável. Filtro e busca persistem na URL (?tema=slug&q=termo), para que links da home e do rodapé funcionem. A busca olha título, resumo, categoria e texto.

ARTIGO (cada um é um arquivo real, com texto completo no HTML):
- Breadcrumb Início › Artigos › Categoria; eyebrow com a categoria (+ selo da tag, se diferente); H1; resumo como deck; linha de autoria "Equipe Conecta Seguro · data por extenso · X min de leitura".
- <figure> com a ilustração do artigo e <figcaption> com o texto "visual" original.
- Layout em duas colunas no desktop: texto (720px) + coluna lateral sticky com "Neste artigo" (sumário gerado automaticamente a partir dos h2, com destaque do h2 visível) e ações de compartilhar. No mobile o sumário vira <details> recolhido.
- Barra de progresso de leitura fina no topo (some com movimento reduzido).
- Caixa "Fontes para consulta": lista com ícone de link externo, nome da fonte e domínio exibido (derivado da URL), target="_blank" rel="noopener noreferrer", mais a nota de data de revisão já existente.
- Compartilhar: Web Share API quando existir; senão botão "Copiar link" (com fallback e confirmação em aria-live) e link "Enviar por WhatsApp" (https://wa.me/?text=..., sem rastreamento).
- "Continue lendo": 3 artigos relacionados (mesma categoria primeiro, depois os demais) + navegação anterior/próximo.
- JSON-LD Article, Open Graph e Twitter Card próprios, <title> "Título | Conecta Seguro", meta description = resumo.

GUIA: banner atual; aviso "Antes de começar"; 5 passos como linha do tempo vertical com números em círculo e linha conectora; checklist com persistência real e progresso; aside sticky com o link correto para senhas-contas e outro para o artigo completo duas-etapas.

SOBRE: texto atual mantido. "Clareza / Prevenção / Responsabilidade" viram 3 cards com ícone SVG. Card da equipe: título "Estudantes de Informática, 2º ano" e o texto atual. Se SITE.team (em um objeto de configuração único e comentado) estiver vazio, NÃO mostre nenhum placeholder ao público; se houver nomes, liste-os.

TRANSPARÊNCIA: reescreva só a FORMA para voz pública, sem acrescentar afirmações novas: "Como a inteligência artificial participou" (conteúdo atual), "Nossa responsabilidade" (a equipe responde pelo que publica; a IA pode errar e não substitui pesquisa, julgamento ou autoria) e "Privacidade dos visitantes" (id="privacidade", conteúdo atual, ajustado para: fontes tipográficas hospedadas no próprio site; busca, tema e preferências de acessibilidade ficam só no navegador; os links de fontes levam a sites externos com políticas próprias). Remova da página pública a lista de tarefas internas ("O que a equipe deve registrar"); essa lista migra para o README como checklist da equipe.

CONTATO: se SITE.email estiver preenchido, mostre botão mailto + copiar e-mail. Se estiver vazio, mostre apenas "Procure os integrantes do grupo ou o professor responsável pela atividade", sem texto de placeholder. Continua sem coletar dados.

EQUIPE (editor, fora do menu público, noindex): reaproveite os campos atuais e a mesma sanitização (somente p, h2, h3, ul, ol, li, strong, em, br, a com https, ressanitizando também ao renderizar). Acrescente: aba "Pré-visualizar" (renderiza como artigo), lista de rascunhos com editar/excluir, contadores de caracteres, validação inline com aria-describedby, aviso fixo "Rascunhos ficam só neste navegador; exportar não publica". Exportações: JSON (como hoje) e "Copiar como objeto para data/posts.js", pronto para colar no array window.POSTS. Rascunhos nunca aparecem nas páginas públicas.

404: mensagem curta, link para Início e para Artigos, campo de busca que envia para artigos/?q=.

RODAPÉ (fundo --footer-bg): coluna da marca com a frase de missão existente; colunas "Navegação" (Início, Artigos, Guia prático, Sobre), "Temas" (as 5 categorias, com link para o filtro) e "Projeto" (Transparência e IA, Privacidade, Contato, Área da equipe). Linha inferior: "© [ano automático] Conecta Seguro · Projeto educativo" e "Fontes citadas ao final de cada artigo. Conteúdo informativo." Mínimo 13px, contraste ≥4,5:1. Sem redes sociais.

==================================================
6. ILUSTRAÇÕES E ÍCONES (SVG inline, não sprite externo, para funcionar em file:// e acompanhar o tema por CSS variables)
==================================================
Estilo: 2D chapado, formas geométricas simples, traço de 2–3px com pontas arredondadas, só a paleta (+ tons derivados), sem texto dentro da arte, sem marcas, sem aparência 3D. Proporção 3:2 (viewBox 600x400) para os cards. Cada <svg> tem role="img" e aria-label com o texto "visual" original do artigo.
- phishing: balão de mensagem com selo de alerta discreto, lupa/visto de verificação e um cursor parando antes do link.
- password: cofre simples com cartões diferentes e uma chave mestra.
- backup: dois discos/unidades, um desconectado, e seta curva de recuperação.
- twofactor: duas barreiras sucessivas (escudo/senha + celular confirmando).
- wifi: arcos de Wi-Fi com crachá de verificação e pino de local.
- privacy: formulário abstrato com campos, interruptor e olho riscado/aberto.
Também: logo (escudo-check + sinal de conexão sutil) e favicon.svg; ilustração do hero (celular, escudo, órbitas tracejadas, 2 pontos de destaque); og-image.svg 1200x630 com o logo e o H1; conjunto de ícones UI (busca, tema, acessibilidade, menu, fechar, seta, link externo, relógio, check, copiar, compartilhar, WhatsApp, 5 categorias). No tema escuro, os fundos das ilustrações usam os tokens do escuro (nada de "caixa clara" sobre fundo escuro).

==================================================
7. ACESSIBILIDADE E TEMAS
==================================================
- Alvo: WCAG 2.2 AA. Texto ≥4,5:1; texto grande e elementos de UI ≥3:1; alvos de toque ≥44px nos controles principais; foco visível em tudo; landmarks (header, nav, main, footer); hierarquia de títulos correta (um H1 por página); aria-current; aria-expanded/aria-pressed nos botões de estado; Escape fecha menu e painel; devolução de foco.
- Tema: claro/escuro/sistema (primeira visita segue prefers-color-scheme, depois salva a escolha). <meta name="theme-color"> com media para claro e escuro. color-scheme declarado. Script inline anti-flash.
- Painel de acessibilidade mantém: Texto maior, Alto contraste, Reduzir animações, Restaurar. Cada preferência salva em localStorage com try/catch; o site continua funcionando se o storage estiver bloqueado.
- Testar a 320px sem rolagem horizontal, com zoom de 200%, só com teclado, e com JS desligado (leitura).

==================================================
8. SEO, COMPARTILHAMENTO E DESEMPENHO
==================================================
Cada página: <title> e meta description únicos, canonical, og:title/description/image/url/locale pt_BR, twitter:card summary_large_image, lang="pt-BR". JSON-LD: WebSite/Organization na home e Article nos artigos. robots.txt (bloqueando /equipe/), sitemap.xml com todas as páginas públicas, feed.xml opcional. Zero requisições externas (fontes locais, sem CDN). CSS crítico enxuto, scripts com defer, imagens/SVG sem peso desnecessário. Meta: Lighthouse ≥95 em Desempenho, Acessibilidade, Boas práticas e SEO. Console sem erros. Print stylesheet para artigos e guia (sem header, painel e rodapé; mostra as URLs das fontes).

==================================================
9. COMPORTAMENTO (JavaScript)
==================================================
Vanilla, sem dependências, em IIFE/módulos pequenos, tudo em try/catch quando tocar em storage ou URL. Funções: tema, acessibilidade, menu mobile, scroll-spy do sumário, barra de progresso, compartilhar/copiar, checklist persistente, busca/filtros com query string, redirecionamento de hash antigo, editor local (apenas em /equipe/). Escape de HTML em tudo que vier de dados do usuário; URLs somente https. Nada de alert().

==================================================
10. ENTREGA
==================================================
Entregue em etapas numeradas. Cada arquivo, completo, em seu próprio bloco de código, com o caminho no título. Nunca use "..." nem "o resto igual".
Etapa 1: plano em até 10 linhas + árvore final de arquivos + tabela de tokens.
Etapa 2: assets/css/site.css e print.css.
Etapa 3: assets/js/*.js e os arquivos de dados/config.
Etapa 4: todas as páginas HTML (home, artigos, os 6 artigos, guia, sobre, transparência, contato, equipe, 404).
Etapa 5: SVGs (logo, favicon, og-image, ilustrações), robots, sitemap, feed, .nojekyll.
Etapa 6: tools/build.mjs (opcional), README atualizado (estrutura, como publicar no GitHub Pages em Settings → Pages, como adicionar artigo, checklist interno da equipe) e prompts/05-reforma-visual-e-correcoes.md contendo ESTE prompt, com uma nova linha no diário de bordo (prompts/04) com campos "Preencher" onde faltar informação humana. Não declare como feito nada que a equipe não tenha feito.
Ao terminar, imprima:
(A) tabela de integridade dos 6 artigos (palavras e h2 conferidos contra o original);
(B) checklist de aceite: paleta e fonte preservadas; zero requisições externas; contrastes ≥4,5:1; navegação só por teclado; 320px e zoom de 200%; tema escuro e alto contraste revisados; JS desligado ainda permite ler; links antigos com # redirecionam; skip-link funciona; checklist do guia persiste;
(C) PENDÊNCIAS HUMANAS: trocar SEU-USUARIO/SEU-REPOSITORIO; nomes da equipe (SITE.team) e e-mail de contato (SITE.email); baixar os woff2 da Montserrat (se não incluídos); exportar og-image.png; conferir todas as 15 URLs de fonte distintas (a URL duplicada em wifi-publico, ver 1.1); revisão humana e contagem de palavras; teste de usabilidade com 3 pessoas; completar o diário de bordo.

