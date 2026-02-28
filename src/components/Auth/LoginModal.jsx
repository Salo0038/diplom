import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useAdmin } from '../../context/AdminContext';
import { formatPhone, formatSnils } from '../../utils/validation';
import './AuthModal.scss';

const LoginModal = ({ isOpen, onClose, onSwitchToRegister }) => {
  const { login: userLogin } = useAuth();
  const { login: adminLogin, isAuthenticated: isAdminAuthenticated } = useAdmin();
  const navigate = useNavigate();
  
  const [loginType, setLoginType] = useState('user'); // 'user' or 'admin'
  const [formData, setFormData] = useState({
    identifier: '',
    password: ''
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');
  const [userLoginType, setUserLoginType] = useState('phone'); // phone, email, snils

  // Сброс формы при смене типа входа
  const resetForm = () => {
    setFormData({ identifier: '', password: '' });
    setErrors({});
    setTouched({});
    setMessage('');
  };

  const handleLoginTypeChange = (type) => {
    if (loginType !== type) {
      setLoginType(type);
      resetForm();
    }
  };

  const handleIdentifierChange = (e) => {
    let value = e.target.value;
    
    if (loginType === 'user') {
      if (userLoginType === 'phone') {
        value = formatPhone(value);
      } else if (userLoginType === 'snils') {
        value = formatSnils(value);
      } else {
        value = value.toLowerCase().trim();
      }
    }
    
    setFormData(prev => ({ ...prev, identifier: value }));
    
    if (touched.identifier) {
      if (!value) {
        setErrors(prev => ({ ...prev, identifier: 'Введите данные для входа' }));
      } else {
        setErrors(prev => ({ ...prev, identifier: '' }));
      }
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, password: value }));
    
    if (touched.password) {
      if (!value) {
        setErrors(prev => ({ ...prev, password: 'Введите пароль' }));
      } else {
        setErrors(prev => ({ ...prev, password: '' }));
      }
    }
  };

  const handleBlur = (field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    if (field === 'identifier' && !formData.identifier) {
      setErrors(prev => ({ ...prev, identifier: 'Введите данные для входа' }));
    }
    
    if (field === 'password' && !formData.password) {
      setErrors(prev => ({ ...prev, password: 'Введите пароль' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.identifier || !formData.password) {
      setTouched({ identifier: true, password: true });
      setErrors({
        identifier: !formData.identifier ? 'Введите данные для входа' : '',
        password: !formData.password ? 'Введите пароль' : ''
      });
      return;
    }

    setStatus('loading');
    await new Promise(resolve => setTimeout(resolve, 1000));

    let result;
    
    if (loginType === 'admin') {
      // Вход администратора
      result = adminLogin(formData.identifier, formData.password);
      
      if (result.success) {
        setStatus('success');
        setMessage(result.message);
        
        setTimeout(() => {
          onClose();
          setStatus('idle');
          setMessage('');
          setFormData({ identifier: '', password: '' });
          setErrors({});
          setTouched({});
          navigate('/admin/dashboard');
        }, 1500);
      } else {
        setStatus('error');
        setMessage(result.message);
      }
    } else {
      // Вход обычного пользователя
      result = userLogin(formData.identifier, formData.password);
      
      if (result.success) {
        setStatus('success');
        setMessage(result.message);
        
        setTimeout(() => {
          onClose();
          setStatus('idle');
          setMessage('');
          setFormData({ identifier: '', password: '' });
          setErrors({});
          setTouched({});
          window.location.href = '/';
        }, 1500);
      } else {
        setStatus('error');
        setMessage(result.message);
      }
    }
  };

  // Закрытие модального окна при успешном входе админа
  React.useEffect(() => {
    if (isAdminAuthenticated && loginType === 'admin' && status === 'success') {
      onClose();
      navigate('/admin/dashboard');
    }
  }, [isAdminAuthenticated, loginType, status, onClose, navigate]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content auth-modal" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        
        {/* Переключатель типа входа */}
        <div className="login-mode-selector">
          <button
            type="button"
            className={`mode-btn ${loginType === 'user' ? 'active' : ''}`}
            onClick={() => handleLoginTypeChange('user')}
          >
            👤 Пациент
          </button>
          <button
            type="button"
            className={`mode-btn ${loginType === 'admin' ? 'active' : ''}`}
            onClick={() => handleLoginTypeChange('admin')}
          >
            ⚙️ Админ
          </button>
        </div>

        <div className="auth-header">
          <h2>{loginType === 'admin' ? 'Вход для администратора' : 'Вход'}</h2>
          <p>{loginType === 'admin' ? 'Управление сайтом MedCenter' : 'Войдите в свой аккаунт'}</p>
        </div>

        {status === 'success' ? (
          <div className="auth-success">
            <span className="success-icon">✅</span>
            <h3>{loginType === 'admin' ? 'Добро пожаловать, Админ!' : 'Вход выполнен!'}</h3>
            <p>Перенаправление...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="auth-form" noValidate>
            {/* Поля для обычного пользователя */}
            {loginType === 'user' && (
              <>
                <div className="login-type-selector">
                  <button
                    type="button"
                    className={`login-type-btn ${userLoginType === 'phone' ? 'active' : ''}`}
                    onClick={() => { setUserLoginType('phone'); resetForm(); }}
                  >
                    📞 Телефон
                  </button>
                  <button
                    type="button"
                    className={`login-type-btn ${userLoginType === 'email' ? 'active' : ''}`}
                    onClick={() => { setUserLoginType('email'); resetForm(); }}
                  >
                    ✉️ Email
                  </button>
                  <button
                    type="button"
                    className={`login-type-btn ${userLoginType === 'snils' ? 'active' : ''}`}
                    onClick={() => { setUserLoginType('snils'); resetForm(); }}
                  >
                    🆔 СНИЛС
                  </button>
                </div>

                <div className="form-group">
                  <label>
                    {userLoginType === 'phone' && 'Номер телефона *'}
                    {userLoginType === 'email' && 'Email *'}
                    {userLoginType === 'snils' && 'СНИЛС *'}
                  </label>
                  <input
                    type={userLoginType === 'email' ? 'email' : 'text'}
                    value={formData.identifier}
                    onChange={handleIdentifierChange}
                    onBlur={() => handleBlur('identifier')}
                    className={touched.identifier && errors.identifier ? 'input-error' : ''}
                    placeholder={
                      userLoginType === 'phone' ? '+7 (___) ___-__-__' :
                      userLoginType === 'email' ? 'example@mail.ru' :
                      'xxx-xxx-xxx xx'
                    }
                    required
                  />
                  {touched.identifier && errors.identifier && (
                    <span className="error-message">❌ {errors.identifier}</span>
                  )}
                </div>
              </>
            )}

            {/* Поля для администратора */}
            {loginType === 'admin' && (
              <div className="form-group">
                <label>Email администратора *</label>
                <input
                  type="email"
                  value={formData.identifier}
                  onChange={handleIdentifierChange}
                  onBlur={() => handleBlur('identifier')}
                  className={touched.identifier && errors.identifier ? 'input-error' : ''}
                  placeholder="admin@admin.com"
                  required
                />
                {touched.identifier && errors.identifier && (
                  <span className="error-message">❌ {errors.identifier}</span>
                )}
              </div>
            )}

            <div className="form-group">
              <label>Пароль *</label>
              <input
                type="password"
                value={formData.password}
                onChange={handlePasswordChange}
                onBlur={() => handleBlur('password')}
                className={touched.password && errors.password ? 'input-error' : ''}
                placeholder={loginType === 'admin' ? '••••••••' : 'Введите пароль'}
                required
              />
              {touched.password && errors.password && (
                <span className="error-message">❌ {errors.password}</span>
              )}
            </div>

            {loginType === 'admin' && (
              <div className="admin-hint">
                <small>🔐 Тестовые данные: admin@admin.com / admin123</small>
              </div>
            )}

            {status === 'error' && (
              <div className="auth-error">{message}</div>
            )}

            <button 
              type="submit" 
              className={`btn btn--submit ${loginType === 'admin' ? 'btn--admin' : ''}`}
              disabled={status === 'loading'}
            >
              {status === 'loading' ? (
                <>
                  <span className="loader"></span>
                  {loginType === 'admin' ? 'Вход в админку...' : 'Вход...'}
                </>
              ) : (
                loginType === 'admin' ? 'Войти как администратор' : 'Войти'
              )}
            </button>

            {loginType === 'user' && (
              <p className="auth-switch">
                Нет аккаунта?{' '}
                <button type="button" onClick={onSwitchToRegister}>
                  Зарегистрироваться
                </button>
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};

export default LoginModal;