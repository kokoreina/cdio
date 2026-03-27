export const saveAuth = ({ accessToken, user }) => {
  localStorage.setItem('token', accessToken);
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('role', user.role);
};

export const clearAuth = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  localStorage.removeItem('role');
};

export const getUser = () => {
  const raw = localStorage.getItem('user');
  return raw ? JSON.parse(raw) : null;
};
