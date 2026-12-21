import axios from 'axios';
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');

        if (token) {
            config.headers.Authorization =
                `Bearer ${token}`;
        }

        /*
         * IMPORTANT:
         * Do NOT force application/json here.
         *
         * Axios will automatically set the correct
         * multipart/form-data boundary when FormData
         * is used.
         */

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default api;
