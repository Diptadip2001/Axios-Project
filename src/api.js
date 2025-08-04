// src/api.js
import axios from 'axios';

export const makeRequest = async (config) => {
  return await axios(config);
};