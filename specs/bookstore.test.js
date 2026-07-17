import { AccountService } from '../framework/services/accountService.js';
import { userFactory } from '../framework/fixtures/userFactory.js';
import { bookFactory } from '../framework/fixtures/bookFactory.js';
import { BookService } from '../framework/services/bookService.js';
import { allBooksTestData } from '../framework/fixtures/booksData.js';
import { config } from '../framework/config/config.js';

describe('Тестирование CRUD операций с книгами сервиса Bookstore', () => {
    let userId;
    let token;

    // Создание пользователя перед тестами
    beforeAll(async () => {
        const testUser = userFactory.generateUser();
        const createResponse = await AccountService.createUser(testUser);
        
        if (createResponse.status !== 201) {
            throw new Error('Не удалось создать пользователя для тестов!');
        }
        userId = createResponse.data.userID;

        const tokenResponse = await AccountService.generateToken(testUser);
        token = tokenResponse.data.token;
    });


    it('1. Создание (добавление) книги', async () => {

        const targetIsbn = config.bookstore.books.gitGuide;
        const payload = bookFactory.generateBook(userId, targetIsbn);

        const response = await BookService.addBook(payload, token);

        expect(response.status).toBe(201);
        expect(response.data.books[0].isbn).toBe(targetIsbn);
    });


    it('2. Обновление книги', async () => {

        const oldIsbn = config.bookstore.books.gitGuide;
        const newIsbn = config.bookstore.books.jsPatterns;

        const payload = { userId, isbn: newIsbn };
        const response = await BookService.updateBook(oldIsbn, payload, token);
        
        expect(response.status).toBe(200);
    });


    it.each(allBooksTestData)('3. Получение информации о книге: $expectedTitle', async ({ isbn, expectedTitle }) => {
        
        const response = await BookService.getBook(isbn);

        expect(response.status).toBe(200);
        expect(response.data.isbn).toBe(isbn);
        expect(response.data.title).toBe(expectedTitle);
    });


    it('4. Удаление книги', async () => {
    
        const targetIsbn = config.bookstore.books.jsPatterns;
        const payload = {
            userId: userId,
            isbn: targetIsbn
        };

        const response = await BookService.deleteBook(payload, token);

        expect(response.status).toBe(204);
    });

    // Удаление пользователя когда все тесты прошли
    afterAll(async () => {
        if (userId && token) {
            await AccountService.deleteUser(userId, token);
        }
    });
});

       
    

        