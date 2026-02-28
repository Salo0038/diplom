import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { formatPhone } from '../../utils/validation';
import './AuthModal.scss';

const ProfileModal = ({ isOpen, onClose }) => {
  const { user, logout, updateProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    photo: user?.photo || null
  });
  const [photoPreview, setPhotoPreview] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'appointments'

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.phone || '',
        email: user.email || '',
        photo: user.photo || null
      });
      setPhotoPreview(user.photo || null);
    }
  }, [user]);

  // Загрузка записей пользователя
  useEffect(() => {
    if (isOpen && user) {
      const allAppointments = JSON.parse(localStorage.getItem('medcenter_appointments') || '[]');
      const userAppointments = allAppointments
        .filter(apt => apt.userId === user.id)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setAppointments(userAppointments);
    }
  }, [isOpen, user]);

  const handlePhoneChange = (e) => {
    const value = formatPhone(e.target.value);
    setFormData(prev => ({ ...prev, phone: value }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('Размер файла не должен превышать 5MB');
        return;
      }

      if (!file.type.startsWith('image/')) {
        alert('Загрузите изображение (JPG, PNG, GIF)');
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Photo = reader.result;
        setFormData(prev => ({ ...prev, photo: base64Photo }));
        setPhotoPreview(base64Photo);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setFormData(prev => ({ ...prev, photo: null }));
    setPhotoPreview(null);
  };

  const handleLogout = () => {
    logout();
    onClose();
    window.location.href = '/';
  };

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU');
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  if (!isOpen || !user) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content auth-modal profile-modal profile-modal-large" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        <div className="profile-tabs">
          <button 
            className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            👤 Профиль
          </button>
          <button 
            className={`tab-btn ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            📅 Мои записи ({appointments.length})
          </button>
        </div>

        {activeTab === 'profile' ? (
          <div className="profile-content">
            <div className="profile-avatar-wrapper">
              <div className="profile-avatar">
                {photoPreview ? (
                  <img src={photoPreview} alt="Фото профиля" className="avatar-image" />
                ) : (
                  <>
                    <span className="avatar-icon">👤</span>
                    <span className="avatar-name">
                      {user.name?.split(' ').map(n => n[0]).join('')}
                    </span>
                  </>
                )}
              </div>

              {isEditing && (
                <div className="avatar-controls">
                  <label className="avatar-upload-btn">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoChange}
                      style={{ display: 'none' }}
                    />
                    📷 {photoPreview ? 'Изменить' : 'Загрузить'}
                  </label>
                  
                  {photoPreview && (
                    <button 
                      className="avatar-remove-btn"
                      onClick={handleRemovePhoto}
                    >
                      🗑️ Удалить
                    </button>
                  )}
                  
                  <span className="avatar-hint">JPG, PNG, GIF (макс. 5MB)</span>
                </div>
              )}
            </div>

            <div className="profile-info">
              <div className="info-row">
                <label>ФИО</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Иванов Иван Иванович"
                  />
                ) : (
                  <span className="info-value">{user.name}</span>
                )}
              </div>

              <div className="info-row">
                <label>Телефон</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    placeholder="+7 (___) ___-__-__"
                    className="input-with-mask"
                  />
                ) : (
                  <span className="info-value">{user.phone}</span>
                )}
              </div>

              <div className="info-row">
                <label>Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="example@mail.ru"
                  />
                ) : (
                  <span className="info-value">{user.email}</span>
                )}
              </div>

              <div className="info-row">
                <label>СНИЛС</label>
                <span className="info-value">{user.snils}</span>
              </div>

              <div className="info-row">
                <label>Дата регистрации</label>
                <span className="info-value">
                  {user.registeredAt ? formatDate(user.registeredAt) : '-'}
                </span>
              </div>
            </div>

            <div className="profile-actions">
              {isEditing ? (
                <>
                  <button className="btn btn--save" onClick={handleSave}>
                    💾 Сохранить
                  </button>
                  <button 
                    className="btn btn--cancel" 
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({ 
                        name: user.name, 
                        phone: user.phone, 
                        email: user.email,
                        photo: user.photo || null
                      });
                      setPhotoPreview(user.photo || null);
                    }}
                  >
                    ✕ Отмена
                  </button>
                </>
              ) : (
                <>
                  <button className="btn btn--edit" onClick={() => setIsEditing(true)}>
                    ✏️ Редактировать
                  </button>
                  <button className="btn btn--logout" onClick={handleLogout}>
                    🚪 Выйти
                  </button>
                </>
              )}
            </div>
          </div>
        ) : (
          <div className="appointments-content">
            <h3 className="appointments-title">История записей</h3>
            
            {appointments.length === 0 ? (
              <div className="no-appointments">
                <span className="no-appointments-icon">📅</span>
                <p>У вас пока нет записей</p>
                <button className="btn btn--make-appointment" onClick={() => {
                  onClose();
                  window.location.href = '/appointment';
                }}>
                  Записаться на приём
                </button>
              </div>
            ) : (
              <div className="appointments-list">
                {appointments.map(apt => (
                  <div key={apt.id} className={`appointment-card ${apt.status}`}>
                    <div className="appointment-header">
                      <div className="appointment-doctor">
                        <span className="doctor-icon">👨‍⚕️</span>
                        <div>
                          <strong>{apt.doctor.name}</strong>
                          <span className="doctor-specialty">{apt.doctor.specialty}</span>
                        </div>
                      </div>
                      <div className="appointment-status">
                        <span className={`status-badge ${apt.status}`}>
                          {apt.status === 'active' ? 'Активна' : 
                           apt.status === 'completed' ? 'Завершена' : 'Отменена'}
                        </span>
                      </div>
                    </div>

                    <div className="appointment-details">
                      <div className="detail-item">
                        <span className="detail-icon">📅</span>
                        <span>{formatDate(apt.date)} в {formatTime(apt.time)}</span>
                      </div>
                      
                      <div className="detail-item">
                        <span className="detail-icon">💊</span>
                        <span className="services-list">
                          {apt.services.map(s => s.name).join(', ')}
                        </span>
                      </div>

                      <div className="detail-item">
                        <span className="detail-icon">💰</span>
                        <span className="appointment-price">{apt.totalPrice} ₽</span>
                      </div>

                      <div className="detail-item">
                        <span className="detail-icon">👤</span>
                        <span>
                          {apt.patientType === 'self' ? apt.patient.name :
                           apt.patientType === 'child' ? `${apt.patient.name} (${apt.patient.age} лет)` :
                           apt.patient.name}
                        </span>
                      </div>
                    </div>

                    <div className="appointment-footer">
                      <span className="appointment-id">Запись #{apt.id}</span>
                      <span className="appointment-date-created">
                        Создано: {formatDate(apt.createdAt)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileModal;