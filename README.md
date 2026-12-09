# NexusTech — Portfólio acadêmico

<p align="center">
  <img src="public/media/social.jpg" alt="NexusTech, da bancada à apresentação do Nexly no SENAI" width="780">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-111111?style=for-the-badge&logo=nextdotjs" alt="Next.js 16">
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/GitHub%20Pages-181717?style=for-the-badge&logo=github" alt="GitHub Pages">
  <br>
  <a href="https://breno-j-oliveira.github.io/NexusTech/">Acessar o portfólio</a> ·
  <a href="https://breno-j-oliveira.github.io/NexusTech/projetos/">Ver os projetos</a> ·
  <a href="https://breno-j-oliveira.github.io/NexusTech/equipe/">Conhecer a equipe</a>
</p>

---

## O que é a NexusTech?

A **NexusTech** surgiu das amizades construídas durante dois anos no curso Técnico em Desenvolvimento de Sistemas do SENAI. A equipe criou uma empresa fictícia como contexto para os trabalhos do curso. Os projetos foram da bancada com Arduino a um sistema que conecta agenda, atendimento, vendas e estoque.

**Breno J. Oliveira desenvolveu este portfólio** para reunir os projetos, explicar as decisões técnicas e dar visibilidade às pessoas que participaram de cada entrega.

## O que o portfólio entrega?

- **Cinco estudos de caso** com contexto, fluxo de uso, imagens, decisões técnicas e código-fonte.
- **Acervo pesquisável** por projeto ou tecnologia, com filtros que ficam no endereço da página.
- **Sete perfis da equipe** com retratos, biografias, projetos relacionados e redes confirmadas.
- **Galeria do SENAI** com registros da turma, da escola e da apresentação do Nexly.
- **Abertura animada** com controles para pular ou rever e respeito à preferência por movimento reduzido.

## Projetos

