import { BasePage } from './basePage.js';

export class CreateAdPage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('[data-marker="create-ad-form"]');
    this.titleInput = this.form.locator('[data-marker="title-input"]');
    this.descriptionInput = this.form.locator('[data-marker="description-input"]');
    this.priceInput = this.form.locator('[data-marker="price-input"]');
    this.photoInput = this.form.locator('[data-marker="photo-input"]');
    this.photoPreview = this.form.locator('[data-marker="new-photo-preview-0"]');
    this.quantityToggle = this.form.locator('[data-marker="quantity-toggle"]');
    this.quantityInput = this.form.locator('[data-marker="quantity-input"]');
    this.submitButton = this.form.locator('[data-marker="submit-button"]');
    this.titleError = this.form.locator('[data-marker="title-error"]');
    this.descriptionError = this.form.locator('[data-marker="description-error"]');
    this.priceError = this.form.locator('[data-marker="price-error"]');
    this.photoError = this.form.locator('[data-marker="photo-error"]');
    this.quantityError = this.form.locator('[data-marker="quantity-error"]');
  }

  async open() {
    await super.open('/advertisements/create');
  }

  async fill({ title, description, price, quantity, photo }) {
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.priceInput.fill(String(price));
    // Поле количества появляется только после включения «Несколько штук в наличии».
    await this.quantityToggle.click();
    await this.quantityInput.fill(String(quantity));
    // Сайт проверяет файл не мгновенно. Ждём превью, иначе форма уйдёт без фото.
    await this.photoInput.setInputFiles(photo);
    await this.photoPreview.waitFor();
  }

  async submit() {
    await this.submitButton.click();
  }

  // Отправляет форму и возвращает объявление из ответа сервера, чтобы тест сразу сохранил его ID.
  async publish() {
    const createResponse = this.page.waitForResponse(
      (res) => res.request().method() === 'POST' && res.url().endsWith('/api/v1/advertisement'),
    );
    await this.submit();
    const res = await createResponse;
    if (!res.ok()) throw new Error('Ошибка публикации объявления: ' + res.status());
    return res.json();
  }

  // Собирает запросы на создание объявления, которые отправляет страница.
  trackCreateRequests() {
    const requests = [];
    this.page.on('request', (request) => {
      if (request.method() === 'POST' && request.url().endsWith('/api/v1/advertisement')) {
        requests.push(request.url());
      }
    });
    return requests;
  }
}
