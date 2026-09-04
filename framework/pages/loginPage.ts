import type { Page } from 'playwright';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async login(username: string, password: string) {
    await this.page.locator('#userName').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#login').click();
  }

  async isUsernameVisible() {
    return this.page.locator('#userName').isVisible();
  }

  async isPasswordVisible() {
    return this.page.locator('#password').isVisible();
  }

  async isLoginButtonVisible() {
    return this.page.locator('#login').isVisible();
  }

  async getErrorMessage() {
    const errorMessage = this.page.locator('#name');

    await errorMessage.waitFor({ state: 'visible' });

    return errorMessage.innerText();
  }
}
