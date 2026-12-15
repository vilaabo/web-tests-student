export class BasePage {
  constructor(page) {
    this.page = page;
  }

  // Относительный путь работает, потому что use.baseURL задан в playwright.config.js.
  async open(path = '/') {
    await this.page.goto(path);
  }

  async reload() {
    await this.page.reload();
  }
}
