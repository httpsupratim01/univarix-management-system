import { createContext, useContext, useMemo, useRef, useState } from 'react';
import { login as loginRequest } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('cms_user') || 'null'));
  const [notice, setNoticeState] = useState('');
  const noticeTimer = useRef(null);

  function setNotice(message) {
    setNoticeState(message);
    if (noticeTimer.current) clearTimeout(noticeTimer.current);
    if (message) {
      noticeTimer.current = setTimeout(() => setNoticeState(''), 3000);
    }
  }

  async function signIn(credentials) {
    const { data } = await loginRequest(credentials);
    localStorage.setItem('cms_token', data.data.token);
    localStorage.setItem('cms_user', JSON.stringify(data.data.user));
    setUser(data.data.user);
    setNotice('Login successful');
    return data.data.user;
  }

  function logout() {
    localStorage.removeItem('cms_token');
    localStorage.removeItem('cms_user');
    setUser(null);
    setNotice('Logged out successfully');
  }

  const value = useMemo(() => ({ user, signIn, logout, notice, setNotice }), [user, notice]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
