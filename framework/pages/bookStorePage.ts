import type { Page } from 'playwright';

const BOOK_STORE_URL = 'https://demoqa.com/books';

export class BookStorePage {
  constructor(private readonly page: Page) {}

  async open() {
    await this.page.goto(BOOK_STORE_URL);
  }

  async searchBook(query: string) {
    await this.page.locator('#searchBox').fill(query);
  }

  async openBook(title: string) {
    await this.page.getByRole('link', { name: title, exact: true }).click();
  }

  async openLogin() {
    await this.page.locator('#login').click();
  }

  async isBookVisible(title: string) {
    return this.page.getByRole('link', { name: title, exact: true }).isVisible();
  }
}
