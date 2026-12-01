import { existsSync } from 'node:fs';

// Локальный .env необязателен: гостевые тесты работают и без него.
const envFile = new URL('../.env', import.meta.url);
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

export const baseURL = process.env.BASE_URL || 'https://testboard.avito.com';

// Данные учебного аккаунта проверяются только при вызове,
// то есть когда тесту действительно нужен вход.
export function loadCredentials() {
  const email = process.env.E2E_USER_EMAIL;
  const password = process.env.E2E_USER_PASSWORD;

  if (!email || !password) {
    throw new Error(
      'Не заданы E2E_USER_EMAIL и E2E_USER_PASSWORD. Скопируйте .env.example в .env и укажите данные учебного аккаунта.',
    );
  }

  return { email, password };
}
