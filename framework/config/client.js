import axios from 'axios';
import { config } from './config.js'; 

const client = axios.create({
    baseURL: config.bookstore.baseURL, 
    validateStatus: () => true         
});

export default client;