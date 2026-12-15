import { test as base, expect } from '@playwright/test';
import { loadCredentials } from '../configs/environment.js';
import { login, applyAuthToLocalStorage } from '../helpers/auth.js';

export const test = base.extend({
  // Сессия учебного пользователя: user и token из ответа на вход через API.
  auth: async ({ request }, use) => {
    const auth = await login(request, loadCredentials());
    await use(auth);
  },

  authedPage: async ({ page, auth }, use) => {
    await applyAuthToLocalStorage(page, auth);
    await use(page);
  },
});

export { expect };
