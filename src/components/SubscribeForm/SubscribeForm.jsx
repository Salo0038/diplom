import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import './SubscribeForm.scss';

const SubscribeForm = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, success, error
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          user_email: email,
          user_name: email.split('@')[0], // Берем имя из почты
          message: 'Спасибо за подписку на новости MedCenter!'
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setStatus('success');
      setMessage('✅ Письмо отправлено! Проверьте почту.');
      setEmail('');
    } catch (error) {
      setStatus('error');
      setMessage('❌ Ошибка отправки. Попробуйте позже.');
      console.error('EmailJS Error:', error);
    }

    // Сброс сообщения через 5 секунд
    setTimeout(() => {
      setStatus('idle');
      setMessage('');
    }, 5000);
  };

  return (
    <section className="news-subscribe">
      <div className="container">
        <div className="subscribe-box">
          <div className="subscribe-content">
            <h2>Подпишитесь на новости</h2>
            <p>Получайте актуальную информацию о скидках, акциях и новых услугах</p>
          </div>
          
          <form className="subscribe-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Ваш email" 
              className="subscribe-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={status === 'loading'}
            />
            <button 
              type="submit" 
              className="btn btn--subscribe"
              disabled={status === 'loading'}
            >
              {status === 'loading' ? 'Отправка...' : 'Подписаться'}
            </button>
          </form>

          {message && (
            <div className={`subscribe-message ${status}`}>
              {message}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SubscribeForm;