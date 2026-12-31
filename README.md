# Visual Regression Lab

Laboratório de testes de regressão visual com React, Playwright e GitHub Actions. Compara a página, pixel a pixel, com imagens de referência no Chromium, no Firefox e no WebKit.

## Exemplo de falha

Alguém troca a cor do botão de azul para verde. O teste falha com 3.211 pixels diferentes e gera três imagens:

| Referência | Atual | Diferença |
| --- | --- | --- |
| ![Painel com botão azul](docs/expected.png) | ![Painel com botão verde](docs/actual.png) | ![Botão destacado em vermelho](docs/diff.png) |

## Como rodar

Requisitos: Docker e Node.js 22.

```bash
npm ci
npm run test:docker    # compara com as referências
npm run test:update    # regrava as referências depois de uma mudança intencional
npx playwright show-report
```

As referências vêm sempre do contêiner `mcr.microsoft.com/playwright:v1.58.2-jammy`, porque cada sistema operacional desenha fontes de um jeito. Rodar `npm test` direto no Windows ou no macOS vai acusar diferenças que não são regressões.

> A versão da imagem em `compose.yml` precisa ser igual à do `@playwright/test` em `package.json`. Atualize as duas juntas e regrave as referências.

## O que é testado

| Cenário | O que protege |
| --- | --- |
| Dashboard em desktop (1280×720) | Layout geral |
| Dashboard em celular (375×667) | Layout em tela estreita |
| Botão com foco | Indicação de foco para quem usa teclado |
| Cor, espaçamento e texto alterados de propósito | O próprio teste: ele precisa **falhar** nesses casos |

## Decisões

- **Limite de 50 pixels, não de 2%.** A versão anterior aceitava 2% da página, cerca de 18 mil pixels. Com esse limite, o botão verde do exemplo passava nos três navegadores.
- **Máscara só no que muda.** Hora e ID da sessão ficam cobertos; o resto da página é comparado.

## Integração contínua

O GitHub Actions roda lint, build e os testes visuais no mesmo contêiner, e guarda o relatório com as imagens.
