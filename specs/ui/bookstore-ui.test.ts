import { chromium } from 'playwright';
import type { Browser, BrowserContext, Page } from 'playwright';
import { BookStorePage } from '../../framework/pages/bookStorePage.js';
import { LoginPage } from '../../framework/pages/loginPage.js';
import { BookDetailsPage } from '../../framework/pages/bookDetailsPage.js';

const UI_TEST_TIMEOUT = 30000;

const TARGET_BOOK = {
  title: 'Git Pocket Guide',
  isbn: '9781449325862',
  author: 'Richard E. Silverman',
};

const ANOTHER_BOOK_TITLE = 'Learning JavaScript Design Patterns';

const INVALID_USER = {
  username: 'invalidUser',
  password: 'invalidPassword123!',
};

const NON_EXISTENT_BOOK = 'Book That Does Not Exist';

describe('UI тестирование Book Store', () => {
  let browser: Browser;
  let context: BrowserContext;
  let page: Page;

  let bookStorePage: BookStorePage;
  let loginPage: LoginPage;
  let bookDetailsPage: BookDetailsPage;

  beforeAll(async () => {
    browser = await chromium.launch({
      headless: true,
    });
  });

  beforeEach(async () => {
    context = await browser.newContext();
    page = await context.newPage();

    bookStorePage = new BookStorePage(page);
    loginPage = new LoginPage(page);
    bookDetailsPage = new BookDetailsPage(page);
  });

  afterEach(async () => {
    await context.close();
  });

  afterAll(async () => {
    await browser.close();
  });

  test(
    '1. Переход на страницу авторизации',
    async () => {
      await bookStorePage.open();

      await bookStorePage.openLogin();

      expect(page.url()).toContain('/login');
      expect(await loginPage.isUsernameVisible()).toBe(true);
      expect(await loginPage.isPasswordVisible()).toBe(true);
      expect(await loginPage.isLoginButtonVisible()).toBe(true);
    },
    UI_TEST_TIMEOUT,
  );

  test(
    '2. Ошибка авторизации с некорректными данными',
    async () => {
      await bookStorePage.open();

      await bookStorePage.openLogin();

      await loginPage.login(INVALID_USER.username, INVALID_USER.password);

      expect(page.url()).toContain('/login');
      expect(await loginPage.getErrorMessage()).toBe('Invalid username or password!');
    },
    UI_TEST_TIMEOUT,
  );

  test(
    '3. Поиск существующей книги',
    async () => {
      await bookStorePage.open();

      await bookStorePage.searchBook(TARGET_BOOK.title);

      expect(await bookStorePage.isBookVisible(TARGET_BOOK.title)).toBe(true);

      expect(await bookStorePage.isBookVisible(ANOTHER_BOOK_TITLE)).toBe(false);
    },
    UI_TEST_TIMEOUT,
  );

  test(
    '4. Поиск несуществующей книги',
    async () => {
      await bookStorePage.open();

      await bookStorePage.searchBook(NON_EXISTENT_BOOK);

      expect(await bookStorePage.isBookVisible(TARGET_BOOK.title)).toBe(false);

      expect(await bookStorePage.isBookVisible(ANOTHER_BOOK_TITLE)).toBe(false);
    },
    UI_TEST_TIMEOUT,
  );

  test(
    '5. Открытие карточки книги',
    async () => {
      await bookStorePage.open();

      await bookStorePage.openBook(TARGET_BOOK.title);

      expect(page.url()).toContain(TARGET_BOOK.isbn);

      expect(await bookDetailsPage.getIsbn()).toBe(TARGET_BOOK.isbn);
      expect(await bookDetailsPage.getTitle()).toBe(TARGET_BOOK.title);
      expect(await bookDetailsPage.getAuthor()).toBe(TARGET_BOOK.author);
    },
    UI_TEST_TIMEOUT,
  );
});
