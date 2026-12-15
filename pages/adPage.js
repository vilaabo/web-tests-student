import { BasePage } from './basePage.js';

export class AdPage extends BasePage {
  constructor(page) {
    super(page);
    this.container = page.locator('[data-marker="ad-detail-page"]');
    this.title = this.container.locator('[data-marker="ad-title"]');
    this.description = this.container.locator('[data-marker="ad-description"]');
    this.price = this.container.locator('[data-marker="ad-price"]');
    this.quantity = this.container.locator('[data-marker="ad-quantity"]');
    this.photo = this.container.locator('img');
  }
}
