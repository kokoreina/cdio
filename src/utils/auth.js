export const saveAuth = ({ accessToken, user }) => {
  localStorage.setItem('token', accessToken);
  localStorage.setItem('user', JSON.stringify(user));
  localStorage.setItem('role', user.role);
};

export const updateStoredUser = (user) => {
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

export const isAdmin = () => getUser()?.role === 'ADMIN';

export const getInitials = (fullName = '') => {
  return fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'U';
};
