import React, { useState, useMemo } from 'react';
import './Services.scss';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

const Services = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  // Категории услуг с подпунктами
  const serviceCategories = [
    {
      id: 1,
      title: "Терапия",
      icon: "🩺",
      color: "#E3F2FD",
      filter: "therapy",
      description: "Первичная диагностика и лечение заболеваний",
      subServices: [
        "Первичный приём терапевта",
        "Повторный приём",
        "Вызов врача на дом",
        "Оформление больничных листов",
        "Профилактические осмотры"
      ]
    },
    {
      id: 2,
      title: "Стоматология",
      icon: "🦷",
      color: "#E8F5E9",
      filter: "dentistry",
      description: "Все виды стоматологических услуг",
      subServices: [
        "Лечение кариеса",
        "Протезирование зубов",
        "Отбеливание",
        "Имплантация",
        "Детская стоматология"
      ]
    },
    {
      id: 3,
      title: "Кардиология",
      icon: "❤️",
      color: "#FFEBEE",
      filter: "cardiology",
      description: "Диагностика и лечение сердечно-сосудистых заболеваний",
      subServices: [
        "ЭКГ",
        "Холтеровское мониторирование",
        "УЗИ сердца",
        "Консультация кардиолога",
        "Лечение гипертонии"
      ]
    },
    {
      id: 4,
      title: "Неврология",
      icon: "🧠",
      color: "#F3E5F5",
      filter: "neurology",
      description: "Лечение заболеваний нервной системы",
      subServices: [
        "Консультация невролога",
        "Лечение головных болей",
        "Реабилитация после инсульта",
        "Лечение остеохондроза",
        "Диагностика нарушений сна"
      ]
    },
    {
      id: 5,
      title: "Педиатрия",
      icon: "👶",
      color: "#FFF3E0",
      filter: "pediatrics",
      description: "Забота о здоровье детей от 0 до 18 лет",
      subServices: [
        "Плановые осмотры",
        "Вакцинация",
        "Лечение детских заболеваний",
        "Справки для сада и школы",
        "Вызов педиатра на дом"
      ]
    },
    {
      id: 6,
      title: "Диагностика",
      icon: "🔬",
      color: "#E0F2F1",
      filter: "diagnostics",
      description: "Современные методы диагностики",
      subServices: [
        "УЗИ всех органов",
        "Рентген",
        "МРТ и КТ",
        "Лабораторные анализы",
        "Эндоскопия"
      ]
    },
    {
      id: 7,
      title: "Гинекология",
      icon: "🌸",
      color: "#FCE4EC",
      filter: "gynecology",
      description: "Женское здоровье и планирование семьи",
      subServices: [
        "Консультация гинеколога",
        "УЗИ органов малого таза",
        "Ведение беременности",
        "Лечение заболеваний",
        "Кольпоскопия"
      ]
    },
    {
      id: 8,
      title: "Офтальмология",
      icon: "👁️",
      color: "#E8EAF6",
      filter: "ophthalmology",
      description: "Диагностика и лечение заболеваний глаз",
      subServices: [
        "Проверка зрения",
        "Лечение глаукомы",
        "Лечение катаракты",
        "Подбор очков и линз",
        "Детская офтальмология"
      ]
    },
    {
      id: 9,
      title: "Психиатрия и наркология",
      icon: "🏥",
      color: "#FFF8E1",
      filter: "psychiatry",
      description: "Конфиденциальная помощь при психических расстройствах и зависимостях",
      subServices: [
        "Консультация психиатра",
        "Лечение депрессии и тревожных расстройств",
        "Помощь при алкогольной зависимости",
        "Лечение наркотической зависимости",
        "Кодирование от алкоголизма",
        "Реабилитация и психотерапия",
        "Экстренная наркологическая помощь",
        "Анонимное лечение"
      ]
    },
    {
      id: 10,
      title: "Хирургия",
      icon: "🔪",
      color: "#FFECB3",
      filter: "surgery",
      description: "Плановые и экстренные хирургические вмешательства",
      subServices: [
        "Общая хирургия",
        "Лапароскопические операции",
        "Удаление новообразований",
        "Пластическая хирургия",
        "Послеоперационное наблюдение"
      ]
    },
    {
      id: 11,
      title: "Дерматология",
      icon: "🧴",
      color: "#F8BBD0",
      filter: "dermatology",
      description: "Лечение заболеваний кожи, волос и ногтей",
      subServices: [
        "Консультация дерматолога",
        "Лечение акне",
        "Удаление родинок",
        "Лечение грибковых заболеваний",
        "Косметологические процедуры"
      ]
    },
    {
      id: 12,
      title: "Ортопедия",
      icon: "🦴",
      color: "#C8E6C9",
      filter: "orthopedics",
      description: "Лечение заболеваний опорно-двигательного аппарата",
      subServices: [
        "Консультация ортопеда",
        "Лечение артрита и артроза",
        "Протезирование суставов",
        "Лечение сколиоза",
        "Спортивные травмы"
      ]
    }
  ];

  // Фильтры для кнопок
  const filters = [
    { id: 'all', label: 'Все услуги', icon: '📋' },
    { id: 'therapy', label: 'Терапия', icon: '🩺' },
    { id: 'dentistry', label: 'Стоматология', icon: '🦷' },
    { id: 'diagnostics', label: 'Диагностика', icon: '🔬' },
    { id: 'surgery', label: 'Хирургия', icon: '🔪' },
    { id: 'pediatrics', label: 'Педиатрия', icon: '👶' },
  ];

  // Фильтрация и поиск
  const filteredServices = useMemo(() => {
    return serviceCategories.filter((category) => {
      // Фильтр по категории
      const matchesFilter = activeFilter === 'all' || category.filter === activeFilter;
      
      // Поиск по названию категории
      const matchesSearchTitle = category.title.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Поиск по описанию
      const matchesSearchDesc = category.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // Поиск по подпунктам услуг
      const matchesSubServices = category.subServices.some(service =>
        service.toLowerCase().includes(searchQuery.toLowerCase())
      );
      
      const matchesSearch = matchesSearchTitle || matchesSearchDesc || matchesSubServices;
      
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery, serviceCategories]);

  const handleMouseEnter = (id) => {
    setActiveDropdown(id);
  };

  const handleMouseLeave = () => {
    setActiveDropdown(null);
  };

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  return (
    <div className="services-page">
      <Header />
      
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <h1 className="services-hero__title">Наши услуги</h1>
          <p className="services-hero__subtitle">
            Полный спектр медицинских услуг для всей семьи
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="services-search-filter">
        <div className="container">
          <div className="search-filter-wrapper">
            {/* Поиск */}
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Поиск услуг (например: УЗИ, кардиолог, анализы)..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
              {searchQuery && (
                <button className="clear-search" onClick={clearSearch}>
                  ✕
                </button>
              )}
            </div>

            {/* Фильтры */}
            <div className="filter-buttons">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  className={`filter-btn ${activeFilter === filter.id ? 'filter-btn--active' : ''}`}
                  onClick={() => handleFilterChange(filter.id)}
                >
                  <span className="filter-icon">{filter.icon}</span>
                  <span className="filter-label">{filter.label}</span>
                </button>
              ))}
            </div>

            {/* Результаты поиска */}
            <div className="search-results-info">
              <span className="results-count">{filteredServices.length}</span>
              <span className="results-text">
                {searchQuery || activeFilter !== 'all' 
                  ? 'найдено' 
                  : 'всего услуг'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Categories */}
      <section className="services-categories">
        <div className="container">
          {filteredServices.length > 0 ? (
            <div className="services-grid">
              {filteredServices.map((category) => (
                <div 
                  key={category.id}
                  className="service-category-card"
                  onMouseEnter={() => handleMouseEnter(category.id)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div 
                    className="service-category-card__icon-wrapper"
                    style={{ backgroundColor: category.color }}
                  >
                    <span className="service-category-card__icon">{category.icon}</span>
                  </div>
                  <h3 className="service-category-card__title">{category.title}</h3>
                  <p className="service-category-card__description">{category.description}</p>
                  
                  {/* Выпадающий список */}
                  <div 
                    className={`service-category-card__dropdown ${
                      activeDropdown === category.id ? 'dropdown-active' : ''
                    }`}
                  >
                    <div className="dropdown-header">
                      <span>📋</span>
                      <span>Список услуг</span>
                    </div>
                    <ul className="dropdown-list">
                      {category.subServices.map((service, index) => (
                        <li key={index} className="dropdown-item">
                          <span className="check-icon">✓</span>
                          {service}
                        </li>
                      ))}
                    </ul>
                    <button className="dropdown-btn">
                      Записаться на приём
                      <span className="arrow">→</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span className="no-results-icon">😕</span>
              <h3>Ничего не найдено</h3>
              <p>Попробуйте изменить поисковый запрос или выбрать другой фильтр</p>
              <button className="btn btn--reset" onClick={() => {
                setSearchQuery('');
                setActiveFilter('all');
              }}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Price Section */}
      <section className="services-price">
        <div className="container">
          <h2 className="section-title section-title--center">Стоимость услуг</h2>
          <div className="price-grid">
            <div className="price-card">
              <h3>Первичный приём</h3>
              <div className="price-value">от 1500 ₽</div>
              <p>Консультация специалиста + осмотр</p>
            </div>
            <div className="price-card price-card--featured">
              <div className="featured-badge">Популярное</div>
              <h3>Комплексная диагностика</h3>
              <div className="price-value">от 5000 ₽</div>
              <p>Полное обследование организма</p>
            </div>
            <div className="price-card">
              <h3>Повторный приём</h3>
              <div className="price-value">от 1000 ₽</div>
              <p>Контрольный осмотр и коррекция лечения</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="services-faq">
        <div className="container">
          <h2 className="section-title section-title--center">Частые вопросы</h2>
          <div className="faq-grid">
            <div className="faq-item">
              <h3>Как записаться на приём?</h3>
              <p>Вы можете записаться через сайт, по телефону или в мобильном приложении.</p>
            </div>
            <div className="faq-item">
              <h3>Принимаете ли вы по ОМС?</h3>
              <p>Да, мы работаем с полисами обязательного медицинского страхования.</p>
            </div>
            <div className="faq-item">
              <h3>Есть ли скидки?</h3>
              <p>Предоставляем скидки пенсионерам, многодетным семьям и при комплексном обследовании.</p>
            </div>
            <div className="faq-item">
              <h3>Можно ли вызвать врача на дом?</h3>
              <p>Да, услуга вызова врача на дом доступна для всех категорий пациентов.</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;