import { BasePage } from './basePage.js';

export class MyAdsPage extends BasePage {
  constructor(page) {
    super(page);
    this.cards = page.locator('[data-marker="my-ad-card"]');
  }

  cardTitle(id) {
    return this.cards
      .filter({ has: this.page.locator(`a[href="/advertisements/${id}"]`) })
      .locator('[data-marker="my-ad-card-title"]');
  }
}
