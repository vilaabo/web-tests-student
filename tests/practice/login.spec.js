import { test, expect } from '../../fixtures/auth.fixture.js';
import { loadCredentials } from '../../configs/environment.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { RegistrationPage } from '../../pages/registrationPage.js';
import { createUserData } from '../../helpers/userData.js';

test('Пустая форма', async ({ page }) => {
  // Arrange
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  await mainPage.open();
  await mainPage.openLogin();

  // Act
  await loginPopup.submit();

  // Assert
  await expect(loginPopup.emailError).toHaveText('Email обязателен');
  await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});

test('Вход через API', async ({ authedPage }) => {
  // Arrange
  const { email } = loadCredentials();
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);

  // Act
  await mainPage.openProfile();

  // Assert
  await expect(authedPage).toHaveURL(/\/my\/profile$/);
  await expect(profilePage.email).toHaveText(email);
});

test('Регистрация', async ({ page }) => {
  // Arrange
  const user = createUserData();
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  const registrationPage = new RegistrationPage(page);
  const profilePage = new ProfilePage(page);
  await mainPage.open();
  await mainPage.openLogin();
  await loginPopup.openRegistration();

  // Act
  await registrationPage.fill(user);
  await registrationPage.submit();
  await mainPage.openProfile();

  // Assert
  await expect(page).toHaveURL(/\/my\/profile$/);
  await expect(profilePage.email).toHaveText(user.email);
});
