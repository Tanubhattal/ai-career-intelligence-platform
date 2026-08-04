import { useState, useEffect, createContext, useContext } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [activeSound, setActiveSound] = useState(null); // 'Rain', 'Ocean', 'Binaural'
  const [notificationsCount, setNotificationsCount] = useState(3);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedToken = localStorage.getItem('mindseren_jwt_token');
      const savedUser = localStorage.getItem('mindseren_user_data');
      if (savedToken) setToken(savedToken);
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {}
      }
    }
  }, []);

  const loginUser = (userObj, tokenStr) => {
    setUser(userObj);
    setToken(tokenStr);
    if (typeof window !== 'undefined') {
      localStorage.setItem('mindseren_jwt_token', tokenStr);
      localStorage.setItem('mindseren_user_data', JSON.stringify(userObj));
    }
  };

  const logoutUser = () => {
    setUser(null);
    setToken(null);
    if (typeof window !== 'undefined') {
      localStorage.removeItem('mindseren_jwt_token');
      localStorage.removeItem('mindseren_user_data');
    }
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      token,
      loginUser,
      logoutUser,
      activeSound,
      setActiveSound,
      notificationsCount,
      setNotificationsCount
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppStore() {
  return useContext(AppContext);
}
