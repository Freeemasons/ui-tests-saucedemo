import { test, expect } from '../../fixtures';

test.describe('Auth API', () => {
  test.skip('login with valid credentials returns token', async ({ authClient, users }) => {
    const response = await authClient.login({
      username: users.standard.username,
      password: users.standard.password,
    });

    console.log(JSON.stringify(response, null, 2));
    // expect(response.token).toBeTruthy();


  });
});