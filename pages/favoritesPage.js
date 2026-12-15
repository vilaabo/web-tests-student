import { BasePage } from './basePage.js';
import { AdCard } from '../components/adCard.js';

export class FavoritesPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('[data-marker="favorites-title"]');
    // У сообщения о пустом списке нет data-marker. Это единственный h3 без маркера:
    // остальные h3 на странице — названия карточек.
    this.emptyMessage = page.locator('main h3:not([data-marker])');
    this.searchInput = page.locator('[data-marker="favorites-search"]');
    this.cards = page.locator('[data-marker="advertisement-card"]');
    this.firstCard = new AdCard(this.cards.first());
  }

  async open() {
    await super.open('/favorites');
  }

  async removeFromFavorites(ad) {
    await this.card(ad.id).favoriteButton.click();
  }

  async search(text) {
    await this.searchInput.fill(text);
  }

  async clearSearch() {
    await this.searchInput.clear();
  }

  card(id) {
    const card = this.cards.filter({ has: this.page.locator(`a[href="/advertisements/${id}"]`) });
    return new AdCard(card);
  }
}
