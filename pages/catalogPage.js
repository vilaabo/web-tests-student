import { BasePage } from './basePage.js';
import { AdCard } from '../components/adCard.js';

export class CatalogPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('[data-marker="search-input"]');
    this.cards = page.locator('[data-marker="advertisement-card"]');
  }

  // Поиск срабатывает сам через полсекунды после ввода.
  // Ждём ответ сервера, чтобы дальше работать с выдачей, а не со старым списком.
  // Страница приходит с сервера уже нарисованной, а поиск начинает работать чуть позже.
  // Если текст введён раньше, запрос не уйдёт, поэтому вводим его заново.
  async search(text) {
    const isSearchResponse = (res) => {
      const url = new URL(res.url());
      return url.pathname.endsWith('/api/v1/advertisements') && url.searchParams.get('search') === text;
    };

    for (let attempt = 1; attempt <= 3; attempt++) {
      const searchResponse = this.page
        .waitForResponse(isSearchResponse, { timeout: 3_000 })
        .catch(() => null);
      await this.searchInput.clear();
      await this.searchInput.fill(text);
      if (await searchResponse) return;
    }
    throw new Error('Поиск в каталоге не отправил запрос: ' + text);
  }

  // ID объявления на карточке есть только в ссылке, поэтому ищем карточку по ней.
  card(id) {
    const card = this.cards.filter({ has: this.page.locator(`a[href="/advertisements/${id}"]`) });
    return new AdCard(card);
  }

  async addToFavorites(ad) {
    await this.search(ad.title);
    await this.card(ad.id).favoriteButton.click();
  }
}
