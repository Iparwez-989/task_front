import axios from 'axios';

const API_URL = 'https://task-back-k1rj.onrender.com/api/auth/';

// Register user
const register = async (userData) => {
  const response = await axios.post(API_URL + 'register', userData);

  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }

  return response.data;
};

// Login user
const login = async (userData) => {
  const response = await axios.post(API_URL + 'login', userData);

  if (response.data) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }

  return response.data;
};

// Update user details
const updateUser = async (userData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const response = await axios.put(API_URL + 'updatedetails', userData, config);

  if (response.data) {
    // Preserve the token by merging it with the updated user data
    const updatedUser = { ...response.data, token };
    localStorage.setItem('user', JSON.stringify(updatedUser));
    return updatedUser;
  }

  return response.data;
};

// Logout user
const logout = () => {
  localStorage.removeItem('user');
};

const authService = {
  register,
  logout,
  login,
  updateUser,
};

export default authService;
