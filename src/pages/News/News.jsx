import React, { useState, useEffect, useMemo } from 'react';
import './News.scss';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

const News = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [newsData, setNewsData] = useState([]);

  // Загрузка новостей из localStorage
  useEffect(() => {
    const storedNews = JSON.parse(localStorage.getItem('medcenter_news') || '[]');
    
    // Если новостей нет, создаём демо-данные
    if (storedNews.length === 0) {
      const demoNews = [
        {
          id: 1,
          title: "Новое оборудование для диагностики",
          date: "15 Января 2024",
          category: "Оборудование",
          filter: "equipment",
          image: "https://images.unsplash.com/photo-1516574187841-69301976e499?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
          excerpt: "В нашей клинике установлен новый аппарат МРТ последнего поколения с улучшенной точностью диагностики.",
          readTime: "3 мин",
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: "Бесплатный день здоровья",
          date: "12 Января 2024",
          category: "Акции",
          filter: "promotions",
          image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
          excerpt: "20 января приглашаем всех желающих на бесплатный приём терапевта и экспресс-анализы.",
          readTime: "2 мин",
          createdAt: new Date().toISOString()
        },
        {
          id: 3,
          title: "Новый специалист в команде",
          date: "10 Января 2024",
          category: "Команда",
          filter: "team",
          image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80",
          excerpt: "К нам присоединился доктор медицинских наук, кардиолог высшей категории Сергей Николаев.",
          readTime: "2 мин",
          createdAt: new Date().toISOString()
        }
      ];
      setNewsData(demoNews);
    } else {
      setNewsData(storedNews);
    }
  }, []);

  // Фильтры для кнопок
  const filters = [
    { id: 'all', label: 'Все новости', icon: '📰' },
    { id: 'clinic', label: 'Клиника', icon: '🏥' },
    { id: 'equipment', label: 'Оборудование', icon: '🔬' },
    { id: 'promotions', label: 'Акции', icon: '🎁' },
    { id: 'team', label: 'Команда', icon: '👨‍⚕️' },
    { id: 'info', label: 'Информация', icon: 'ℹ️' },
    { id: 'achievements', label: 'Достижения', icon: '🏆' },
  ];

  // Фильтрация новостей
  const filteredNews = useMemo(() => {
    let filtered = newsData;
    
    if (activeFilter !== 'all') {
      filtered = filtered.filter(news => news.filter === activeFilter || news.category?.toLowerCase().includes(activeFilter));
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(news => 
        news.title?.toLowerCase().includes(query) ||
        news.excerpt?.toLowerCase().includes(query) ||
        news.category?.toLowerCase().includes(query)
      );
    }
    
    return filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [activeFilter, searchQuery, newsData]);

  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const clearFilters = () => {
    setActiveFilter('all');
    setSearchQuery('');
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Оборудование': '#E8F5E9',
      'Акции': '#FFF3E0',
      'Команда': '#F3E5F5',
      'Информация': '#FFEBEE',
      'Достижения': '#FCE4EC',
      'Клиника': '#E3F2FD'
    };
    return colors[category] || '#F5F5F5';
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="news-page">
      <Header />
      
      {/* Hero Section */}
      <section className="news-hero">
        <div className="container">
          <h1 className="news-hero__title">Новости клиники</h1>
          <p className="news-hero__subtitle">
            Будьте в курсе последних событий и обновлений нашей клиники
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="news-search-filter">
        <div className="container">
          <div className="search-filter-wrapper">
            {/* Поиск */}
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Поиск новостей..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
              {searchQuery && (
                <button className="clear-search" onClick={clearFilters}>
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

            {/* Результаты */}
            <div className="search-results-info">
              <span className="results-count">{filteredNews.length}</span>
              <span className="results-text">
                {activeFilter !== 'all' || searchQuery ? 'новостей найдено' : 'всего новостей'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* News Grid */}
      <section className="news-grid-section">
        <div className="container">
          {filteredNews.length > 0 ? (
            <div className="news-grid">
              {filteredNews.map((news) => (
                <article key={news.id} className="news-card">
                  <div className="news-card__image-wrapper">
                    <img 
                      src={news.image || 'https://via.placeholder.com/600x400'} 
                      alt={news.title}
                      className="news-card__image"
                    />
                    <div 
                      className="news-card__category"
                      style={{ backgroundColor: getCategoryColor(news.category) }}
                    >
                      {news.category}
                    </div>
                  </div>
                  
                  <div className="news-card__content">
                    <div className="news-card__meta">
                      <span className="news-card__date">📅 {news.date || formatDate(news.createdAt)}</span>
                      {news.readTime && <span className="news-card__time">⏱️ {news.readTime}</span>}
                    </div>
                    
                    <h3 className="news-card__title">{news.title}</h3>
                    <p className="news-card__excerpt">{news.excerpt}</p>
                    
                    <button className="news-card__btn">
                      Читать далее
                      <span className="arrow">→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span className="no-results-icon">😕</span>
              <h3>Новости не найдены</h3>
              <p>Попробуйте изменить поисковый запрос или выбрать другой фильтр</p>
              <button className="btn btn--reset" onClick={clearFilters}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Load More / Pagination */}
      <section className="news-pagination">
        <div className="container">
          <button className="btn btn--load-more">
            Загрузить ещё новости
            <span className="arrow">↓</span>
          </button>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="news-subscribe">
        <div className="container">
          <div className="subscribe-box">
            <div className="subscribe-content">
              <h2>Подпишитесь на новости</h2>
              <p>Получайте актуальную информацию о скидках, акциях и новых услугах</p>
            </div>
            <form className="subscribe-form">
              <input 
                type="email" 
                placeholder="Ваш email" 
                className="subscribe-input"
              />
              <button type="submit" className="btn btn--subscribe">
                Подписаться
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default News;