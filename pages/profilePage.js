import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    // У email в профиле нет data-marker: берём значение,
    // которое стоит сразу после подписи «Email:», а не любой текст на странице.
    this.emailLabel = page.getByText('Email:', { exact: true });
    this.email = this.emailLabel.locator('xpath=following-sibling::span[1]');
  }
}
