import axios from "axios";

export const API_BASE_URL = "https://api.themoviedb.org/3";
export const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";
export const FALLBACK_IMAGE = "https://placehold.co/200x300";

const API_KEY = import.meta.env.VITE_APP_TMDB_TOKEN;

export const fetchDataFromApi = async (url, params) => {
    try {
        const { data } = await axios.get(`${API_BASE_URL}${url}`, {
            params: {
                ...params,
                api_key: API_KEY,
            },
        });
        return data;
    } catch (err) {
        console.error("API Error:", err);
        return null;
    }
};