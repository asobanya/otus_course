import 'dotenv/config';

export const config = {
    bookstore: {
        baseURL: process.env.URL,
        password: process.env.USER_PASSWORD
    }
};