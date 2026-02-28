import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import RegisterModal from '../Auth/RegisterModal';
import LoginModal from '../Auth/LoginModal';
import ProfileModal from '../Auth/ProfileModal';
import './Header.scss';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleBookAppointment = () => {
    if (isAuthenticated) {
      navigate('/appointment');
    } else {
      setIsMenuOpen(false);
      setShowRegister(true);
    }
  };

  return (
    <>
      <header className="header">
        <div className="container header__container">
          <div className="header__logo">
            <span className="logo-icon">+</span> 
            <Link to="/">MedCenter</Link>
          </div>
          
          <nav className={`nav ${isMenuOpen ? 'nav--active' : ''}`}>
            <Link to="/" className="nav__link" onClick={() => setIsMenuOpen(false)}>Главная</Link>
            <Link to="/about" className="nav__link" onClick={() => setIsMenuOpen(false)}>О клинике</Link>
            <Link to="/services" className="nav__link" onClick={() => setIsMenuOpen(false)}>Услуги</Link>
            <Link to="/doctors" className="nav__link" onClick={() => setIsMenuOpen(false)}>Врачи</Link>
            <Link to="/news" className="nav__link" onClick={() => setIsMenuOpen(false)}>Новости</Link>
            <Link to="/articles" className="nav__link" onClick={() => setIsMenuOpen(false)}>Статьи</Link>
            <Link to="/contacts" className="nav__link" onClick={() => setIsMenuOpen(false)}>Контакты</Link>
            
            {/* Кнопка записи в мобильном меню */}
            <div className="nav__mobile-actions">
              {isAuthenticated ? (
                <>
                  <Link 
                    to="/appointment" 
                    className="btn btn--mobile-book"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    📅 Записаться
                  </Link>
                  <button 
                    className="btn btn--mobile-profile"
                    onClick={() => {
                      setIsMenuOpen(false);
                      setShowProfile(true);
                    }}
                  >
                    👤 Профиль
                  </button>
                </>
              ) : (
                <button 
                  className="btn btn--mobile-book"
                  onClick={handleBookAppointment}
                >
                  📅 Записаться
                </button>
              )}
            </div>
          </nav>

          <div className="header__actions">
           
            
            {isAuthenticated ? (
              <>
                <button className="btn header__btn header__btn--book" onClick={() => navigate('/appointment')}>
                  📅 Записаться
                </button>
                <button className="btn header__btn header__btn--profile" onClick={() => setShowProfile(true)}>
                  👤 Профиль
                </button>
              </>
            ) : (
              <>
                <button className="btn header__btn" onClick={handleBookAppointment}>
                  Записаться
                </button>
              </>
            )}
            
            <button 
              className="burger" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Меню"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </div>
      </header>

      {/* Модальные окна */}
      <RegisterModal 
        isOpen={showRegister} 
        onClose={() => setShowRegister(false)}
        onSwitchToLogin={() => {
          setShowRegister(false);
          setShowLogin(true);
        }}
      />
      
      <LoginModal 
        isOpen={showLogin} 
        onClose={() => setShowLogin(false)}
        onSwitchToRegister={() => {
          setShowLogin(false);
          setShowRegister(true);
        }}
      />
      
      <ProfileModal 
        isOpen={showProfile} 
        onClose={() => setShowProfile(false)}
      />
    </>
  );
};

export default Header;