| Projeto | O que a equipe desenvolveu | Código |
| --- | --- | --- |
| [Nexly](https://breno-j-oliveira.github.io/NexusTech/projetos/nexly/) | TCC de 2026. Sistema de gestão para pequenos negócios que conecta agenda, atendimentos, vendas e a baixa de insumos. | [GitHub](https://github.com/Breno-J-Oliveira/Nexly) |
| [KEEPER](https://breno-j-oliveira.github.io/NexusTech/projetos/keeper/) | Protótipo de controle de acesso com telas de portaria e administração. | [GitHub](https://github.com/Breno-J-Oliveira/KEEPER) |
| [NexusAuth](https://breno-j-oliveira.github.io/NexusTech/projetos/nexusauth/) | Projeto individual de Breno. Serviço de autenticação para usar a mesma conta em diferentes aplicações. | [GitHub](https://github.com/Breno-J-Oliveira/NexusAuth) |
| [Bank 24 Horas](https://breno-j-oliveira.github.io/NexusTech/projetos/bank24horas/) | Simulador bancário com carteira, operações e extrato. | [GitHub](https://github.com/Breno-J-Oliveira/Bank24Horas) |
| [Semáforo Inteligente](https://breno-j-oliveira.github.io/NexusTech/projetos/arduino/) | Maquete de cruzamento com Arduino, sensor de veículos e botão de travessia. | [GitHub](https://github.com/Breno-J-Oliveira/_projetos-arduino) |

## Equipe e créditos

| Integrante | Participação nos projetos | Redes |
| --- | --- | --- |
| [Breno J. Oliveira](https://breno-j-oliveira.github.io/NexusTech/equipe/breno/) | Portfólio NexusTech, desenvolvimento e prototipação no Nexly, desenvolvimento no KEEPER, autoria do NexusAuth, Product Owner no Bank 24 Horas e coautoria no Semáforo. | [LinkedIn](https://www.linkedin.com/in/brenojoliveira/) · [GitHub](https://github.com/Breno-J-Oliveira) |
| [Felipe Bertaco](https://breno-j-oliveira.github.io/NexusTech/equipe/felipe/) | Desenvolvimento no Nexly e prototipação das telas e da identidade visual do KEEPER. | [LinkedIn](https://www.linkedin.com/in/felipe-bertaco-a2643b352/) · [GitHub](https://github.com/Bertaaco) |
| [Gustavo Barreto](https://breno-j-oliveira.github.io/NexusTech/equipe/gustavo/) | Desenvolvimento e prototipação no Nexly, interfaces no KEEPER, desenvolvimento no Bank 24 Horas e coautoria no Semáforo. | [LinkedIn](https://www.linkedin.com/in/gustavo-barreto-913b40403/) · [GitHub](https://github.com/gustavohbarreto6-bit) |
| [Jean Ediler Silva](https://breno-j-oliveira.github.io/NexusTech/equipe/jean/) | Coautoria no Semáforo Inteligente com Arduino. | [LinkedIn](https://www.linkedin.com/in/jean-ediler-silva-5843a1244/) |
| [Mariana Nascimento](https://breno-j-oliveira.github.io/NexusTech/equipe/mariana/) | Desenvolvimento no Nexly e no Bank 24 Horas e Scrum Master no KEEPER. | [LinkedIn](https://www.linkedin.com/in/mariana-nascimento-954440352/) · [GitHub](https://github.com/Marinsc13) |
| [Nicolas Tukaze](https://breno-j-oliveira.github.io/NexusTech/equipe/nicolas/) | Scrum Master no Nexly, apresentações e padronização visual no KEEPER, desenvolvimento no Bank 24 Horas e coautoria no Semáforo. | [Perfil no portfólio](https://breno-j-oliveira.github.io/NexusTech/equipe/nicolas/) |
| [Vinícius Vila](https://breno-j-oliveira.github.io/NexusTech/equipe/vinicius/) | Product Owner no Nexly e no KEEPER, Scrum Master no Bank 24 Horas e coautoria no Semáforo. | [LinkedIn](https://www.linkedin.com/in/vinicius-vila-nova/) · [GitHub](https://github.com/ViniVila) |

Consulte as [fontes e os créditos](docs/fontes-e-creditos.md) para ver a origem das atribuições e das imagens.

## Arquitetura

```text
src/content/       Projetos, equipe, créditos e galeria
src/app/           Home, estudos de caso, perfis e páginas institucionais
src/components/    Navegação, abertura, acervo e componentes dos cases
public/media/      Retratos, fotos, capturas e capas sociais
tests/            Fluxos de navegação e acessibilidade
out/              Exportação estática para o GitHub Pages
```

| Camada | Tecnologia |
| --- | --- |
| Interface | Next.js App Router, React e TypeScript |
| Estilos e movimento | CSS, Manrope local, Motion e Canvas |
| Verificação | ESLint, TypeScript, Playwright e axe |
| Publicação | GitHub Actions e GitHub Pages |

O Next.js gera as páginas com base nos dados do acervo. Os componentes interativos cuidam da abertura, dos filtros e da navegação entre projetos. O resultado é um site estático que o GitHub Pages serve sob o caminho `/NexusTech/`.

## Rodar localmente

Use Node.js 22 ou superior. A CI usa Node.js 24.

```sh
npm ci
npm run dev
```

Abra [localhost:3000](http://localhost:3000/).

## Verificação e publicação

```sh
npm run lint
npm run typecheck
npm run build
npx playwright install chromium
npm run test:smoke
```

Para conferir a exportação com o prefixo de produção, defina `NEXT_PUBLIC_SITE_URL` como `https://breno-j-oliveira.github.io/NexusTech` no ambiente, recompile e execute `npm run preview`. Abra [localhost:4173/NexusTech/](http://127.0.0.1:4173/NexusTech/).

O workflow [Verificação](.github/workflows/ci.yml) testa a exportação na raiz e com o prefixo do GitHub Pages. O workflow [Publicar no GitHub Pages](.github/workflows/pages.yml) é acionado manualmente e publica a saída de `out/`.

- [Fontes e créditos](docs/fontes-e-creditos.md)
- [Evolução do design](docs/redesign.md)
- [Rascunho para o LinkedIn](docs/linkedin.md)
