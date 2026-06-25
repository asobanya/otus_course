import 'dotenv/config';

export const config = {
    bookstore: {
        baseURL: process.env.URL,
        password: process.env.USER_PASSWORD,

        books: {
            gitGuide: '9781449325862',
            jsPatterns: '9781449331818'
        }
    }
};