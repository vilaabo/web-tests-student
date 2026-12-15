// Карточка объявления. В каталоге и в избранном она размечена одинаково.
export class AdCard {
  constructor(card) {
    this.title = card.locator('[data-marker="ad-card-title"]');
    this.favoriteButton = card.locator('[data-marker="favorite-button"]');
  }

  async open() {
    await this.title.click();
  }
}
