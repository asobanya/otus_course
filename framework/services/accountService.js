import client from '../config/client.js';

export const AccountService = {

    createUser: async (payload) => {
        return await client.post('/Account/v1/User', payload);
    },

    
    generateToken: async (payload) => {
        return await client.post('/Account/v1/GenerateToken', payload);
    },


    getUserInfo: async (userId, token) => {
        return await client.get(`/Account/v1/User/${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    },


    deleteUser: async (userId, token) => {
        return await client.delete(`/Account/v1/User/${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
    }
};