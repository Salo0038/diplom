import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('medcenter_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
    }
    setIsLoading(false);
  }, []);

  const register = (userData) => {
    const users = JSON.parse(localStorage.getItem('medcenter_users') || '[]');
    
    const existingUser = users.find(
      u => u.phone === userData.phone || 
           u.email === userData.email || 
           u.snils === userData.snils
    );

    if (existingUser) {
      if (existingUser.phone === userData.phone) {
        return { success: false, message: 'Пользователь с таким телефоном уже зарегистрирован' };
      }
      if (existingUser.email === userData.email) {
        return { success: false, message: 'Пользователь с таким email уже зарегистрирован' };
      }
      if (existingUser.snils === userData.snils) {
        return { success: false, message: 'Пользователь с таким СНИЛС уже зарегистрирован' };
      }
    }

    const newUser = {
      id: Date.now(),
      ...userData,
      registeredAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('medcenter_users', JSON.stringify(users));
    localStorage.setItem('medcenter_user', JSON.stringify(newUser));
    
    setUser(newUser);
    setIsAuthenticated(true);

    return { success: true, message: 'Регистрация успешна!' };
  };

  const login = (identifier, password) => {
    const users = JSON.parse(localStorage.getItem('medcenter_users') || '[]');
    
    const foundUser = users.find(
      u => u.phone === identifier || 
           u.email === identifier || 
           u.snils === identifier
    );

    if (!foundUser) {
      return { success: false, message: 'Пользователь не найден' };
    }

    if (foundUser.password !== password) {
      return { success: false, message: 'Неверный пароль' };
    }

    localStorage.setItem('medcenter_user', JSON.stringify(foundUser));
    setUser(foundUser);
    setIsAuthenticated(true);

    return { success: true, message: 'Вход выполнен успешно!' };
  };

  const logout = () => {
    localStorage.removeItem('medcenter_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  const updateProfile = (updatedData) => {
    const updatedUser = { ...user, ...updatedData };
    localStorage.setItem('medcenter_user', JSON.stringify(updatedUser));
    
    const users = JSON.parse(localStorage.getItem('medcenter_users') || '[]');
    const updatedUsers = users.map(u => u.id === user.id ? updatedUser : u);
    localStorage.setItem('medcenter_users', JSON.stringify(updatedUsers));
    
    setUser(updatedUser);
  };

  const value = {
    user,
    isAuthenticated,
    isLoading,
    register,
    login,
    logout,
    updateProfile
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};