import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { users } from '../fixtures/users';

test.describe('Авторизация', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.goto();
    await login.clearForm();
  });

  test('TC-01 успешная авторизация', async ({ page }) => {
    await login.login(
      users.standard.username,
      users.standard.password
    );
    await expect(page).toHaveURL(/inventory\.html/, { timeout: 30_000 });

    // await page.pause();
  });
});