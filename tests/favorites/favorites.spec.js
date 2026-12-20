import { test, expect } from '../../fixtures/ads.fixture.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('Пустое избранное', async ({ page }) => {
  // Arrange
  const favoritesPage = new FavoritesPage(page);

  // Act
  await favoritesPage.open();

  // Assert
  await expect(favoritesPage.title).toBeVisible();
  await expect(favoritesPage.title).toHaveText('Избранное');
  await expect(favoritesPage.emptyMessage).toBeVisible();
  await expect(favoritesPage.emptyMessage).toHaveText('В избранном пока пусто');
  await expect(favoritesPage.cards).toHaveCount(0);
});

test('Добавление в избранное из каталога', async ({ page, createAd }) => {
  // Arrange
  const ad = await createAd();
  const catalogPage = new CatalogPage(page);
  const favoritesPage = new FavoritesPage(page);
  await catalogPage.open();

  // Act
  await catalogPage.addToFavorites(ad);

  // Assert
  await expect(catalogPage.card(ad.id).favoriteButton).toHaveAttribute('aria-pressed', 'true');
  await favoritesPage.open();
  await expect(favoritesPage.cards).toHaveCount(1);
  await expect(favoritesPage.firstCard.title).toHaveText(ad.title);
  await expect(favoritesPage.firstCard.link).toHaveAttribute('href', `/advertisements/${ad.id}`);
});

test('Избранное сохраняется после обновления страницы', async ({ page, createAd }) => {
  // Arrange
  const ad = await createAd();
  const catalogPage = new CatalogPage(page);
  const favoritesPage = new FavoritesPage(page);
  await catalogPage.open();
  await catalogPage.addToFavorites(ad);
  await favoritesPage.open();
  await expect(favoritesPage.cards).toHaveCount(1);

  // Act
  await favoritesPage.reload();

  // Assert
  await expect(favoritesPage.card(ad.id).title).toHaveText(ad.title);
  await expect(favoritesPage.card(ad.id).favoriteButton).toHaveAttribute('aria-pressed', 'true');
});

test('Удаление из избранного', async ({ page, createAd }) => {
  // Arrange
  const ad = await createAd();
  const catalogPage = new CatalogPage(page);
  const favoritesPage = new FavoritesPage(page);
  await catalogPage.open();
  await catalogPage.addToFavorites(ad);
  await favoritesPage.open();

  // Act
  await favoritesPage.removeFromFavorites(ad);

  // Assert
  await expect(favoritesPage.cards).toHaveCount(0);
  await expect(favoritesPage.emptyMessage).toBeVisible();
  await expect(favoritesPage.emptyMessage).toHaveText('В избранном пока пусто');
  await catalogPage.open();
  await catalogPage.search(ad.title);
  await expect(catalogPage.card(ad.id).favoriteButton).toHaveAttribute('aria-pressed', 'false');
});

test('Поиск в избранном без совпадений', async ({ page, createAd }) => {
  // Arrange
  const firstAd = await createAd();
  const secondAd = await createAd();
  const catalogPage = new CatalogPage(page);
  const favoritesPage = new FavoritesPage(page);
  await catalogPage.open();
  await catalogPage.addToFavorites(firstAd);
  await catalogPage.addToFavorites(secondAd);
  await favoritesPage.open();
  await expect(favoritesPage.cards).toHaveCount(2);

  // Act
  await favoritesPage.search('самокат');

  // Assert
  await expect(favoritesPage.cards).toHaveCount(0);
  await expect(favoritesPage.emptyMessage).toBeVisible();
  await expect(favoritesPage.emptyMessage).toHaveText('В избранном пока пусто');

  // Act
  await favoritesPage.clearSearch();

  // Assert
  await expect(favoritesPage.card(firstAd.id).title).toHaveText(firstAd.title);
  await expect(favoritesPage.card(secondAd.id).title).toHaveText(secondAd.title);
  await expect(favoritesPage.card(firstAd.id).favoriteButton).toHaveAttribute('aria-pressed', 'true');
  await expect(favoritesPage.card(secondAd.id).favoriteButton).toHaveAttribute('aria-pressed', 'true');
});
