import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.scss';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        {/* Верхняя часть футера */}
        <div className="footer__top">
          <div className="footer__col footer__col--logo">
            <div className="footer__logo">
              <span className="logo-icon">+</span>
              <span className="logo-text">MedCenter</span>
            </div>
            <p className="footer__description">
              Современный медицинский центр с заботой о вашем здоровье
            </p>
            <div className="footer__social">
              <a href="#" className="social-link" aria-label="ВКонтакте">VK</a>
              <a href="#" className="social-link" aria-label="Telegram">TG</a>
              <a href="#" className="social-link" aria-label="WhatsApp">WA</a>
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Навигация</h4>
            <ul className="footer__links">
              <li><Link to="/">Главная</Link></li>
              <li><Link to="/about">О клинике</Link></li>
              <li><Link to="/services">Услуги</Link></li>
              <li><Link to="/doctors">Врачи</Link></li>
              <li><Link to="/news">Новости</Link></li>
              <li><Link to="/articles">Статьи</Link></li>
              <li><Link to="/contacts">Контакты</Link></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Пациентам</h4>
            <ul className="footer__links">
              <li><Link to="/appointment">Записаться на приём</Link></li>
              <li><Link to="/services">Цены на услуги</Link></li>
              <li><Link to="/doctors">Наши специалисты</Link></li>
              <li><Link to="/articles">Полезные статьи</Link></li>
              <li><a href="#faq">Частые вопросы</a></li>
              <li><a href="#insurance">Страховые компании</a></li>
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__title">Контакты</h4>
            <ul className="footer__contacts">
              <li className="contact-item">
                <span className="contact-icon">📍</span>
                <span>г. Екатеринбург, ул. Космонавтов, 50</span>
              </li>
              <li className="contact-item">
                <span className="contact-icon">📞</span>
                <a href="tel:+73431234567">+7 (343) 123-45-67</a>
              </li>
              <li className="contact-item">
                <span className="contact-icon">📱</span>
                <a href="tel:+79991234567">+7 (999) 123-45-67</a>
              </li>
              <li className="contact-item">
                <span className="contact-icon">✉️</span>
                <a href="mailto:info@medcenter.ru">info@medcenter.ru</a>
              </li>
              <li className="contact-item">
                <span className="contact-icon">🕐</span>
                <span>Пн-Пт: 8:00 - 20:00</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Разделитель */}
        <div className="footer__divider"></div>

        {/* Нижняя часть футера */}
        <div className="footer__bottom">
          <div className="footer__legal">
            <p>&copy; {currentYear} MedCenter. Все права защищены.</p>
            <div className="footer__legal-links">
              <a href="#privacy">Политика конфиденциальности</a>
              <a href="#terms">Пользовательское соглашение</a>
              <a href="#license">Лицензии</a>
            </div>
          </div>

          {/* Уведомление об учебном сайте */}
          <div className="footer__educational">
            <span className="educational-icon">🎓</span>
            <p>
              <strong>Учебный сайт</strong> — данный проект создан в образовательных целях 
              для демонстрации навыков веб-разработки. Не является реальным медицинским учреждением.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;