import { createContext, useContext, useState } from 'react';

export const HARDCODED_USERS = [
  { id: 1, name: 'Admin Hotel', email: 'admin@gmail.com', password: 'password', role: 'admin' },
  { id: 2, name: 'User Tamu', email: 'user@gmail.com', password: 'password', role: 'user' },
];

const AUTH_KEY = 'auth_user';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem(AUTH_KEY)));

  const login = (email, password) => {
    const found = HARDCODED_USERS.find((u) => u.email === email && u.password === password);
    if (!found) throw new Error('Email atau password salah.');

    const { password: _password, ...safeUser } = found;
    localStorage.setItem(AUTH_KEY, JSON.stringify(safeUser));
    setUser(safeUser);
    return safeUser;
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin: user?.role === 'admin', login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  return ctx;
}
