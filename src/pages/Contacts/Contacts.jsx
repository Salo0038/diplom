import React from 'react';
import './Contacts.scss';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import useContactForm from '../../hooks/useContactForm';

const Contacts = () => {
  const {
    formData,
    errors,
    touched,
    formStatus,
    setFormStatus,
    handleNameChange,
    handlePhoneChange,
    handleEmailChange,
    handleMessageChange,
    handleBlur,
    validateAll,
    resetForm
  } = useContactForm();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Валидируем все поля
    const isValid = validateAll();
    
    if (!isValid) {
      return;
    }

    setFormStatus('loading');
    
    // Имитация отправки
    setTimeout(() => {
      setFormStatus('success');
      resetForm();
      
      setTimeout(() => {
        setFormStatus('idle');
      }, 5000);
    }, 1500);
  };

  return (
    <div className="contacts-page">
      <Header />
      
      {/* Hero Section */}
      <section className="contacts-hero">
        <div className="container">
          <h1 className="contacts-hero__title">Контакты</h1>
          <p className="contacts-hero__subtitle">
            Свяжитесь с нами удобным для вас способом
          </p>
        </div>
      </section>

      {/* Main Info Section */}
      <section className="contacts-main">
        <div className="container">
          <div className="contacts-grid">
            {/* Contact Cards */}
            <div className="contacts-info">
              <div className="contact-card">
                <div className="contact-card__icon">📍</div>
                <div className="contact-card__content">
                  <h3>Адрес</h3>
                  <p>г. Екатеринбург,<br />ул. Космонавтов, 50</p>
                  <a 
                    href="https://yandex.ru/maps/-/CDU~qKqB" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="contact-card__link"
                  >
                    Построить маршрут →
                  </a>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon">📞</div>
                <div className="contact-card__content">
                  <h3>Телефоны</h3>
                  <p>
                    <a href="tel:+73431234567">+7 (343) 123-45-67</a><br />
                    <a href="tel:+79991234567">+7 (999) 123-45-67</a>
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon">✉️</div>
                <div className="contact-card__content">
                  <h3>Email</h3>
                  <p>
                    <a href="mailto:info@medcenter.ru">info@medcenter.ru</a><br />
                    <a href="mailto:reg@medcenter.ru">reg@medcenter.ru</a>
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon">🕐</div>
                <div className="contact-card__content">
                  <h3>Режим работы</h3>
                  <p>
                    Пн-Пт: 8:00 - 20:00<br />
                    Сб: 9:00 - 18:00<br />
                    Вс: 9:00 - 15:00
                  </p>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card__icon">🚇</div>
                <div className="contact-card__content">
                  <h3>Как добраться</h3>
                  <p>
                    Метро: Уралмаш (15 мин пешком)<br />
                    Трамвай: № 4, 7, 13, 23<br />
                    Остановка: «Космонавтов, 50»
                  </p>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="contacts-map">
              <div className="map-container">
                <iframe
                  src="https://yandex.ru/map-widget/v1/?text=Екатеринбург+Космонавтов+50&z=16"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  title="Карта MedCenter"
                />
              </div>
              
              <div className="map-info">
                <h3>Мы на карте</h3>
                <p>г. Екатеринбург, ул. Космонавтов, 50</p>
                <div className="map-buttons">
                  <a 
                    href="https://yandex.ru/maps/54/yekaterinburg/house/prospekt_kosmonavtov_50/YkkYcAZkT0EGQFtsfXR4cXhrYg==/?indoorLevel=1&ll=60.614642%2C56.890486&pt=60.5974%2C56.8833&z=16.9" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn--map"
                  >
                    🗺️ Яндекс.Карты
                  </a>
                  <a 
                    href="https://2gis.ru/ekaterinburg/firm/1267165676601395?m=60.614554%2C56.890501%2F16" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn btn--map"
                  >
                    📍 2ГИС
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="contacts-form-section">
        <div className="container">
          <div className="form-wrapper">
            <div className="form-info">
              <h2>Напишите нам</h2>
              <p>Заполните форму, и мы свяжемся с вами в ближайшее время для ответа на ваши вопросы</p>
              
              <div className="form-features">
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <span>Быстрый ответ в течение часа</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <span>Консультация специалиста</span>
                </div>
                <div className="feature">
                  <span className="feature-icon">✓</span>
                  <span>Помощь с записью на приём</span>
                </div>
              </div>

              {/* Подсказки по заполнению */}
              <div className="form-hints">
                </div>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">
                    ФИО
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleNameChange}
                    onBlur={() => handleBlur('name')}
                    className={touched.name && errors.name ? 'input-error' : ''}
                    required
                    placeholder="Иванов Иван Иванович"
                    autoComplete="name"
                  />
                  {touched.name && errors.name && (
                    <span className="error-message">❌ {errors.name}</span>
                  )}
                  {touched.name && !errors.name && formData.name && (
                    <span className="success-message">✅ Корректно</span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="phone">
                    Телефон 
                    
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    onBlur={() => handleBlur('phone')}
                    className={touched.phone && errors.phone ? 'input-error' : ''}
                    required
                    placeholder="+7 (___) ___-__-__"
                    autoComplete="tel"
                  />
                  {touched.phone && errors.phone && (
                    <span className="error-message">❌ {errors.phone}</span>
                  )}
                  {touched.phone && !errors.phone && formData.phone && (
                    <span className="success-message">✅ Корректно</span>
                  )}
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Email
                  <span className="label-hint"> Необязательно</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleEmailChange}
                  onBlur={() => handleBlur('email')}
                  className={touched.email && errors.email ? 'input-error' : ''}
                  placeholder="example@mail.ru"
                  autoComplete="email"
                />
                {touched.email && errors.email && (
                  <span className="error-message">❌ {errors.email}</span>
                )}
                {touched.email && !errors.email && formData.email && (
                  <span className="success-message">✅ Корректно</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="message">
                  Сообщение *
                  <span className="label-hint"> Минимум 10 символов</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleMessageChange}
                  onBlur={() => handleBlur('message')}
                  className={touched.message && errors.message ? 'input-error' : ''}
                  required
                  rows="5"
                  placeholder="Ваш вопрос или сообщение..."
                />
                {touched.message && errors.message && (
                  <span className="error-message">❌ {errors.message}</span>
                )}
                {touched.message && !errors.message && formData.message && (
                  <span className="success-message">✅ Корректно</span>
                )}
                <div className="char-counter">
                  {formData.message.length} символов
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn--submit"
                disabled={formStatus === 'loading'}
              >
                {formStatus === 'loading' ? (
                  <>
                    <span className="loader"></span>
                    Отправка...
                  </>
                ) : (
                  'Отправить сообщение'
                )}
              </button>

              {formStatus === 'success' && (
                <div className="form-success">
                  ✅ Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.
                </div>
              )}

              <p className="form-privacy">
                Нажимая кнопку, вы соглашаетесь с 
                <a href="#privacy"> политикой конфиденциальности</a>
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="contacts-additional">
        <div className="container">
          <h2 className="section-title section-title--center">Дополнительная информация</h2>
          
          <div className="additional-grid">
            <div className="additional-card">
              <h3>🅿️ Парковка</h3>
              <p>Бесплатная парковка для пациентов на 50 мест. Въезд со стороны ул. Космонавтов.</p>
            </div>
            
            <div className="additional-card">
              <h3>♿ Доступная среда</h3>
              <p>Клиника оборудована пандусами, лифтами и специальными кабинетами для маломобильных граждан.</p>
            </div>
            
            <div className="additional-card">
              <h3>🏥 Стационар</h3>
              <p>Круглосуточный стационар на 30 койко-мест. Комфортные палаты различной категории.</p>
            </div>
            
            <div className="additional-card">
              <h3>🚑 Скорая помощь</h3>
              <p>Собственная служба скорой помощи. Выезд в течение 15 минут по городу.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contacts;