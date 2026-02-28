import React from 'react';
import './About.scss';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

const About = () => {
  return (
    <div className="about-page">
      <Header />
      
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="about-hero__title">О нашей клинике</h1>
          <p className="about-hero__subtitle">
            Более 18 лет заботимся о здоровье вас и ваших близких
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-mission">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-content">
              <h2 className="section-title">Наша миссия</h2>
              <p className="mission-text">
                Мы стремимся сделать качественную медицинскую помощь доступной 
                для каждого пациента. Наша цель — не просто лечить болезни, 
                а помогать людям сохранять здоровье и высокое качество жизни.
              </p>
              <p className="mission-text">
                Мы объединяем передовые медицинские технологии с человеческим 
                отношением к каждому пациенту.
              </p>
              
              <div className="mission-values">
                <div className="value-item">
                  <span className="value-icon">✓</span>
                  <span>Индивидуальный подход</span>
                </div>
                <div className="value-item">
                  <span className="value-icon">✓</span>
                  <span>Современное оборудование</span>
                </div>
                <div className="value-item">
                  <span className="value-icon">✓</span>
                  <span>Опытные специалисты</span>
                </div>
                <div className="value-item">
                  <span className="value-icon">✓</span>
                  <span>Доступные цены</span>
                </div>
              </div>
            </div>
            <div className="mission-image">
              <img 
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Наша клиника" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="about-stats">
        <div className="container">
          <h2 className="section-title section-title--center">Наши достижения</h2>
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">18+</div>
              <div className="stat-label">лет успешной работы</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">врачей специалистов</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100+</div>
              <div className="stat-label">видов услуг</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50000+</div>
              <div className="stat-label">довольных пациентов</div>
            </div>
          </div>
        </div>
      </section>

      {/* History Timeline */}
      <section className="about-history">
        <div className="container">
          <h2 className="section-title section-title--center">История клиники</h2>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-year">2005</div>
              <div className="timeline-content">
                <h3>Открытие клиники</h3>
                <p>Основание медицинского центра с 5 специалистами</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2010</div>
              <div className="timeline-content">
                <h3>Расширение</h3>
                <p>Открытие отделения диагностики и лаборатории</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2015</div>
              <div className="timeline-content">
                <h3>Новое оборудование</h3>
                <p>Установка аппаратов МРТ и КТ последнего поколения</p>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-year">2023</div>
              <div className="timeline-content">
                <h3>Признание</h3>
                <p>Получение награды "Лучшая клиника года"</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <div className="container">
          <h2 className="section-title section-title--center">Руководство клиники</h2>
          <div className="team-grid">
            <div className="team-card">
              <div className="team-photo">
                <img 
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" 
                  alt="Главный врач" 
                />
              </div>
              <h3 className="team-name">Александр Петров</h3>
              <p className="team-position">Главный врач</p>
              <p className="team-desc">Доктор медицинских наук, стаж 25 лет</p>
            </div>
            
            <div className="team-card">
              <div className="team-photo">
                <img 
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" 
                  alt="Заместитель" 
                />
              </div>
              <h3 className="team-name">Елена Смирнова</h3>
              <p className="team-position">Заместитель главного врача</p>
              <p className="team-desc">Кандидат медицинских наук, стаж 20 лет</p>
            </div>
            
            <div className="team-card">
              <div className="team-photo">
                <img 
                  src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80" 
                  alt="Заведующий" 
                />
              </div>
              <h3 className="team-name">Михаил Иванов</h3>
              <p className="team-position">Заведующий отделением диагностики</p>
              <p className="team-desc">Врач высшей категории, стаж 18 лет</p>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="about-certificates">
        <div className="container">
          <h2 className="section-title section-title--center">Лицензии и сертификаты</h2>
          <p className="certificates-subtitle">
            Наша деятельность лицензирована и соответствует всем стандартам качества
          </p>
          <div className="certificates-grid">
            <div className="certificate-item">
              <div className="certificate-placeholder">
                <span>📜</span>
                <p>Лицензия на медицинскую деятельность</p>
              </div>
            </div>
            <div className="certificate-item">
              <div className="certificate-placeholder">
                <span>🏆</span>
                <p>Сертификат качества ISO 9001</p>
              </div>
            </div>
            <div className="certificate-item">
              <div className="certificate-placeholder">
                <span>✓</span>
                <p>Аккредитация Минздрава РФ</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;