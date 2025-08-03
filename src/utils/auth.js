// src/utils/auth.js
export const fakeAuth = {
  signup: ({ email, password }) => {
    localStorage.setItem('auth', JSON.stringify({ email, password }));
  },
  login: ({ email, password }) => {
    const saved = JSON.parse(localStorage.getItem('auth'));
    if (saved && saved.email === email && saved.password === password) {
      return true;
    }
    return false;
  },
  isAuthenticated: () => {
    return !!localStorage.getItem('auth');
  },
};
