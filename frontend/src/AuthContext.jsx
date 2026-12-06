import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem('token'));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    if (!token) { setUser(null); setLoading(false); return; }
    api('/auth/me', { token })
      .then((d) => setUser(d.user))
      .catch(() => { localStorage.removeItem('token'); setToken(null); })
      .finally(() => setLoading(false));
  }, [token]);

  const start = (d) => { localStorage.setItem('token', d.token); setUser(d.user); setToken(d.token); };

  const signup = async (form) => start(await api('/auth/signup', { method: 'POST', body: form }));
  const login = async (form) => start(await api('/auth/login', { method: 'POST', body: form }));
  const logout = async () => {
    try { await api('/auth/logout', { method: 'POST', token }); } catch { /* ignore */ }
    localStorage.removeItem('token'); setToken(null); setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
