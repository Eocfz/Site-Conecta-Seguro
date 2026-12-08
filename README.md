# Conecta Seguro

Blog educativo de segurança digital para a comunidade de Acopiara. Extraia a distribuição completa e abra `index.html`. Os seis artigos e o guia já estão em HTML. O navegador abre as páginas sem instalação.

## Estrutura

| Local | Conteúdo |
|---|---|
| `index.html`, `404.html` | Capa e página de endereço inexistente |
| `artigos/` | Biblioteca e uma pasta por artigo |
| `guia/`, `sobre/`, `transparencia/`, `contato/` | Guia e páginas do projeto |
| `equipe/` | Editor de rascunhos do navegador |
| `data/posts.js` | Fonte editorial dos artigos, em ordem de publicação na capa |
| `data/editorial.json` | Textos institucionais, passos e rótulos originais do guia |
| `data/site.mjs` | Endereço público, integrantes e contato |
| `assets/css/`, `assets/js/` | Folhas de estilo, impressão e comportamento |
| `assets/illustrations/`, `assets/icons/`, `tools/icons.json` | Matrizes SVG e traçados dos controles, incorporados pelo gerador |
| `assets/fonts/` | Instruções de tipografia local |
| `assets/og-image.svg`, `assets/og-image.png` | Arte editável e prévia social de 1200 × 630 |
| `tools/build.mjs` | Geração das páginas, do sitemap, do feed Atom e de robots.txt |
| `prompts/` | Briefings, registro de uso de IA e pedido completo da reforma |

## Configurar e publicar no GitHub Pages

1. Edite `data/site.mjs`. Em `SITE.base`, substitua `https://SEU-USUARIO.github.io/SEU-REPOSITORIO/` pelo endereço real, com a barra final. Os valores gerados de canonical, Open Graph, dados estruturados, robôs, feed e sitemap dependem dele. Preencha `SITE.team` e `SITE.email` apenas com dados aprovados.
2. Para usar Montserrat, obtenha `files/montserrat-latin-wght-normal.woff2` e `LICENSE` da distribuição **@fontsource-variable/montserrat**. Copie para `assets/fonts/montserrat-latin-wght-normal.woff2` e `assets/fonts/OFL.txt`. A distribuição atual funciona com Arial. O gerador ativa `@font-face` e inclui o preload quando encontra o WOFF2.
3. Depois de mudar configuração, artigos, conteúdo institucional ou SVG, execute `node tools/build.mjs` na pasta do site. Requer Node 18 ou superior, sem instalação de pacotes. Os HTMLs distribuídos já estão gerados.
4. Suba o conteúdo da pasta para a raiz da branch de publicação, incluindo `.nojekyll`. Em **Settings → Pages**, selecione a publicação por branch, escolha a branch e a pasta raiz. Salve.
5. Abra a URL atribuída ao repositório. Confira uma página profunda, um endereço inexistente, o carregamento da fonte, a página do guia e a prévia de um artigo no WhatsApp. O PNG já acompanha esta entrega. Se alterar a arte, exporte `assets/og-image.svg` em 1200 × 630 para `assets/og-image.png`.
6. Em um domínio `usuario.github.io`, os robôs consultam `robots.txt` na raiz do domínio. Se a equipe administrar essa raiz, replique lá a diretiva da subpasta e a indicação do sitemap. O HTML de equipe já contém `noindex, nofollow`.

## Adicionar um artigo

1. Use **Área da equipe**, no rodapé. Preencha os campos, abra a pré-visualização e confira as fontes. Salve o rascunho. O armazenamento pertence ao navegador e pode variar por endereço, dispositivo e política de privacidade.
2. Exporte os rascunhos como JSON para uma cópia local ou use **Copiar como objeto para data/posts.js** no rascunho escolhido. O editor aceita parágrafos, títulos h2/h3, listas, negrito, ênfase, quebras de linha e links HTTPS.
3. Após revisão humana, insira o objeto separado por vírgula em `window.POSTS`. Use `id` único em letras minúsculas, números e hífens, título, categoria, tag, data ISO, minutos, resumo, corpo HTML, texto visual e pares `[nome, URL HTTPS]`. Escolha uma arte existente (`phishing`, `password`, `backup`, `twofactor`, `wifi` ou `privacy`). Revise os rótulos de fontes provenientes do editor.
4. Execute `node tools/build.mjs` e confira o artigo, a busca, os filtros, o sumário, a impressão e o feed. A posição no array determina a ordem editorial. Se retirar um artigo ou trocar seu ID, revise a pasta antiga em `artigos/` antes de publicar.
5. Publique os arquivos gerados junto com as fontes do projeto. O GitHub Pages serve o conteúdo estático diretamente.

## Conferência técnica desta distribuição

O arquivo `data/posts.js` conserva os bytes da cópia de origem. Há 18 referências distribuídas por seis artigos e 15 URLs distintas. No artigo sobre Wi-Fi público, dois rótulos apontam para a mesma URL. A equipe deve avaliar a referência antes de qualquer mudança editorial.

Foi usado Chrome em `file://` para conferir leitura sem JavaScript, largura de 320 px, zoom de 200%, teclado no menu e no painel, atalhos antigos, isolamento dos rascunhos e persistência do checklist. Links e filtros também foram exercitados com URLs de uma subpasta em ambiente simulado. Os testes não representam uma publicação. A meta de 95 pontos no Lighthouse depende de medição após configurar a URL e a fonte finais.

## Checklist da equipe

- [ ] Confirmar domínio, integrantes, e-mail institucional e arquivo/licença de Montserrat.
- [ ] Conferir as 15 URLs e fazer checagem técnica em pelo menos duas fontes confiáveis por tema.
- [ ] Conferir fatos, redação e contagem humana dos seis artigos (300–600 palavras); registrar a revisão e a data.
- [ ] Testar com pelo menos três pessoas de fora do grupo e registrar dificuldades, mudanças e resultados.
- [ ] Revisar em celular, por teclado e com tecnologia assistiva, incluindo foco, texto ampliado, contraste, arte alternativa e impressão.
- [ ] Medir Desempenho, Acessibilidade, Boas práticas e SEO com Lighthouse na versão publicada.
- [ ] Completar `prompts/04-diario-de-bordo.md` com ferramentas e prompts usados, o que foi aproveitado, corrigido ou descartado, fontes conferidas e responsáveis pela revisão final.
- [ ] Exportar o diário preenchido em PDF conforme a atividade escolar.

