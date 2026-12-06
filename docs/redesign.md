# Redesign da NexusTech

A Home percorre quatro capítulos. O monograma apresenta a identidade. A galeria mostra os cinco trabalhos. Os retratos levam aos perfis e o capítulo branco encerra com a origem da equipe no SENAI.

O ritmo de seção e a escala das demonstrações usam a [Linear](https://linear.app/) como referência. O contraste preto e branco, o monograma prateado e as linhas de arame vêm da apresentação do Nexly fornecida na conversa.

## Melhorias adicionadas

1. Cabeçalho flutuante com fundo translúcido.
2. Acesso ao GitHub no cabeçalho.
3. Navegação da Home por âncoras para as três seções principais.
4. Destaque automático da seção ativa.
5. Barra de progresso de rolagem no cabeçalho.
6. Menu móvel que fecha ao navegar e devolve o foco ao fechar com Escape.
7. Transição de rolagem para âncoras.
8. Entrada preta com revelação progressiva do monograma.
9. Abertura exibida uma vez por aba quando o armazenamento está disponível.
10. Teclado e preferência de movimento reduzido pulam a proteção visual da abertura.
11. Composição geométrica de órbitas e piso em perspectiva.
12. Movimento do fundo associado à rolagem nos navegadores compatíveis.
13. Animação de entrada nas seções à medida que aparecem.
14. Destaque do Nexly com uma composição sobreposta de painel e agenda.
15. Acesso ao case e ao código do Nexly dentro do destaque.
16. Molduras e enquadramentos específicos para as mídias dos outros quatro trabalhos.
17. Ampliação e revelação de cor nas capturas por mouse ou teclado.
18. Retratos monocromáticos com cor original em foco ou hover.
19. Perfis de membros com acesso direto e metadados próprios.
20. Vínculos entre os perfis e as páginas dos projetos.
21. Cadastro central dos links GitHub e LinkedIn, com apenas os destinos confirmados.
22. Capítulo branco de encerramento com texto em contraste e monograma prateado.
23. Galeria que passa de duas colunas para uma no celular.
24. Sitemap estático atualizado com os sete perfis.

## Conteúdo em revisão

Cinco retratos identificados no material legado foram usados na prévia. Felipe e Mariana aparecem com iniciais. Os links profissionais de Breno estão no perfil dele. Os demais podem ser preenchidos na coleção memberLinks quando chegarem os endereços. Professores, papéis e contribuições individuais ficam fora da interface pública.

## Verificação da revisão

- `npm run lint`, `npm run typecheck` e `npm run build` passaram.
- Os 15 testes Chromium passaram na exportação com /NexusTech/. A suíte cobriu as 16 rotas, âncoras da Home, teclado, galeria, perfis, abertura, movimento reduzido e navegação sem JavaScript. O axe reportou zero violações nas regras A/AA executadas.
- A inspeção usou desktop de 1440 px e celular de 390 px. A suíte também verificou transbordamento a 768 px.
- [Home completa](capturas/home-completa.jpg) · [Home no celular](capturas/home-celular.jpg) · [Projetos](capturas/projetos.jpg) · [Equipe](capturas/equipe.jpg) · [Sobre](capturas/sobre.jpg)

## Terceira revisão · desktop em tela cheia

O cabeçalho agora é sólido e ocupa toda a largura. A marca fica em linha no primeiro capítulo, com uma única seta de navegação. O filme de abertura dura 9,6 segundos. Partículas convergem para o monograma e um brilho percorre o símbolo antes da transição para a Home. Pular e rever são ações explícitas. A preferência de movimento reduzido mantém a Home acessível diretamente.

Os cinco projetos compartilham um painel com seleção direta, transição de cor e visual do projeto. O índice independente lista as cinco entradas em linhas compactas. Os estudos de caso terminam em cartões de navegação com miniaturas e cor do projeto seguinte.

A equipe ganhou seleção, setas, rotação opcional e uma janela com retrato, apresentação e links confirmados. A galeria do Sobre tem uma imagem principal e três miniaturas. As quatro imagens atuais são artefatos do acervo. As fotos definitivas podem ser cadastradas em src/content/about-gallery.ts. A apresentação acadêmica continua sendo exibida até que a atuação atual esteja cadastrada em currentBios.

- [Filme, partículas](capturas/abertura-particulas.jpg) · [Filme, monograma](capturas/abertura-monograma.jpg)
- [Home](capturas/home.jpg) · [Celular](capturas/home-celular.jpg) · [Home completa](capturas/home-completa.jpg)
- [Projetos](capturas/projetos.jpg) · [Equipe](capturas/equipe.jpg) · [Janela do perfil](capturas/perfil-janela.jpg) · [Sobre](capturas/sobre.jpg) · [Rodapé](capturas/rodape.jpg)

### Validação da terceira revisão

A compilação de produção e a verificação TypeScript passaram. O ESLint passou nos arquivos do site e da suíte. No Chromium, 21 testes passaram no export com /NexusTech/. A suíte conferiu os capítulos em 1366 × 768, 1440 × 900 e 1920 × 900, além de verificar reflow até 390 px, teclado, modal, galeria sem JavaScript, abertura e replay. O axe executou sem violações nas regras A/AA aplicadas às 16 rotas.

[A mudança de cor no painel do KEEPER](capturas/projetos-keeper.jpg)

## Navegação e acabamento do acervo

A busca do arquivo aceita termos com ou sem acentos e combina texto com tecnologia. Na Home, as setas selecionam os projetos e o endereço mantém a seleção ao recarregar. Os cases têm links para seus trechos e permitem copiar o endereço atual. A página Sobre ganhou uma linha do tempo com os cinco estudos. A 404 leva de volta ao início, ao arquivo e ao Nexly. A biografia cadastrada para cada membro aparece também na página individual.

A compilação de produção, o TypeScript e o lint direcionado passaram. A suíte do Chromium passou com 24 testes no prefixo /NexusTech/. Após o último ajuste visual no acervo, foram executadas novamente as quatro checagens de filtro e layout em 1440, 768 e 390 px. O axe não encontrou violações nas regras executadas.

[Busca no acervo](capturas/acervo-busca.jpg) · [Linha do tempo](capturas/sobre-linha-do-tempo.jpg) · [Índice no estudo de caso](capturas/estudo-indice.jpg) · [404 no celular](capturas/404-celular.jpg)
