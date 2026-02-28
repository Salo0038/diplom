import React from 'react';
import './InfoCards.scss';

const infoCardsData = [
  {
    title: "Онлайн-запись",
    description: "Запишитесь на приём к врачу через сайт или мобильное приложение без очередей",
    icon: "📅",
    color: "#E3F2FD"
  },
  {
    title: "Страховая медицина",
    description: "Работаем с ОМС и ДМС. Бесплатные консультации по полису обязательного страхования",
    icon: "🏥",
    color: "#E8F5E9"
  },
  {
    title: "Скидки пенсионерам",
    description: "Специальные цены на услуги для пенсионеров и льготных категорий граждан",
    icon: "💚",
    color: "#FFF3E0"
  },
  {
    title: "Детский приём",
    description: "Опытные педиатры и детские специалисты. Приём детей от 0 до 18 лет",
    icon: "👶",
    color: "#FCE4EC"
  },
  {
    title: "Диагностика",
    description: "Современное оборудование для УЗИ, рентгена, МРТ и лабораторных исследований",
    icon: "🔬",
    color: "#F3E5F5"
  },
  {
    title: "Вызов врача на дом",
    description: "Если вы не можете прийти в клинику, наш врач приедет к вам домой",
    icon: "🏠",
    color: "#E0F2F1"
  }
];

const InfoCards = () => {
  return (
    <section className="info-cards">
      <div className="container">
        <h2 className="section-title">Почему выбирают нас</h2>
        <p className="section-subtitle">Заботимся о вашем здоровье с 2005 года</p>
        
        <div className="info-cards__grid">
          {infoCardsData.map((card, index) => (
            <div key={index} className="info-card">
              <div 
                className="info-card__icon-wrapper"
                style={{ backgroundColor: card.color }}
              >
                <span className="info-card__icon">{card.icon}</span>
              </div>
              <h3 className="info-card__title">{card.title}</h3>
              <p className="info-card__description">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InfoCards;