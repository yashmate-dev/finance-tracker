import { createContext, useContext, useEffect, useState } from 'react';
import { api } from './api';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => { // on page load, restore the session from a saved token
    if (!localStorage.getItem('token')) return setLoading(false);
    api('/auth/me')
      .then((d) => setUser(d.user))
      .catch((e) => e.status === 401 && localStorage.removeItem('token'))
      .finally(() => setLoading(false));
  }, []);

  async function authenticate(mode, form) {
    const data = await api(`/auth/${mode}`, { method: 'POST', body: form });
    localStorage.setItem('token', data.token);
    setUser(data.user);
  }
  const logout = () => { localStorage.removeItem('token'); setUser(null); };

  return <AuthContext.Provider value={{ user, loading, authenticate, logout }}>{children}</AuthContext.Provider>;
}
