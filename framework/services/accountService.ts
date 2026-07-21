import client from '../config/client.js';

export const AccountService = {
  createUser: async (payload: any) => {
    return await client.post('/Account/v1/User', payload);
  },

  generateToken: async (payload: any) => {
    return await client.post('/Account/v1/GenerateToken', payload);
  },

  getUserInfo: async (userId: string, token: string) => {
    return await client.get(`/Account/v1/User/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },

  deleteUser: async (userId: string, token: string) => {
    return await client.delete(`/Account/v1/User/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  },
};
