import type { Page } from 'playwright';

export class BookDetailsPage {
  constructor(private readonly page: Page) {}

  async getIsbn() {
    return this.page.locator('#ISBN-wrapper #userName-value').innerText();
  }

  async getTitle() {
    return this.page.locator('#title-wrapper #userName-value').innerText();
  }

  async getAuthor() {
    return this.page.locator('#author-wrapper #userName-value').innerText();
  }
}
