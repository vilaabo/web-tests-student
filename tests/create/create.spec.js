import { test, expect } from '../../fixtures/ads.fixture.js';
import { createAdData } from '../../helpers/adData.js';
import { MainPage } from '../../pages/mainPage.js';
import { CreateAdPage } from '../../pages/createAdPage.js';
import { MyAdsPage } from '../../pages/myAdsPage.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { AdPage } from '../../pages/adPage.js';
import { LoginPage } from '../../pages/loginPage.js';

test('Публикация объявления', async ({ authedPage, createdAdIds }) => {
  // Arrange
  const ad = createAdData();
  const mainPage = new MainPage(authedPage);
  const createAdPage = new CreateAdPage(authedPage);
  const myAdsPage = new MyAdsPage(authedPage);
  const catalogPage = new CatalogPage(authedPage);
  const adPage = new AdPage(authedPage);
  await createAdPage.open();
  await createAdPage.fill(ad);

  // Act
  const createdAd = await createAdPage.publish();
  createdAdIds.push(createdAd.id);

  // Assert: «Мои объявления» в профиле
  await expect(authedPage).toHaveURL(/\/my\/advertisements$/);
  await mainPage.openMyAds();
  await expect(myAdsPage.cardTitle(createdAd.id)).toHaveText(ad.title);

  // Assert: поиск в каталоге
  await catalogPage.open();
  await catalogPage.search(ad.title);
  await expect(catalogPage.cards).toHaveCount(1);
  await expect(catalogPage.card(createdAd.id).title).toHaveText(ad.title);

  // Assert: карточка объявления
  await catalogPage.card(createdAd.id).open();
  await expect(adPage.title).toHaveText(ad.title);
  await expect(adPage.description).toHaveText(ad.description);
  await expect(adPage.price).toHaveText(`${ad.price} ₽`);
  await expect(adPage.quantity).toHaveText(`В наличии ${ad.quantity} шт.`);
  await expect(adPage.photo).toBeVisible();
  await expect(adPage.photo, 'Фотография должна загрузиться').not.toHaveJSProperty('naturalWidth', 0);
});

test('Объявление без обязательных полей', async ({ authedPage }) => {
  // Arrange
  const createAdPage = new CreateAdPage(authedPage);
  await createAdPage.open();

  // Act
  await createAdPage.submit();

  // Assert
  await expect(createAdPage.titleError).toBeVisible();
  await expect(createAdPage.titleError).toHaveText('Введите название объявления');
  await expect(createAdPage.descriptionError).toBeVisible();
  await expect(createAdPage.descriptionError).toHaveText('Добавьте описание');
  await expect(createAdPage.photoError).toBeVisible();
  await expect(createAdPage.photoError).toHaveText('Загрузите хотя бы одну фотографию');
  await expect(authedPage).toHaveURL(/\/advertisements\/create$/);
  await expect(createAdPage.form).toBeVisible();
});

test('Цена выше максимальной', async ({ authedPage }) => {
  // Arrange
  const ad = createAdData();
  ad.price = 1000001;
  const createAdPage = new CreateAdPage(authedPage);
  const createRequests = createAdPage.trackCreateRequests();
  await createAdPage.open();
  await createAdPage.fill(ad);

  // Act
  await createAdPage.submit();

  // Assert
  await expect(createAdPage.priceError).toBeVisible();
  await expect(createAdPage.priceError).toHaveText('Цена не должна превышать 1 000 000 ₽');
  await expect(authedPage).toHaveURL(/\/advertisements\/create$/);
  await expect(createAdPage.titleInput).toHaveValue(ad.title);
  await expect(createAdPage.descriptionInput).toHaveValue(ad.description);
  await expect(createAdPage.priceInput).toHaveValue(String(ad.price));
  await expect(createAdPage.quantityInput).toHaveValue(String(ad.quantity));
  await expect(createAdPage.photoPreview).toBeVisible();
  expect(createRequests, 'Запрос на создание не должен отправляться').toEqual([]);
});

test('Количество выше максимального', async ({ authedPage }) => {
  // Arrange
  const ad = createAdData();
  ad.quantity = 101;
  const createAdPage = new CreateAdPage(authedPage);
  const createRequests = createAdPage.trackCreateRequests();
  await createAdPage.open();
  await createAdPage.fill(ad);

  // Act
  await createAdPage.submit();

  // Assert
  await expect(createAdPage.quantityError).toBeVisible();
  await expect(createAdPage.quantityError).toHaveText('Количество не должно превышать 100');
  await expect(authedPage).toHaveURL(/\/advertisements\/create$/);
  await expect(createAdPage.titleInput).toHaveValue(ad.title);
  await expect(createAdPage.descriptionInput).toHaveValue(ad.description);
  await expect(createAdPage.priceInput).toHaveValue(String(ad.price));
  await expect(createAdPage.quantityInput).toHaveValue(String(ad.quantity));
  await expect(createAdPage.photoPreview).toBeVisible();
  expect(createRequests, 'Запрос на создание не должен отправляться').toEqual([]);
});

test('Форма объявления недоступна гостю', async ({ page }) => {
  // Arrange
  const createAdPage = new CreateAdPage(page);
  const loginPage = new LoginPage(page);

  // Act
  await createAdPage.open();

  // Assert
  await expect(page).toHaveURL(/\/auth\/login$/);
  await expect(loginPage.title).toBeVisible();
  await expect(loginPage.title).toHaveText('Вход в аккаунт');
});
