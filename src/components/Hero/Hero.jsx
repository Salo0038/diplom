import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Hero.scss';

const slides = [
  {
    title: "Забота о вашем здоровье",
    subtitle: "Современное оборудование и лучшие специалисты",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    btnText: "Наши услуги"
  },
  {
    title: "Точная диагностика",
    subtitle: "Лаборатория экспертного класса",
    image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    btnText: "Анализы"
  },
  {
    title: "Комфорт и безопасность",
    subtitle: "Индивидуальный подход к каждому пациенту",
    image: "https://images.unsplash.com/photo-1516574187841-69301976e499?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80",
    btnText: "Записаться"
  }
];

const Hero = () => {
  return (
    <section className="hero">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={0}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true}
        className="hero__slider"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div 
              className="hero__slide" 
              style={{ backgroundImage: `linear-gradient(rgba(20, 40, 80, 0.6), rgba(20, 40, 80, 0.4)), url(${slide.image})` }}
            >
              <div className="container hero__content">
                <h1 className="hero__title">{slide.title}</h1>
                <p className="hero__subtitle">{slide.subtitle}</p>
                <button className="btn">{slide.btnText}</button>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;