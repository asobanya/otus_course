import request from 'supertest';

const BASE_URL = 'https://bookstore.demoqa.com';

describe('API-тесты Bookstore (Вариант 1)', () => {
  
    const randomNumber = Math.floor(Math.random() * 90000) + 10000;
    const validUsername = `user_${randomNumber}`;
    const validPassword = 'Password123!';
  
    it('Создание пользователя c ошибкой, логин уже используется', async () => {
      const duplicateNumber = Math.floor(Math.random() * 90000) + 10000;
      const duplicateUsername = `userName_${duplicateNumber}`;
      const password = 'Password123!';
    
      await request(BASE_URL)
        .post('/Account/v1/User')
        .send({ userName: duplicateUsername, password: password });
    
      const response = await request(BASE_URL)
        .post('/Account/v1/User')
        .set('Accept', 'application/json')
        .send({ userName: duplicateUsername, password: password });
    
      expect(response.status).toBe(406);
      expect(response.body.code).toBe('1204');
      expect(response.body.message).toBe('User exists!'); 
    });
  
    it('Создание пользователя c ошибкой, пароль не подходит', async () => {
      const response = await request(BASE_URL)
        .post('/Account/v1/User')
        .set('Accept', 'application/json')
        .send({
          userName: `fail_user_${randomNumber}`,
          password: '123' 
        });
  
      expect(response.status).toBe(400);
      expect(response.body.code).toBe('1300');
      expect(response.body.message).toContain('Passwords must have at least one non alphanumeric character');
    });
    
    it('Создание пользователя успешно', async () => {
      const response = await request(BASE_URL)
        .post('/Account/v1/User')
        .set('Accept', 'application/json')
        .send({
          userName: validUsername, 
          password: validPassword
        });
  
      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('userID');
      expect(response.body.username).toBe(validUsername);
    });
  
    it('Генерация токена c ошибкой', async () => {
      const response = await request(BASE_URL)
        .post('/Account/v1/GenerateToken')
        .set('Accept', 'application/json')
        .send({
          userName: `non_existent_user_${randomNumber}`, 
          password: 'Password123!'
        });
  
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('Failed');
      expect(response.body.result).toBe('User authorization failed.');
    });
  
    it('Генерация токена успешно', async () => {
      const response = await request(BASE_URL)
        .post('/Account/v1/GenerateToken')
        .set('Accept', 'application/json')
        .send({
          userName: validUsername, // Используем пользователя, успешно созданного в тесте выше
          password: validPassword
        });
  
      expect(response.status).toBe(200);
      expect(response.body.status).toBe('Success');
      expect(response.body).toHaveProperty('token');
      expect(response.body.result).toBe('User authorized successfully.');
    });
  
});