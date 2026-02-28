import React, { createContext, useContext, useState, useEffect } from 'react';

// ✅ ЭКСПОРТИРУЕМ контекст
export const AdminContext = createContext(null);

export const AdminProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Проверка сессии при загрузке
  useEffect(() => {
    const storedAdmin = localStorage.getItem('medcenter_admin');
    if (storedAdmin) {
      const adminData = JSON.parse(storedAdmin);
      if (adminData.email === 'admin@admin.com') {
        setAdmin(adminData);
        setIsAuthenticated(true);
      }
    }
  }, []);

  // Вход администратора
  const login = (email, password) => {
    if (email === 'admin@admin.com' && password === 'admin123') {
      const adminData = {
        id: 1,
        email: 'admin@admin.com',
        name: 'Администратор',
        role: 'admin',
        loginAt: new Date().toISOString()
      };
      localStorage.setItem('medcenter_admin', JSON.stringify(adminData));
      setAdmin(adminData);
      setIsAuthenticated(true);
      return { success: true, message: 'Вход выполнен успешно!' };
    }
    return { success: false, message: 'Неверный email или пароль' };
  };

  // Выход
  const logout = () => {
    localStorage.removeItem('medcenter_admin');
    setAdmin(null);
    setIsAuthenticated(false);
  };

  // Управление записями
  const updateAppointmentStatus = (appointmentId, newStatus) => {
    const appointments = JSON.parse(localStorage.getItem('medcenter_appointments') || '[]');
    const updated = appointments.map(apt => 
      apt.id === appointmentId ? { ...apt, status: newStatus } : apt
    );
    localStorage.setItem('medcenter_appointments', JSON.stringify(updated));
    return true;
  };

  const deleteAppointment = (appointmentId) => {
    const appointments = JSON.parse(localStorage.getItem('medcenter_appointments') || '[]');
    const filtered = appointments.filter(apt => apt.id !== appointmentId);
    localStorage.setItem('medcenter_appointments', JSON.stringify(filtered));
    return true;
  };

  // Управление новостями
  const addNews = (newsData) => {
    const news = JSON.parse(localStorage.getItem('medcenter_news') || '[]');
    const newNews = {
      id: Date.now(),
      ...newsData,
      createdAt: new Date().toISOString(),
      author: 'admin@admin.com'
    };
    news.unshift(newNews);
    localStorage.setItem('medcenter_news', JSON.stringify(news));
    return newNews;
  };

  const updateNews = (newsId, updates) => {
    const news = JSON.parse(localStorage.getItem('medcenter_news') || '[]');
    const updated = news.map(item => 
      item.id === newsId ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
    );
    localStorage.setItem('medcenter_news', JSON.stringify(updated));
    return true;
  };

  const deleteNews = (newsId) => {
    const news = JSON.parse(localStorage.getItem('medcenter_news') || '[]');
    const filtered = news.filter(item => item.id !== newsId);
    localStorage.setItem('medcenter_news', JSON.stringify(filtered));
    return true;
  };

  // Управление статьями
  const addArticle = (articleData) => {
    const articles = JSON.parse(localStorage.getItem('medcenter_articles') || '[]');
    const newArticle = {
      id: Date.now(),
      ...articleData,
      createdAt: new Date().toISOString(),
      author: 'admin@admin.com'
    };
    articles.unshift(newArticle);
    localStorage.setItem('medcenter_articles', JSON.stringify(articles));
    return newArticle;
  };

  const updateArticle = (articleId, updates) => {
    const articles = JSON.parse(localStorage.getItem('medcenter_articles') || '[]');
    const updated = articles.map(item => 
      item.id === articleId ? { ...item, ...updates, updatedAt: new Date().toISOString() } : item
    );
    localStorage.setItem('medcenter_articles', JSON.stringify(updated));
    return true;
  };

  const deleteArticle = (articleId) => {
    const articles = JSON.parse(localStorage.getItem('medcenter_articles') || '[]');
    const filtered = articles.filter(item => item.id !== articleId);
    localStorage.setItem('medcenter_articles', JSON.stringify(filtered));
    return true;
  };

  const value = {
    admin,
    isAuthenticated,
    login,
    logout,
    updateAppointmentStatus,
    deleteAppointment,
    addNews,
    updateNews,
    deleteNews,
    addArticle,
    updateArticle,
    deleteArticle
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};