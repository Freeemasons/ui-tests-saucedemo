import { test as base, APIRequestContext } from '@playwright/test';
import { ApiClient } from '../helpers/api-client';
import { users } from './users';

export interface AuthFixtures {
  authClient: ApiClient;
  users: typeof users;
}

export const test = base.extend<AuthFixtures>({
  authClient: async ({ request }, use) => {
    const client = new ApiClient(request as APIRequestContext);
    await use(client);
  },
  users: async ({}, use) => {
    await use(users);
  },
});

export { expect } from '@playwright/test';