import React from 'react';
import './Services.scss';

const servicesData = [
  { title: "Терапия", desc: "Первичный осмотр и диагностика", icon: "🩺" },
  { title: "Стоматология", desc: "Лечение и протезирование зубов", icon: "🦷" },
  { title: "Кардиология", desc: "Здоровье вашего сердца", icon: "❤️" },
  { title: "Неврология", desc: "Лечение заболеваний нервной системы", icon: "🧠" },
  { title: "Педиатрия", desc: "Забота о самых маленьких", icon: "🧸" },
  { title: "Диагностика", desc: "МРТ, КТ, УЗИ и рентген", icon: "🔬" },
];

const Services = () => {
  return (
    <section id="services" className="services">
      <div className="container">
        <h2 className="section-title">Наши направления</h2>
        <div className="services__grid">
          {servicesData.map((item, index) => (
            <div key={index} className="service-card">
              <div className="service-card__icon">{item.icon}</div>
              <h3 className="service-card__title">{item.title}</h3>
              <p className="service-card__desc">{item.desc}</p>
              <a href="#" className="service-card__link">Подробнее →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;