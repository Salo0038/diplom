import React, { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminContext } from '../../context/AdminContext';
import './Admin.scss';

const AdminDashboard = () => {
  const adminContext = useContext(AdminContext);
  
  if (!adminContext) {
    console.error('❌ AdminContext is null!');
    return <div>Ошибка: AdminContext не найден</div>;
  }

  const { 
    isAuthenticated, 
    logout, 
    updateAppointmentStatus, 
    deleteAppointment,
    addNews,
    updateNews, 
    deleteNews, 
    addArticle, 
    updateArticle, 
    deleteArticle 
  } = adminContext;
  
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('appointments');
  const [appointments, setAppointments] = useState([]);
  const [news, setNews] = useState([]);
  const [articles, setArticles] = useState([]);
  
  // Фильтры для записей
  const [filterDoctor, setFilterDoctor] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Уведомления
  const [notification, setNotification] = useState(null);

  // Модальные окна
  const [showNewsModal, setShowNewsModal] = useState(false);
  const [showArticleModal, setShowArticleModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  // Проверка авторизации
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      return;
    }

    // Загрузка данных
    loadAppointments();
    loadNews();
    loadArticles();

    // Подписка на изменения localStorage
    const handleStorageChange = () => {
      loadAppointments();
      loadNews();
      loadArticles();
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [isAuthenticated, navigate]);

  const loadAppointments = () => {
    const data = JSON.parse(localStorage.getItem('medcenter_appointments') || '[]');
    setAppointments(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  const loadNews = () => {
    const data = JSON.parse(localStorage.getItem('medcenter_news') || '[]');
    setNews(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  const loadArticles = () => {
    const data = JSON.parse(localStorage.getItem('medcenter_articles') || '[]');
    setArticles(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
  };

  // Показ уведомлений
  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Получение красивого названия статуса
  const getStatusLabel = (status) => {
    const labels = {
      active: 'Активна',
      completed: 'Завершена',
      cancelled: 'Отменена'
    };
    return labels[status] || status;
  };

  // Обработчик изменения статуса
  const handleStatusChange = (appointmentId, newStatus) => {
    if (window.confirm(`Изменить статус записи #${String(appointmentId).slice(-6)} на "${getStatusLabel(newStatus)}"?`)) {
      updateAppointmentStatus(appointmentId, newStatus);
      
      // Обновляем локальное состояние
      setAppointments(prev => prev.map(apt => 
        apt.id === appointmentId ? { ...apt, status: newStatus } : apt
      ));
      
      // Показываем уведомление
      showNotification(`Статус записи изменён на "${getStatusLabel(newStatus)}"`, 'success');
    }
  };

  // Обработчик удаления записи
  const handleDeleteAppointment = (appointmentId) => {
    if (window.confirm(`⚠️ Вы уверены, что хотите удалить запись #${String(appointmentId).slice(-6)}?\n\nЭто действие нельзя отменить.`)) {
      deleteAppointment(appointmentId);
      
      // Обновляем локальное состояние
      setAppointments(prev => prev.filter(apt => apt.id !== appointmentId));
      
      // Показываем уведомление
      showNotification('Запись успешно удалена', 'success');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleSaveNews = (data) => {
    if (editingItem) {
      updateNews(editingItem.id, data);
      setNews(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...data } : item));
    } else {
      const newItem = addNews(data);
      setNews(prev => [newItem, ...prev]);
    }
    setShowNewsModal(false);
    setEditingItem(null);
    showNotification(editingItem ? 'Новость обновлена' : 'Новость добавлена', 'success');
  };

  const handleDeleteNews = (id) => {
    if (window.confirm('Удалить эту новость?')) {
      deleteNews(id);
      setNews(prev => prev.filter(item => item.id !== id));
      showNotification('Новость удалена', 'success');
    }
  };

  const handleSaveArticle = (data) => {
    if (editingItem) {
      updateArticle(editingItem.id, data);
      setArticles(prev => prev.map(item => item.id === editingItem.id ? { ...item, ...data } : item));
    } else {
      const newItem = addArticle(data);
      setArticles(prev => [newItem, ...prev]);
    }
    setShowArticleModal(false);
    setEditingItem(null);
    showNotification(editingItem ? 'Статья обновлена' : 'Статья добавлена', 'success');
  };

  const handleDeleteArticle = (id) => {
    if (window.confirm('Удалить эту статью?')) {
      deleteArticle(id);
      setArticles(prev => prev.filter(item => item.id !== id));
      showNotification('Статья удалена', 'success');
    }
  };

  const doctors = [
    { id: 1, name: 'Иванов Иван Иванович' },
    { id: 2, name: 'Петрова Анна Сергеевна' },
    { id: 3, name: 'Сидоров Петр Александрович' },
    { id: 4, name: 'Козлова Ольга Михайловна' },
    { id: 5, name: 'Николаев Сергей Владимирович' },
  ];

  // Фильтрация записей
  const filteredAppointments = appointments.filter(apt => {
    const matchesDoctor = !filterDoctor || apt.doctor?.id === parseInt(filterDoctor);
    const matchesDate = !filterDate || apt.date === filterDate;
    const matchesSearch = !searchQuery || 
      apt.patient?.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.doctor?.name?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDoctor && matchesDate && matchesSearch;
  });

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <h2>⚙️ Admin</h2>
          <p>MedCenter</p>
        </div>
        
        <nav className="admin-nav">
          <button 
            className={`nav-item ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            📋 Записи ({appointments.length})
          </button>
          <button 
            className={`nav-item ${activeTab === 'news' ? 'active' : ''}`}
            onClick={() => setActiveTab('news')}
          >
            📰 Новости ({news.length})
          </button>
          <button 
            className={`nav-item ${activeTab === 'articles' ? 'active' : ''}`}
            onClick={() => setActiveTab('articles')}
          >
            📚 Статьи ({articles.length})
          </button>
        </nav>

        <div className="admin-sidebar-footer">
          <button className="btn btn--logout" onClick={handleLogout}>
            🚪 Выйти
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <header className="admin-header">
          <h1>
            {activeTab === 'appointments' && '📋 Управление записями'}
            {activeTab === 'news' && '📰 Управление новостями'}
            {activeTab === 'articles' && '📚 Управление статьями'}
          </h1>
          <div className="admin-user-info">
            <span>👤 admin@admin.com</span>
          </div>
        </header>

        {/* Записи */}
        {activeTab === 'appointments' && (
          <div className="admin-section">
            {/* Фильтры */}
            <div className="admin-filters">
              <div className="filter-group">
                <label>🔍 Поиск</label>
                <input
                  type="text"
                  placeholder="По имени пациента или врача..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="filter-group">
                <label>👨‍⚕️ Врач</label>
                <select value={filterDoctor} onChange={(e) => setFilterDoctor(e.target.value)}>
                  <option value="">Все врачи</option>
                  {doctors.map(doc => (
                    <option key={doc.id} value={doc.id}>{doc.name}</option>
                  ))}
                </select>
              </div>
              <div className="filter-group">
                <label>📅 Дата</label>
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                />
              </div>
              <button 
                className="btn btn--reset"
                onClick={() => { setFilterDoctor(''); setFilterDate(''); setSearchQuery(''); }}
              >
                🔄 Сброс
              </button>
            </div>

            {/* Статистика */}
            <div className="appointments-stats">
              <div className="stat-card">
                <span className="stat-value">{filteredAppointments.length}</span>
                <span className="stat-label">Всего записей</span>
              </div>
              <div className="stat-card stat-active">
                <span className="stat-value">{filteredAppointments.filter(a => a.status === 'active').length}</span>
                <span className="stat-label">Активные</span>
              </div>
              <div className="stat-card stat-completed">
                <span className="stat-value">{filteredAppointments.filter(a => a.status === 'completed').length}</span>
                <span className="stat-label">Завершённые</span>
              </div>
              <div className="stat-card stat-cancelled">
                <span className="stat-value">{filteredAppointments.filter(a => a.status === 'cancelled').length}</span>
                <span className="stat-label">Отменённые</span>
              </div>
            </div>

            {/* Таблица записей - Desktop */}
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Пациент</th>
                    <th>Врач</th>
                    <th>Услуги</th>
                    <th>Дата/Время</th>
                    <th>Сумма</th>
                    <th>Статус</th>
                    <th>Действия</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAppointments.length === 0 ? (
                    <tr>
                      <td colSpan="8" className="no-results">
                        <span className="no-results-icon">📋</span>
                        Записи не найдены
                      </td>
                    </tr>
                  ) : (
                    filteredAppointments.map(apt => (
                      <tr key={apt.id} className={`appointment-row ${apt.status}`}>
                        <td><strong>#{String(apt.id).slice(-6)}</strong></td>
                        <td>
                          <div className="patient-info">
                            <strong>{apt.patient?.name}</strong>
                            <small>{apt.patient?.phone}</small>
                            {apt.patient?.email && <small>{apt.patient?.email}</small>}
                          </div>
                        </td>
                        <td>
                          <div className="doctor-info">
                            <strong>{apt.doctor?.name}</strong>
                            <small>{apt.doctor?.specialty}</small>
                          </div>
                        </td>
                        <td>
                          <div className="services-list">
                            {apt.services?.slice(0, 2).map(s => (
                              <span key={s.id} className="service-tag">{s.name}</span>
                            ))}
                            {apt.services?.length > 2 && (
                              <span className="service-more">+{apt.services.length - 2}</span>
                            )}
                          </div>
                        </td>
                        <td>
                          <div className="datetime-info">
                            <strong>{apt.date}</strong>
                            <small>{apt.time}</small>
                          </div>
                        </td>
                        <td><strong className="price-value">{apt.totalPrice} ₽</strong></td>
                        <td>
                          <select 
                            className={`status-select ${apt.status}`}
                            value={apt.status}
                            onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                            title="Изменить статус"
                          >
                            <option value="active">🟢 Активна</option>
                            <option value="completed">🔵 Завершена</option>
                            <option value="cancelled">🔴 Отменена</option>
                          </select>
                        </td>
                        <td>
                          <div className="row-actions">
                            <button 
                              className="btn btn--danger btn--icon"
                              onClick={() => handleDeleteAppointment(apt.id)}
                              title="Удалить запись"
                            >
                              🗑️
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Карточки записей - Mobile */}
            <div className="admin-table-mobile">
              {filteredAppointments.length === 0 ? (
                <div className="no-results">
                  <span className="no-results-icon">📋</span>
                  <p>Записи не найдены</p>
                </div>
              ) : (
                filteredAppointments.map(apt => (
                  <div key={apt.id} className={`mobile-card ${apt.status}`}>
                    <div className="mobile-card-header">
                      <span className="mobile-card-id">#{String(apt.id).slice(-6)}</span>
                      <span className={`mobile-card-status ${apt.status}`}>
                        {apt.status === 'active' && '🟢 Активна'}
                        {apt.status === 'completed' && '🔵 Завершена'}
                        {apt.status === 'cancelled' && '🔴 Отменена'}
                      </span>
                    </div>
                    
                    <div className="mobile-card-row">
                      <span className="label">👤 Пациент</span>
                      <span className="value">
                        {apt.patient?.name}
                        <small>{apt.patient?.phone}</small>
                      </span>
                    </div>
                    
                    <div className="mobile-card-row">
                      <span className="label">👨‍⚕️ Врач</span>
                      <span className="value">
                        {apt.doctor?.name}
                        <small>{apt.doctor?.specialty}</small>
                      </span>
                    </div>
                    
                    <div className="mobile-card-row">
                      <span className="label">💊 Услуги</span>
                      <span className="value">
                        {apt.services?.map(s => s.name).join(', ')}
                      </span>
                    </div>
                    
                    <div className="mobile-card-row">
                      <span className="label">📅 Дата</span>
                      <span className="value">
                        {apt.date} в {apt.time}
                      </span>
                    </div>
                    
                    <div className="mobile-card-row">
                      <span className="label">💰 Сумма</span>
                      <span className="value price-value">{apt.totalPrice} ₽</span>
                    </div>
                    
                    <div className="mobile-card-row">
                      <span className="label">📊 Статус</span>
                      <span className="value">
                        <select 
                          className={`status-select ${apt.status}`}
                          value={apt.status}
                          onChange={(e) => handleStatusChange(apt.id, e.target.value)}
                        >
                          <option value="active">🟢 Активна</option>
                          <option value="completed">🔵 Завершена</option>
                          <option value="cancelled">🔴 Отменена</option>
                        </select>
                      </span>
                    </div>
                    
                    <div className="mobile-card-actions">
                      <button 
                        className="btn btn--danger"
                        onClick={() => handleDeleteAppointment(apt.id)}
                      >
                        🗑️ Удалить запись
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Новости */}
        {activeTab === 'news' && (
          <div className="admin-section">
            <div className="admin-section-header">
              <button className="btn btn--primary" onClick={() => { setEditingItem(null); setShowNewsModal(true); }}>
                ✨ Добавить новость
              </button>
            </div>

            <div className="admin-cards-grid">
              {news.length === 0 ? (
                <p className="no-results">Новостей пока нет</p>
              ) : (
                news.map(item => (
                  <div key={item.id} className="admin-card">
                    <div className="admin-card-image">
                      {item.image && <img src={item.image} alt={item.title} />}
                    </div>
                    <div className="admin-card-content">
                      <span className="admin-card-category">{item.category}</span>
                      <h4>{item.title}</h4>
                      <p>{item.excerpt}</p>
                      <small>📅 {new Date(item.createdAt).toLocaleDateString('ru-RU')}</small>
                    </div>
                    <div className="admin-card-actions">
                      <button 
                        className="btn btn--edit btn--small"
                        onClick={() => { setEditingItem(item); setShowNewsModal(true); }}
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn btn--danger btn--small"
                        onClick={() => handleDeleteNews(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Статьи */}
        {activeTab === 'articles' && (
          <div className="admin-section">
            <div className="admin-section-header">
              <button className="btn btn--primary" onClick={() => { setEditingItem(null); setShowArticleModal(true); }}>
                ✨ Добавить статью
              </button>
            </div>

            <div className="admin-cards-grid">
              {articles.length === 0 ? (
                <p className="no-results">Статей пока нет</p>
              ) : (
                articles.map(item => (
                  <div key={item.id} className="admin-card">
                    <div className="admin-card-image">
                      {item.image && <img src={item.image} alt={item.title} />}
                    </div>
                    <div className="admin-card-content">
                      <span className="admin-card-category">{item.category}</span>
                      <h4>{item.title}</h4>
                      <p>{item.excerpt}</p>
                      <small>📄 PDF, {item.fileSize || 'N/A'} • 📅 {new Date(item.createdAt).toLocaleDateString('ru-RU')}</small>
                    </div>
                    <div className="admin-card-actions">
                      <button 
                        className="btn btn--edit btn--small"
                        onClick={() => { setEditingItem(item); setShowArticleModal(true); }}
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn btn--danger btn--small"
                        onClick={() => handleDeleteArticle(item.id)}
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}
      </main>

      {/* Уведомления */}
      {notification && (
        <div className={`admin-notification ${notification.type}`}>
          <span className="notification-icon">
            {notification.type === 'success' && '✅'}
            {notification.type === 'error' && '❌'}
            {notification.type === 'info' && 'ℹ️'}
          </span>
          {notification.message}
        </div>
      )}

      {/* Модальное окно для новостей/статей */}
      {(showNewsModal || showArticleModal) && (
        <ContentModal
          type={activeTab === 'news' ? 'news' : 'article'}
          item={editingItem}
          onClose={() => { setShowNewsModal(false); setShowArticleModal(false); setEditingItem(null); }}
          onSave={activeTab === 'news' ? handleSaveNews : handleSaveArticle}
        />
      )}
    </div>
  );
};

// Компонент модального окна для контента
const ContentModal = ({ type, item, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    title: item?.title || '',
    category: item?.category || '',
    image: item?.image || '',
    excerpt: item?.excerpt || '',
    content: item?.content || '',
    pdfUrl: item?.pdfUrl || '',
    pdfFile: item?.pdfFile || null,
    fileSize: item?.fileSize || '',
    fileName: item?.fileName || '',
    readTime: item?.readTime || ''
  });
  
  const [pdfFileInput, setPdfFileInput] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Проверка типа файла
      if (file.type !== 'application/pdf') {
        alert('❌ Пожалуйста, загрузите PDF файл');
        return;
      }
      
      // Проверка размера (макс 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert('❌ Размер файла не должен превышать 10MB');
        return;
      }
      
      // Конвертация в base64
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64File = reader.result;
        setPdfFileInput(file);
        setFormData(prev => ({
          ...prev,
          pdfFile: base64File,
          fileSize: formatFileSize(file.size),
          fileName: file.name
        }));
      };
      reader.readAsDataURL(file);
    }
  };
  
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const dataToSave = {
      ...formData,
      pdfUrl: formData.pdfFile || formData.pdfUrl
    };
    
    onSave(dataToSave);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content admin-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        <h3>{item ? 'Редактировать' : 'Добавить'} {type === 'news' ? 'новость' : 'статью'}</h3>
        
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <label>Заголовок *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label>Категория</label>
            <input
              type="text"
              value={formData.category}
              onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
            />
          </div>

          <div className="form-group">
            <label>URL изображения</label>
            <input
              type="url"
              value={formData.image}
              onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
              placeholder="https://..."
            />
          </div>

          <div className="form-group">
            <label>Краткое описание *</label>
            <textarea
              value={formData.excerpt}
              onChange={(e) => setFormData(prev => ({ ...prev, excerpt: e.target.value }))}
              rows="3"
              required
            />
          </div>

          {type === 'article' && (
            <>
              <div className="form-group">
                <label>📄 PDF файл *</label>
                <div className="file-upload-wrapper">
                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileChange}
                    className="file-input"
                    id="pdf-upload"
                  />
                  <label htmlFor="pdf-upload" className="file-upload-label">
                    <span className="upload-icon">📎</span>
                    <span className="upload-text">
                      {formData.fileName || 'Выберите PDF файл'}
                    </span>
                    <span className="upload-hint">
                      {formData.fileSize ? `${formData.fileSize} • ` : ''}
                      Макс. 10MB
                    </span>
                  </label>
                  {formData.fileName && (
                    <button
                      type="button"
                      className="btn btn--small btn--danger"
                      onClick={() => {
                        setPdfFileInput(null);
                        setFormData(prev => ({
                          ...prev,
                          pdfFile: null,
                          fileSize: '',
                          fileName: ''
                        }));
                      }}
                    >
                      ✕ Удалить
                    </button>
                  )}
                </div>
                <small className="form-hint">
                  💡 Поддерживается только формат PDF
                </small>
              </div>

              <div className="form-group">
                <label>Время чтения</label>
                <input
                  type="text"
                  value={formData.readTime}
                  onChange={(e) => setFormData(prev => ({ ...prev, readTime: e.target.value }))}
                  placeholder="10 мин"
                />
              </div>
            </>
          )}

          <div className="form-actions">
            <button type="button" className="btn btn--secondary" onClick={onClose}>Отмена</button>
            <button type="submit" className="btn btn--primary">Сохранить</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminDashboard;