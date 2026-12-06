# Evidência de QA da primeira versão

Validação local em 6 de dezembro de 2026, em Windows, com Node.js 24.18.0, npm 11.16.0 e Chromium 159 do Playwright. O navegador acessou o HTML exportado pelo servidor estático, tanto na raiz quanto com o prefixo /NexusTech/.

| Checagem | Resultado |
| --- | --- |
| npm run lint | Sem erros ou avisos de lint |
| npm run typecheck | Geração de tipos de rotas e TypeScript estrito concluídos |
| npm run build | Exportação concluída na raiz e no prefixo |
| npm run test:smoke | 10 de 10 passaram em cada exportação |
| npm audit --audit-level=moderate | Zero vulnerabilidades reportadas pelo npm na execução |
| Axe nas nove rotas e na galeria aberta | Zero violações nas regras WCAG 2/2.1 A/AA executadas |
| Refluxo e escala | Nove rotas sem transbordamento a 320 px CSS. Com escala de página 2×, Escape fechou a galeria. |

A suíte conferiu acesso direto, reload, voltar, ordem e links GitHub, canonical, Open Graph, arquivos de mídia, seis URLs antigas e erro 404. Também percorreu menu de celular, filtro e créditos da Equipe, etapas do Nexly e KEEPER, ciclo rotulado do Arduino, teclado e foco da galeria, movimento reduzido e navegação sem JavaScript. As nove rotas foram verificadas em 1440, 768 e 390 px, sem erros de console nos percursos testados.

Uma amostra local da Home em 390 px registrou LCP de 240 ms, CLS de 0,033 e cerca de 799 kB de recursos recebidos, com a capa carregada. Os 18 arquivos de mídia publicados no export somam 565 kB. A amostra foi feita em Chromium local, com servidor sem compressão e sem simulação de rede. Métricas de campo, indexação, cartão real do LinkedIn e comportamento do host público dependem da publicação.

## Capturas no Chromium

| Rota | 1440 px | 768 px | 390 px |
| --- | --- | --- | --- |
| Home | [Desktop](../tests/evidence/home-1440.jpg) | [Tablet](../tests/evidence/home-768.jpg) | [Celular](../tests/evidence/home-390.jpg) |
| Nexly | [Desktop](../tests/evidence/nexly-1440.jpg) | [Tablet](../tests/evidence/nexly-768.jpg) | [Celular](../tests/evidence/nexly-390.jpg) |
| Equipe | [Desktop](../tests/evidence/equipe-1440.jpg) | [Tablet](../tests/evidence/equipe-768.jpg) | [Celular](../tests/evidence/equipe-390.jpg) |
| KEEPER | [Desktop](../tests/evidence/keeper-1440.jpg) | | |
| NexusAuth | [Desktop](../tests/evidence/nexusauth-1440.jpg) | | |
| Bank 24 Horas | [Desktop](../tests/evidence/bank24horas-1440.jpg) | | |
| Arduino | [Desktop](../tests/evidence/arduino-1440.jpg) | | |

As capturas finais vieram da exportação com /NexusTech/. Para reproduzir depois de compilar, rode node tests/capture-evidence.mjs com a mesma variável NEXT_PUBLIC_SITE_URL da compilação.

A publicação depende de autorização para push/deploy e da confirmação dos direitos sobre a mídia do acervo. Retratos, variações de atribuição e materiais externos pendentes estão registrados em [Fontes e créditos](fontes-e-creditos.md).
