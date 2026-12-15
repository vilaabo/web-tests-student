// Карточка объявления. В каталоге и в избранном она размечена одинаково.
export class AdCard {
  constructor(card) {
    this.title = card.locator('[data-marker="ad-card-title"]');
    // Ссылка на объявление: в её href стоит ID.
    this.link = card.locator('a');
    this.favoriteButton = card.locator('[data-marker="favorite-button"]');
  }

  async open() {
    await this.title.click();
  }
}
