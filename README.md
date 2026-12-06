# NexusTech

Acervo acadêmico dos trabalhos em equipe do curso Técnico em Desenvolvimento de Sistemas do SENAI. A Home reúne projetos, membros e a história da iniciativa. O Nexly, TCC de 2026, abre a galeria.

## Executar localmente

Use Node.js 22 ou 24, npm e Git. A CI usa Node.js 24 e instala o que está fixado em package-lock.json.

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000/).

## Verificar a exportação

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:smoke
```

A compilação grava HTML, CSS, JavaScript e mídia em out/. Rode npm run preview para navegar no mesmo resultado no endereço local impresso pelo servidor. Para testar o prefixo do GitHub Pages, use uma variável no mesmo terminal para compilar e testar. Exemplo em PowerShell.

```powershell
$env:NEXT_PUBLIC_SITE_URL = 'https://breno-j-oliveira.github.io/NexusTech'
npm run build
npm run test:smoke
npm run preview
```

O preview abre em http://127.0.0.1:4173/NexusTech/. Para voltar à raiz local, remova a variável e recompile. Em Bash, use export NEXT_PUBLIC_SITE_URL com o mesmo valor. Defina a variável no ambiente do processo, conforme .env.example.

## Arquitetura editorial

Next.js com App Router exporta as rotas estáticas. React rende o conteúdo no build, TypeScript em modo estrito valida os registros e os componentes cliente atendem ao menu, abertura, animações de entrada e demonstrações. Os textos e as relações do acervo usam TypeScript. O formato acomoda cinco cases com estrutura comum e permite capítulos específicos sem uma cadeia de ferramentas para MDX. O tema usa custom properties e Manrope local, distribuída pelo Fontsource sob OFL.

Para incluir um case, adicione um item em src/content/index.ts com slug único, posição na coleção, textos, mídias, tema, código e créditos. Gere versões WebP com dimensões reais em public/media/ e registre o caminho e a origem nas fontes. A Home, o arquivo, o sitemap, a navegação adjacente e os perfis de membros leem essa mesma coleção. Para cada participação, use o ID já registrado na coleção de pessoas e informe papel e contribuição específicos. Preserve o histórico de atribuição em docs/fontes-e-creditos.md. Os perfis públicos apresentam as pessoas e os projetos relacionados. A descrição profissional do carrossel fica na coleção currentBios do mesmo arquivo. O manifesto src/content/about-gallery.ts concentra as quatro imagens, legendas e respectivos créditos da seção Sobre. Cadastre GitHub e LinkedIn confirmados na coleção memberLinks de src/content/members.ts.

## Navegação do acervo

A página Projetos permite buscar por nome, tema ou tecnologia. Na Home, os botões do painel respondem às setas, Home e End. O endereço preserva a seleção, por exemplo /?projeto=keeper#projetos. Cada estudo tem um índice de trechos e um botão para copiar o endereço atual.

A biografia em currentBios é usada no carrossel e no perfil individual. Enquanto esse campo estiver vazio, as duas páginas mostram a apresentação acadêmica.

## Preparação para publicar

O workflow de CI testa as exportações raiz e GitHub Pages. A publicação usa um workflow separado, acionado manualmente. Depois da autorização de publicação e da revisão de mídia, configure GitHub Pages para usar GitHub Actions e execute o workflow de publicação na referência aprovada. Para outro domínio, altere NEXT_PUBLIC_SITE_URL no workflow. Esse valor controla o prefixo, canonicals, sitemap, URLs sociais e páginas de compatibilidade. Em outros hosts, sirva out/ e configure 404.html como página de erro com status 404.

Após publicar, confira uma URL direta, o 404, uma URL antiga e o cartão social no domínio público. Se houver uma regressão, execute o workflow manual na última referência conhecida como boa.

- [Fontes, créditos e permissões](docs/fontes-e-creditos.md)
- [Redesign e evidência](docs/redesign.md)
- [Material para LinkedIn](docs/linkedin.md)
