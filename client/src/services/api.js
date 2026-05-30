import axios from 'axios';

// 1. Create an absolute Axios instance pointing straight to your backend port
const API = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json',
    },
});

// 2. Add an interceptor to automatically attach the JWT token to every single request
API.interceptors.request.use(
    (config) => {
        // Retrieve the stored user profile from browser localStorage
        const profile = localStorage.getItem('expenseTrackerUser');
        if (profile) {
            const { token } = JSON.parse(profile);
            // Append the token using standard Bearer formatting
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 3. Centralized Auth Endpoints Grouping
export const authService = {
    register: async (userData) => {
        const response = await API.post('/auth/register', userData);
        if (response.data) {
            localStorage.setItem('expenseTrackerUser', JSON.stringify(response.data));
        }
        return response.data;
    },
    login: async (credentials) => {
        const response = await API.post('/auth/login', credentials);
        if (response.data) {
            localStorage.setItem('expenseTrackerUser', JSON.stringify(response.data));
        }
        return response.data;
    },
    logout: () => {
        localStorage.removeItem('expenseTrackerUser');
    },
    getCurrentUser: () => {
        const user = localStorage.getItem('expenseTrackerUser');
        return user ? JSON.parse(user) : null;
    }
};

// 4. Centralized Transaction Endpoints Grouping
export const transactionService = {
    getAll: async (filters = {}) => {
        const params = new URLSearchParams(filters).toString();
        const response = await API.get(`/transactions?${params}`);
        return response.data;
    },
    create: async (txData) => {
        const response = await API.post('/transactions', txData);
        return response.data;
    },
    update: async (id, txData) => {
        const response = await API.put(`/transactions/${id}`, txData);
        return response.data;
    },
    delete: async (id) => {
        const response = await API.delete(`/transactions/${id}`);
        return response.data;
    }
};

// 5. Centralized Budget Endpoints Grouping
export const budgetService = {
    getAll: async () => {
        const response = await API.get('/budgets');
        return response.data;
    },
    set: async (budgetData) => {
        const response = await API.post('/budgets', budgetData);
        return response.data;
    },
    delete: async (id) => {
        const response = await API.delete(`/budgets/${id}`);
        return response.data;
    }
};

// 6. Centralized Dashboard Analytics Endpoints Grouping
export const dashboardService = {
    getSummary: async () => {
        const response = await API.get('/dashboard/summary');
        return response.data;
    }
};

export default API;