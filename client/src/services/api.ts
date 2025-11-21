import API_BASE_URL from '../config/api';

// Get auth token from localStorage
const getToken = (): string | null => {
  return localStorage.getItem('token');
};

// Set auth token in localStorage
export const setToken = (token: string): void => {
  localStorage.setItem('token', token);
};

// Remove auth token from localStorage
export const removeToken = (): void => {
  localStorage.removeItem('token');
};

// Generic API request function
const apiRequest = async (
  endpoint: string,
  options: RequestInit = {}
): Promise<any> => {
  const token = getToken();
  const url = `${API_BASE_URL}${endpoint}`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// User API
export const userAPI = {
  register: async (userData: {
    name: string;
    email: string;
    password: string;
    address: {
      street: string;
      city: string;
      state: string;
      zipCode: string;
      phoneNumber: string;
    };
  }) => {
    const response = await apiRequest('/users/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
    if (response.data?.token) {
      setToken(response.data.token);
    }
    return response;
  },

  login: async (email: string, password: string) => {
    const response = await apiRequest('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (response.data?.token) {
      setToken(response.data.token);
    }
    return response;
  },

  getProfile: async () => {
    return apiRequest('/users/profile', { method: 'GET' });
  },

  updateProfile: async (userData: { name?: string; address?: any }) => {
    return apiRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },
};

// Food API
export const foodAPI = {
  getAll: async (params?: { category?: string; sort?: string; search?: string }) => {
    const queryParams = new URLSearchParams();
    if (params?.category) queryParams.append('category', params.category);
    if (params?.sort) queryParams.append('sort', params.sort);
    if (params?.search) queryParams.append('search', params.search);

    const queryString = queryParams.toString();
    const endpoint = `/foods${queryString ? `?${queryString}` : ''}`;
    return apiRequest(endpoint, { method: 'GET' });
  },

  getById: async (id: string) => {
    return apiRequest(`/foods/${id}`, { method: 'GET' });
  },
};

// Cart API
export const cartAPI = {
  get: async () => {
    return apiRequest('/cart', { method: 'GET' });
  },

  addItem: async (foodId: string, quantity: number = 1) => {
    return apiRequest('/cart', {
      method: 'POST',
      body: JSON.stringify({ foodId, quantity }),
    });
  },

  updateItem: async (itemId: string, quantity: number) => {
    return apiRequest(`/cart/${itemId}`, {
      method: 'PUT',
      body: JSON.stringify({ quantity }),
    });
  },

  removeItem: async (itemId: string) => {
    return apiRequest(`/cart/${itemId}`, { method: 'DELETE' });
  },

  clear: async () => {
    return apiRequest('/cart', { method: 'DELETE' });
  },
};

// Order API
export const orderAPI = {
  create: async (orderData: {
    deliveryAddress: any;
    paymentMethod?: string;
    paymentId?: string;
  }) => {
    return apiRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(orderData),
    });
  },

  getAll: async () => {
    return apiRequest('/orders', { method: 'GET' });
  },

  getById: async (id: string) => {
    return apiRequest(`/orders/${id}`, { method: 'GET' });
  },
};

// Delivery Fee API
export const deliveryFeeAPI = {
  get: async () => {
    return apiRequest('/delivery-fee', { method: 'GET' });
  },
};

// Payment API
export const paymentAPI = {
  create: async (amount: number, paymentMethod: string = 'UPI') => {
    return apiRequest('/payments/create', {
      method: 'POST',
      body: JSON.stringify({ amount, paymentMethod }),
    });
  },

  verify: async (paymentId: string, transactionId?: string) => {
    return apiRequest(`/payments/verify/${paymentId}`, {
      method: 'POST',
      body: JSON.stringify({ transactionId }),
    });
  },

  getStatus: async (paymentId: string) => {
    return apiRequest(`/payments/${paymentId}`, { method: 'GET' });
  },

  cancel: async (paymentId: string) => {
    return apiRequest(`/payments/${paymentId}/cancel`, { method: 'POST' });
  },
};

