import { faker } from '@faker-js/faker';
import { config } from '../config/config.js';

export const userFactory = {
    generateUser() {
        return {
            userName: faker.internet.username(),
            password: config.bookstore.password
        };
    }
};