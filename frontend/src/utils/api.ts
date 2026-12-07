import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';

const BACKEND_URL = (
  Constants.expoConfig?.extra?.backendUrl || process.env.EXPO_PUBLIC_BACKEND_URL || ''
).replace(/\/+$/, '');

if (!BACKEND_URL) {
  // Sans URL, toutes les requetes partaient vers "undefined/api" et echouaient sans explication
  console.error(
    "[TimeSwap] EXPO_PUBLIC_BACKEND_URL n'est pas defini. " +
      'Copiez frontend/.env.example vers frontend/.env et renseignez l\'adresse du backend.'
  );
}

const api = axios.create({
  baseURL: `${BACKEND_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
