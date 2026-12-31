import { test, expect, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Painel de Controle' })).toBeVisible();
});

// Hora e ID mudam a cada execução; a máscara cobre só esses dois textos.
const mask = (page: Page) => [
  page.getByTestId('dynamic-time'),
  page.getByTestId('dynamic-id'),
];

test.describe('Regressão visual', () => {
  test('dashboard em desktop', async ({ page }) => {
    await expect(page).toHaveScreenshot('dashboard-page.png', { fullPage: true, mask: mask(page) });
  });

  test('dashboard em celular', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page).toHaveScreenshot('dashboard-mobile.png', { fullPage: true, mask: mask(page) });
  });

  test('foco do teclado no botão', async ({ page }) => {
    const botao = page.getByRole('button', { name: 'Confirmar' });
    // O WebKit só leva o Tab a botões se o sistema permitir, por isso o foco direto.
    await botao.focus();
    await expect(page.locator('.card')).toHaveScreenshot('card-botao-focado.png', { mask: mask(page) });
  });
});

test.describe('O teste percebe mudanças reais', () => {
  const alteracoes = {
    'cor do botão': 'button { background-color: green !important; }',
    'espaçamento do cartão': '.card { padding: 14px !important; }',
    'texto oculto': 'h3 { visibility: hidden; }',
  };

  for (const [nome, css] of Object.entries(alteracoes)) {
    test(nome, async ({ page }) => {
      test.skip(test.info().config.updateSnapshots === 'all', 'não gera imagem de referência');
      await page.addStyleTag({ content: css });
      await expect(page).not.toHaveScreenshot('dashboard-page.png', {
        fullPage: true,
        mask: mask(page),
      });
    });
  }
});
