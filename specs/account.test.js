import { AccountService } from '../framework/services/accountService.js';
import { userFactory } from '../framework/fixtures/userFactory.js';

describe('Тестирование аккаунтов сервиса Bookstore', () => {
    let testUser;
    let userId;
    let token;

    //Создание пользователя перед всеми тестами
    beforeAll(async () => {
        testUser = userFactory.generateUser();
        const createResponse = await AccountService.createUser(testUser);
        
        if (createResponse.status !== 201) {
            throw new Error('Не удалось создать пользователя для тестов!');
        }
        userId = createResponse.data.userID;
    });

    // Удаление пользователя когда все тесты прошли
    afterAll(async () => {
        if (userId && token) {
            await AccountService.deleteUser(userId, token);
        }
    });

    // ТЕСТ 1: Авторизация
    it('1. Успешная авторизация', async () => {
        const tokenResponse = await AccountService.generateToken(testUser);
        
        expect(tokenResponse.status).toBe(200);
        expect(tokenResponse.data.status).toBe('Success');
        
        token = tokenResponse.data.token;
        expect(token).toBeTruthy();
    });

    // ТЕСТ 2: Получение информации о пользователе
    it('2. Успешное получение информации о пользователе', async () => {
        expect(token).toBeTruthy();

        const infoResponse = await AccountService.getUserInfo(userId, token);
        
        expect(infoResponse.status).toBe(200);
        expect(infoResponse.data.username).toBe(testUser.userName);
    });

    // ТЕСТ 3: Удаление пользователя
    it('3. Успешное удаление пользователя', async () => {
        expect(token).toBeTruthy();

        const deleteResponse = await AccountService.deleteUser(userId, token);
        
        expect(deleteResponse.status).toBe(204);

        const checkDeletedResponse = await AccountService.getUserInfo(userId, token);
        expect(checkDeletedResponse.status).toBe(401);
    });
});