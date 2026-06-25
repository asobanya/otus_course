import client from '../config/client.js';

export const BookService = {

    addBook: async (payload, token) => {
        return await client.post('/BookStore/v1/Books', payload, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    },


    updateBook: async (isbn, payload, token) => {
        return await client.put(`/BookStore/v1/Books/${isbn}`, payload, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
    },


    getBook: async (isbn) => {
        return await client.get(`/BookStore/v1/Book?ISBN=${isbn}`);
    },


    deleteBook: async (payload, token) => {
        return await client.delete('/BookStore/v1/Book', {
            headers: { 'Authorization': `Bearer ${token}` },
            data: payload 
        });
    }
};