// import { Page, Locator } from '@playwright/test';
//
// export class LoginPage {
//   readonly usernameInput: Locator;
//   readonly passwordInput: Locator;
//   readonly loginButton: Locator;
//   readonly errorMessage: Locator;
//
//   constructor(private page: Page) {
//     this.usernameInput = page.getByPlaceholder('Username');
//     this.passwordInput = page.getByPlaceholder('Password');
//     this.loginButton = page.getByRole('button', { name: 'Login' });
//     this.errorMessage = page.getByTestId('error');
//   }
//
//   async goto() {
//     await this.page.goto('/');
//   }
//
//   async login(username: string, password: string) {
//     await this.usernameInput.fill(username);
//     await this.passwordInput.fill(password);
//     await this.loginButton.click();
//   }
//
//   async expectError(text: string) {
//     await this.errorMessage.waitFor();
//     const actual = await this.errorMessage.textContent();
//     if (!actual?.includes(text)) {
//       throw new Error(`Ожидалась ошибка "${text}", получена: "${actual}"`);
//     }
//   }
// }

import { Page, Locator } from '@playwright/test';

export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.getByTestId('error');
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async clearForm() {
    await this.usernameInput.fill('');
    await this.passwordInput.fill('');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

    async expectError(text: string) {
    await this.errorMessage.waitFor();
    const actual = await this.errorMessage.textContent();
    if (!actual?.includes(text)) {
      throw new Error(`Ожидалась ошибка "${text}", получена: "${actual}"`);
    }
  }
}