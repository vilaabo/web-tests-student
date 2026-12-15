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
  async search(text) {
    const searchResponse = this.page.waitForResponse(
      (res) => res.url().includes('/api/v1/advertisements') && res.url().includes('search='),
    );
    await this.searchInput.fill(text);
    await searchResponse;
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
