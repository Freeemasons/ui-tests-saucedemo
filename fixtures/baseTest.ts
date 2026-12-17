import { test as baseTest } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { getCredentials, UserKey } from './users';

type LoginFixtures = {
  loginPage: LoginPage;
  loginAs: (user: UserKey) => Promise<void>;
};

export const test = baseTest.extend<LoginFixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  loginAs: async ({ loginPage }, use) => {
    const loginAs = async (user: UserKey) => {
      const { username, password } = getCredentials(user);
      await loginPage.goto();
      await loginPage.login(username, password);
    };
    await use(loginAs);
  },
});

export const expect = test.expect;
