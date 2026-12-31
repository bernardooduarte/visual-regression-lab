import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Uma referência por navegador, sempre gerada no contêiner Linux (npm run test:docker).
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{arg}{ext}',
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  expect: {
    // Limite em pixels, não em proporção: 2% da página são 18 mil pixels, mais que o botão inteiro.
    toHaveScreenshot: { maxDiffPixels: 50, animations: 'disabled' },
  },
  use: {
    baseURL: 'http://localhost:5173',
    viewport: { width: 1280, height: 720 },
    locale: 'pt-BR',
    timezoneId: 'UTC',
    colorScheme: 'light',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    reuseExistingServer: !process.env.CI,
  },
});
