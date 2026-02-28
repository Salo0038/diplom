import React, { useState, useEffect, useMemo } from 'react';
import './Articles.scss';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

const Articles = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [articlesData, setArticlesData] = useState([]);

  // Загрузка статей из localStorage
  useEffect(() => {
    const storedArticles = JSON.parse(localStorage.getItem('medcenter_articles') || '[]');
    
    if (storedArticles.length === 0) {
      const demoArticles = [
        {
          id: 1,
          title: "Профилактика сердечно-сосудистых заболеваний",
          date: "15 Января 2024",
          category: "Кардиология",
          filter: "cardiology",
          image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
          excerpt: "Основные рекомендации по профилактике заболеваний сердца и сосудов.",
          readTime: "10 мин",
          pdfUrl: "/articles/cardiology-prevention.pdf",
          fileSize: "2.4 MB",
          createdAt: new Date().toISOString()
        },
        {
          id: 2,
          title: "Правильное питание для здоровья",
          date: "12 Января 2024",
          category: "Питание",
          filter: "nutrition",
          image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
          excerpt: "Сбалансированный рацион — основа здоровья. Советы диетолога.",
          readTime: "8 мин",
          pdfUrl: "/articles/healthy-nutrition.pdf",
          fileSize: "1.8 MB",
          createdAt: new Date().toISOString()
        },
        {
          id: 3,
          title: "Детская вакцинация: что нужно знать",
          date: "10 Января 2024",
          category: "Педиатрия",
          filter: "pediatrics",
          image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80",
          excerpt: "Полный гид по вакцинации детей. Календарь прививок.",
          readTime: "12 мин",
          pdfUrl: "/articles/child-vaccination.pdf",
          fileSize: "3.1 MB",
          createdAt: new Date().toISOString()
        }
      ];
      setArticlesData(demoArticles);
    } else {
      setArticlesData(storedArticles);
    }
  }, []);

  const filters = [
    { id: 'all', label: 'Все статьи', icon: '📚' },
    { id: 'cardiology', label: 'Кардиология', icon: '❤️' },
    { id: 'nutrition', label: 'Питание', icon: '🥗' },
    { id: 'pediatrics', label: 'Педиатрия', icon: '👶' },
    { id: 'immunity', label: 'Иммунитет', icon: '🛡️' },
    { id: 'endocrinology', label: 'Эндокринология', icon: '🔬' },
    { id: 'orthopedics', label: 'Ортопедия', icon: '🦴' },
    { id: 'dermatology', label: 'Дерматология', icon: '🧴' },
  ];

  const filteredArticles = useMemo(() => {
    let filtered = articlesData;
    
    if (activeFilter !== 'all') {
      filtered = filtered.filter(article => article.filter === activeFilter || article.category?.toLowerCase().includes(activeFilter));
    }
    
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(article => 
        article.title?.toLowerCase().includes(query) ||
        article.excerpt?.toLowerCase().includes(query) ||
        article.category?.toLowerCase().includes(query)
      );
    }
    
    return filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [activeFilter, searchQuery, articlesData]);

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

  const handleDownload = (article) => {
    try {
      if (article.pdfFile) {
        // Если файл загружен как base64
        const link = document.createElement('a');
        link.href = article.pdfFile;
        link.download = article.fileName || `${article.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else if (article.pdfUrl) {
        // Если указан URL
        const link = document.createElement('a');
        link.href = article.pdfUrl;
        link.download = article.fileName || `${article.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } else {
        // Демо-PDF если файла нет
        const pdfContent = `
МЕДИЦИНСКИЙ ЦЕНТР MedCenter

СТАТЬЯ: ${article.title}
Категория: ${article.category}
Дата: ${article.date || new Date(article.createdAt).toLocaleDateString('ru-RU')}

${article.excerpt}

---
Команда MedCenter
        `;

        const blob = new Blob([pdfContent], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${article.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error('Ошибка скачивания:', error);
      alert('❌ Ошибка при скачивании файла');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' });
  };

  return (
    <div className="articles-page">
      <Header />
      
      <section className="articles-hero">
        <div className="container">
          <h1 className="articles-hero__title">Полезные статьи</h1>
          <p className="articles-hero__subtitle">
            Экспертные материалы о здоровье от наших специалистов
          </p>
        </div>
      </section>

      <section className="articles-search-filter">
        <div className="container">
          <div className="search-filter-wrapper">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                className="search-input"
                placeholder="Поиск статей..."
                value={searchQuery}
                onChange={handleSearchChange}
              />
              {searchQuery && (
                <button className="clear-search" onClick={clearFilters}>
                  ✕
                </button>
              )}
            </div>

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

            <div className="search-results-info">
              <span className="results-count">{filteredArticles.length}</span>
              <span className="results-text">
                {activeFilter !== 'all' || searchQuery ? 'статей найдено' : 'всего статей'}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="articles-grid-section">
        <div className="container">
          {filteredArticles.length > 0 ? (
            <div className="articles-grid">
              {filteredArticles.map((article) => (
                <article key={article.id} className="article-card">
                  <div className="article-card__image-wrapper">
                    <img 
                      src={article.image || 'https://via.placeholder.com/400x300'} 
                      alt={article.title}
                      className="article-card__image"
                    />
                    <div className="article-card__category">{article.category}</div>
                  </div>
                  
                  <div className="article-card__content">
                    <div className="article-card__meta">
                      <span className="article-card__date">📅 {article.date || formatDate(article.createdAt)}</span>
                      {article.readTime && <span className="article-card__time">⏱️ {article.readTime}</span>}
                    </div>
                    
                    <h3 className="article-card__title">{article.title}</h3>
                    <p className="article-card__excerpt">{article.excerpt}</p>
                    
                    <div className="article-card__footer">
                      <div className="article-card__file-info">
                        <span className="file-icon">📄</span>
                        <span className="file-size">PDF, {article.fileSize || 'N/A'}</span>
                      </div>
                      <button 
                        className="article-card__btn"
                        onClick={() => handleDownload(article)}
                      >
                        <span className="download-icon">⬇️</span>
                        Скачать
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span className="no-results-icon">😕</span>
              <h3>Статьи не найдены</h3>
              <p>Попробуйте изменить поисковый запрос или выбрать другой фильтр</p>
              <button className="btn btn--reset" onClick={clearFilters}>
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Articles;