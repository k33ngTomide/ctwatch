import axios from 'axios';

const BASE_URL = process.env.EXPO_PUBLIC_OMDB_BASE_URL || 'http://www.omdbapi.com/';

// Create an instance to keep the BASE_URL centralized
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 15000, // 10 seconds timeout
});

export const fetchMovies = async (query: string, page: number = 1) => {
  const API_KEY = process.env.EXPO_PUBLIC_OMDB_API_KEY;

  try {
    
    const response = await api.get('', {
      params: {
        s: query,
        apikey: API_KEY,
        page: page,
      },
    });

    const data = response.data;
    if (data.Response === "False") {
       return []; 
    }
    return data.Search;
  } catch (error: any) {
    console.error("API Error:", error);
    throw error;
  }
};