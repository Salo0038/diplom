import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { formatPhone, formatSnils } from '../../utils/validation';
import './Appointment.scss';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

const Appointment = () => {
  const { isAuthenticated, user, updateProfile } = useAuth();
  const navigate = useNavigate();

  // Полная база врачей со специальностями и услугами
  const doctors = [
    { 
      id: 1, 
      name: 'Иванов Иван Иванович', 
      specialty: 'Терапия',
      services: [1, 2, 3, 4, 8] 
    },
    { 
      id: 2, 
      name: 'Петрова Анна Сергеевна', 
      specialty: 'Педиатрия',
      services: [1, 2, 5, 9, 10] 
    },
    { 
      id: 3, 
      name: 'Сидоров Петр Александрович', 
      specialty: 'Кардиология',
      services: [1, 2, 6, 11, 12, 13] 
    },
    { 
      id: 4, 
      name: 'Козлова Ольга Михайловна', 
      specialty: 'Стоматология',
      services: [14, 15, 16, 17, 18] 
    },
    { 
      id: 5, 
      name: 'Николаев Сергей Владимирович', 
      specialty: 'Неврология',
      services: [1, 2, 19, 20, 21] 
    },
    { 
      id: 6, 
      name: 'Смирнова Елена Дмитриевна', 
      specialty: 'Гинекология',
      services: [1, 2, 22, 23, 24] 
    },
    { 
      id: 7, 
      name: 'Волков Дмитрий Игоревич', 
      specialty: 'Хирургия',
      services: [1, 25, 26, 27, 28] 
    },
    { 
      id: 8, 
      name: 'Лебедева Мария Андреевна', 
      specialty: 'Офтальмология',
      services: [1, 2, 29, 30, 31] 
    },
    { 
      id: 9, 
      name: 'Соколов Игорь Петрович', 
      specialty: 'Ортопедия',
      services: [1, 2, 32, 33, 34] 
    },
    { 
      id: 10, 
      name: 'Новикова Екатерина Сергеевна', 
      specialty: 'Дерматология',
      services: [1, 2, 35, 36, 37] 
    },
  ];

  // Все возможные услуги
  const allServices = [
    { id: 1, name: 'Первичный приём', price: 1500, specialty: 'general' },
    { id: 2, name: 'Повторный приём', price: 1000, specialty: 'general' },
    { id: 3, name: 'УЗИ диагностика', price: 2000, specialty: 'therapy' },
    { id: 4, name: 'Лабораторные анализы', price: 800, specialty: 'therapy' },
    { id: 5, name: 'Вакцинация', price: 1200, specialty: 'pediatrics' },
    { id: 6, name: 'ЭКГ', price: 600, specialty: 'cardiology' },
    { id: 7, name: 'Холтеровское мониторирование', price: 2500, specialty: 'cardiology' },
    { id: 8, name: 'Оформление больничного', price: 500, specialty: 'therapy' },
    { id: 9, name: 'Плановый осмотр', price: 1000, specialty: 'pediatrics' },
    { id: 10, name: 'Справка для сада/школы', price: 800, specialty: 'pediatrics' },
    { id: 11, name: 'УЗИ сердца', price: 2500, specialty: 'cardiology' },
    { id: 12, name: 'Суточное мониторирование АД', price: 1500, specialty: 'cardiology' },
    { id: 13, name: 'Консультация кардиолога', price: 2000, specialty: 'cardiology' },
    { id: 14, name: 'Лечение кариеса', price: 3000, specialty: 'dentistry' },
    { id: 15, name: 'Профессиональная чистка', price: 4000, specialty: 'dentistry' },
    { id: 16, name: 'Удаление зуба', price: 2500, specialty: 'dentistry' },
    { id: 17, name: 'Имплантация', price: 25000, specialty: 'dentistry' },
    { id: 18, name: 'Отбеливание зубов', price: 8000, specialty: 'dentistry' },
    { id: 19, name: 'Консультация невролога', price: 2000, specialty: 'neurology' },
    { id: 20, name: 'ЛФК', price: 1500, specialty: 'neurology' },
    { id: 21, name: 'Массаж лечебный', price: 2000, specialty: 'neurology' },
    { id: 22, name: 'УЗИ органов малого таза', price: 2000, specialty: 'gynecology' },
    { id: 23, name: 'Кольпоскопия', price: 1800, specialty: 'gynecology' },
    { id: 24, name: 'Ведение беременности', price: 3000, specialty: 'gynecology' },
    { id: 25, name: 'Малая хирургия', price: 5000, specialty: 'surgery' },
    { id: 26, name: 'Удаление новообразований', price: 4000, specialty: 'surgery' },
    { id: 27, name: 'Перевязка', price: 800, specialty: 'surgery' },
    { id: 28, name: 'Вскрытие абсцесса', price: 3500, specialty: 'surgery' },
    { id: 29, name: 'Проверка зрения', price: 1000, specialty: 'ophthalmology' },
    { id: 30, name: 'Подбор очков', price: 800, specialty: 'ophthalmology' },
    { id: 31, name: 'Лечение глаукомы', price: 2500, specialty: 'ophthalmology' },
    { id: 32, name: 'Рентген суставов', price: 1500, specialty: 'orthopedics' },
    { id: 33, name: 'Лечение переломов', price: 3000, specialty: 'orthopedics' },
    { id: 34, name: 'Протезирование суставов', price: 15000, specialty: 'orthopedics' },
    { id: 35, name: 'Консультация дерматолога', price: 1800, specialty: 'dermatology' },
    { id: 36, name: 'Удаление родинок', price: 2000, specialty: 'dermatology' },
    { id: 37, name: 'Лечение акне', price: 2500, specialty: 'dermatology' },
  ];

  // Состояние формы
  const [patientType, setPatientType] = useState('self');
  const [selectedDoctor, setSelectedDoctor] = useState('');
  const [selectedServices, setSelectedServices] = useState([]);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookedSlots, setBookedSlots] = useState([]);
  
  const [formData, setFormData] = useState({
    name: '',
    snils: '',
    phone: '',
    email: '',
    childName: '',
    childAge: '',
    otherName: '',
    otherSnils: '',
    otherPhone: '',
    otherEmail: ''
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [appointmentId, setAppointmentId] = useState(null);
  const [showTimeSlots, setShowTimeSlots] = useState(false);

  // Получение доступных услуг для выбранного врача
  const getAvailableServices = () => {
    if (!selectedDoctor) return [];
    
    const doctor = doctors.find(d => d.id === parseInt(selectedDoctor));
    if (!doctor) return [];
    
    return allServices.filter(service => doctor.services.includes(service.id));
  };

  // Загрузка забронированных слотов
  useEffect(() => {
    const appointments = JSON.parse(localStorage.getItem('medcenter_appointments') || '[]');
    setBookedSlots(appointments);
  }, [selectedDoctor, selectedDate, status]);

  // Показывать слоты времени когда выбран врач и дата
  useEffect(() => {
    if (selectedDoctor && selectedDate) {
      setShowTimeSlots(true);
    } else {
      setShowTimeSlots(false);
      setSelectedTime('');
    }
  }, [selectedDoctor, selectedDate]);

  // Обновление данных пользователя
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/');
      return;
    }

    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        snils: user.snils || '',
        phone: user.phone || '',
        email: user.email || ''
      }));
    }
  }, [isAuthenticated, user, navigate]);

  // Проверка доступности времени
  const isTimeSlotBooked = (doctorId, date, time) => {
    return bookedSlots.some(apt => 
      apt.doctor.id === doctorId && 
      apt.date === date && 
      apt.time === time
    );
  };

  // Генерация временных слотов
  const generateTimeSlots = () => {
    const slots = [];
    const startHour = 8;
    const endHour = 20;
    
    for (let hour = startHour; hour < endHour; hour++) {
      const timeString = `${hour.toString().padStart(2, '0')}:00`;
      const isBooked = selectedDoctor && selectedDate && 
        isTimeSlotBooked(parseInt(selectedDoctor), selectedDate, timeString);
      
      slots.push({
        time: timeString,
        booked: isBooked
      });
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots();

  // Обработчики
  const handleDoctorChange = (e) => {
    setSelectedDoctor(e.target.value);
    setSelectedServices([]);
    setSelectedTime('');
    setErrors(prev => ({ ...prev, doctor: '', time: '' }));
  };

  const handleServiceToggle = (serviceId) => {
    setSelectedServices(prev => 
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
    setErrors(prev => ({ ...prev, services: '' }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    
    if (name === 'phone' || name === 'otherPhone') {
      formattedValue = formatPhone(value);
    }
    
    if (name === 'snils' || name === 'otherSnils') {
      formattedValue = formatSnils(value);
    }
    
    setFormData(prev => ({ ...prev, [name]: formattedValue }));
    
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);
    setSelectedTime('');
    setErrors(prev => ({ ...prev, date: '', time: '' }));
  };

  const handleTimeSelect = (time) => {
    const doctorId = parseInt(selectedDoctor);
    if (!isTimeSlotBooked(doctorId, selectedDate, time)) {
      setSelectedTime(time);
      setErrors(prev => ({ ...prev, time: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    console.log('🔍 Валидация формы...');
    console.log('Врач:', selectedDoctor);
    console.log('Дата:', selectedDate);
    console.log('Время:', selectedTime);
    console.log('Услуги:', selectedServices);

    if (!selectedDoctor) {
      newErrors.doctor = 'Выберите врача';
    }

    if (!selectedDate) {
      newErrors.date = 'Выберите дату';
    }

    if (!selectedTime) {
      newErrors.time = 'Выберите время';
    }

    if (selectedServices.length === 0) {
      newErrors.services = 'Выберите хотя бы одну услугу';
    }

    if (patientType === 'self') {
      if (!formData.name.trim()) newErrors.name = 'Введите ФИО';
      if (!formData.snils.trim()) newErrors.snils = 'Введите СНИЛС';
      if (!formData.phone.trim()) newErrors.phone = 'Введите телефон';
    } else if (patientType === 'other') {
      if (!formData.otherName.trim()) newErrors.otherName = 'Введите ФИО';
      if (!formData.otherSnils.trim()) newErrors.otherSnils = 'Введите СНИЛС';
      if (!formData.otherPhone.trim()) newErrors.otherPhone = 'Введите телефон';
    } else if (patientType === 'child') {
      if (!formData.childName.trim()) newErrors.childName = 'Введите ФИО ребенка';
      if (!formData.childAge.trim()) newErrors.childAge = 'Введите возраст';
      if (!formData.phone.trim()) newErrors.phone = 'Введите телефон родителя';
    }

    setErrors(newErrors);
    console.log('Ошибки:', newErrors);
    
    const isValid = Object.keys(newErrors).length === 0;
    console.log('Форма валидна:', isValid);
    
    return isValid;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    console.log('📝 Отправка формы...');
    
    if (!validateForm()) {
      console.log('❌ Валидация не пройдена');
      // Прокрутка к первой ошибке
      const firstError = document.querySelector('.error-message');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    // Проверка на двойное бронирование
    const doctorId = parseInt(selectedDoctor);
    if (isTimeSlotBooked(doctorId, selectedDate, selectedTime)) {
      setErrors({ time: 'Это время уже забронировано. Выберите другое.' });
      return;
    }

    setStatus('loading');

    await new Promise(resolve => setTimeout(resolve, 1500));

    const doctor = doctors.find(d => d.id === doctorId);
    const services = allServices.filter(s => selectedServices.includes(s.id));

    const newAppointment = {
      id: Date.now(),
      userId: user.id,
      patientType,
      patient: patientType === 'self' ? {
        name: formData.name,
        snils: formData.snils,
        phone: formData.phone,
        email: formData.email
      } : patientType === 'other' ? {
        name: formData.otherName,
        snils: formData.otherSnils,
        phone: formData.otherPhone,
        email: formData.otherEmail
      } : {
        name: formData.childName,
        age: formData.childAge,
        phone: formData.phone,
        email: formData.email
      },
      doctor: {
        id: doctor.id,
        name: doctor.name,
        specialty: doctor.specialty
      },
      services: services,
      date: selectedDate,
      time: selectedTime,
      totalPrice: services.reduce((sum, s) => sum + s.price, 0),
      status: 'active',
      createdAt: new Date().toISOString()
    };

    const appointments = JSON.parse(localStorage.getItem('medcenter_appointments') || '[]');
    appointments.push(newAppointment);
    localStorage.setItem('medcenter_appointments', JSON.stringify(appointments));

    if (patientType === 'self') {
      updateProfile({
        name: formData.name,
        snils: formData.snils,
        phone: formData.phone,
        email: formData.email
      });
    }

    setAppointmentId(newAppointment.id);
    setStatus('success');

    setTimeout(() => {
      navigate('/');
    }, 3000);
  };

  const calculateTotalPrice = () => {
    const services = getAvailableServices();
    return services
      .filter(s => selectedServices.includes(s.id))
      .reduce((total, service) => total + service.price, 0);
  };

  if (!isAuthenticated) {
    return null;
  }

  const availableServices = getAvailableServices();
  const minDate = new Date().toISOString().split('T')[0];

  return (
    <div className="appointment-page">
      <Header />
      
      <section className="appointment-hero">
        <div className="container">
          <h1 className="appointment-hero__title">Запись на приём</h1>
          <p className="appointment-hero__subtitle">
            Заполните форму для записи к врачу
          </p>
        </div>
      </section>

      <section className="appointment-form-section">
        <div className="container">
          {status === 'success' ? (
            <div className="appointment-success">
              <span className="success-icon">✅</span>
              <h2>Запись успешно оформлена!</h2>
              <p>Номер вашей записи: <strong>#{appointmentId}</strong></p>
              <p className="redirect-message">Перенаправление на главную...</p>
            </div>
          ) : (
            <form className="appointment-form" onSubmit={handleSubmit} noValidate>
              {/* Тип пациента */}
              <div className="form-section">
                <h3 className="section-title">👤 Кто будет на приёме?</h3>
                <div className="patient-type-selector">
                  <label className={`patient-type-option ${patientType === 'self' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="patientType"
                      value="self"
                      checked={patientType === 'self'}
                      onChange={() => setPatientType('self')}
                    />
                    <span className="option-icon">👤</span>
                    <span className="option-label">Я</span>
                  </label>

                  <label className={`patient-type-option ${patientType === 'other' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="patientType"
                      value="other"
                      checked={patientType === 'other'}
                      onChange={() => setPatientType('other')}
                    />
                    <span className="option-icon">👨‍🦱</span>
                    <span className="option-label">Другой взрослый</span>
                  </label>

                  <label className={`patient-type-option ${patientType === 'child' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="patientType"
                      value="child"
                      checked={patientType === 'child'}
                      onChange={() => setPatientType('child')}
                    />
                    <span className="option-icon">👶</span>
                    <span className="option-label">Ребенок</span>
                  </label>
                </div>
              </div>

              {/* Данные пациента */}
              <div className="form-section">
                <h3 className="section-title">📋 Данные пациента</h3>
                
                {patientType === 'self' && (
                  <div className="form-grid">
                    <div className="form-group">
                      <label>ФИО *</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className={errors.name ? 'input-error' : ''}
                        placeholder="Иванов Иван Иванович"
                      />
                      {errors.name && <span className="error-message">❌ {errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label>СНИЛС *</label>
                      <input
                        type="text"
                        name="snils"
                        value={formData.snils}
                        onChange={handleInputChange}
                        className={errors.snils ? 'input-error' : ''}
                        placeholder="xxx-xxx-xxx xx"
                      />
                      {errors.snils && <span className="error-message">❌ {errors.snils}</span>}
                    </div>

                    <div className="form-group">
                      <label>Телефон *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={errors.phone ? 'input-error' : ''}
                        placeholder="+7 (___) ___-__-__"
                      />
                      {errors.phone && <span className="error-message">❌ {errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label>Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="example@mail.ru"
                      />
                    </div>
                  </div>
                )}

                {patientType === 'other' && (
                  <div className="form-grid">
                    <div className="form-group">
                      <label>ФИО пациента *</label>
                      <input
                        type="text"
                        name="otherName"
                        value={formData.otherName}
                        onChange={handleInputChange}
                        className={errors.otherName ? 'input-error' : ''}
                        placeholder="Иванов Иван Иванович"
                      />
                      {errors.otherName && <span className="error-message">❌ {errors.otherName}</span>}
                    </div>

                    <div className="form-group">
                      <label>СНИЛС пациента *</label>
                      <input
                        type="text"
                        name="otherSnils"
                        value={formData.otherSnils}
                        onChange={handleInputChange}
                        className={errors.otherSnils ? 'input-error' : ''}
                        placeholder="xxx-xxx-xxx xx"
                      />
                      {errors.otherSnils && <span className="error-message">❌ {errors.otherSnils}</span>}
                    </div>

                    <div className="form-group">
                      <label>Телефон пациента *</label>
                      <input
                        type="tel"
                        name="otherPhone"
                        value={formData.otherPhone}
                        onChange={handleInputChange}
                        className={errors.otherPhone ? 'input-error' : ''}
                        placeholder="+7 (___) ___-__-__"
                      />
                      {errors.otherPhone && <span className="error-message">❌ {errors.otherPhone}</span>}
                    </div>

                    <div className="form-group">
                      <label>Email пациента</label>
                      <input
                        type="email"
                        name="otherEmail"
                        value={formData.otherEmail}
                        onChange={handleInputChange}
                        placeholder="example@mail.ru"
                      />
                    </div>
                  </div>
                )}

                {patientType === 'child' && (
                  <div className="form-grid">
                    <div className="form-group">
                      <label>ФИО ребенка *</label>
                      <input
                        type="text"
                        name="childName"
                        value={formData.childName}
                        onChange={handleInputChange}
                        className={errors.childName ? 'input-error' : ''}
                        placeholder="Иванов Иван Иванович"
                      />
                      {errors.childName && <span className="error-message">❌ {errors.childName}</span>}
                    </div>

                    <div className="form-group">
                      <label>Возраст (лет) *</label>
                      <input
                        type="number"
                        name="childAge"
                        value={formData.childAge}
                        onChange={handleInputChange}
                        className={errors.childAge ? 'input-error' : ''}
                        placeholder="10"
                        min="0"
                        max="17"
                      />
                      {errors.childAge && <span className="error-message">❌ {errors.childAge}</span>}
                    </div>

                    <div className="form-group">
                      <label>Ваш телефон *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={errors.phone ? 'input-error' : ''}
                        placeholder="+7 (___) ___-__-__"
                      />
                      {errors.phone && <span className="error-message">❌ {errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label>Ваш Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="example@mail.ru"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Выбор врача */}
              <div className="form-section">
                <h3 className="section-title">👨‍⚕️ Выберите врача</h3>
                <div className="form-group">
                  <select
                    value={selectedDoctor}
                    onChange={handleDoctorChange}
                    className={errors.doctor ? 'input-error' : ''}
                  >
                    <option value="">-- Выберите врача --</option>
                    {doctors.map(doctor => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name} ({doctor.specialty})
                      </option>
                    ))}
                  </select>
                  {errors.doctor && <span className="error-message">❌ {errors.doctor}</span>}
                </div>
              </div>

              {/* Выбор услуг */}
              {selectedDoctor && availableServices.length > 0 && (
                <div className="form-section">
                  <h3 className="section-title">💊 Выберите услуги</h3>
                  {errors.services && <span className="error-message">❌ {errors.services}</span>}
                  <div className="services-grid">
                    {availableServices.map(service => (
                      <label 
                        key={service.id} 
                        className={`service-option ${selectedServices.includes(service.id) ? 'active' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedServices.includes(service.id)}
                          onChange={() => handleServiceToggle(service.id)}
                        />
                        <span className="service-name">{service.name}</span>
                        <span className="service-price">{service.price} ₽</span>
                      </label>
                    ))}
                  </div>
                  
                  {selectedServices.length > 0 && (
                    <div className="total-price">
                      <span>Итого:</span>
                      <span className="price-value">{calculateTotalPrice()} ₽</span>
                    </div>
                  )}
                </div>
              )}

              {/* Выбор даты и времени */}
              {selectedDoctor && (
                <div className="form-section">
                  <h3 className="section-title">📅 Дата и время</h3>
                  <div className="datetime-grid">
                    <div className="form-group">
                      <label>Дата приёма *</label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={handleDateChange}
                        min={minDate}
                        className={errors.date ? 'input-error' : ''}
                      />
                      {errors.date && <span className="error-message">❌ {errors.date}</span>}
                    </div>
                  </div>

                  {/* Поле выбора времени - всегда показывается когда есть врач и дата */}
                  {showTimeSlots && (
                    <div className="time-slots">
                      <label className="time-slots-label">Выберите время:</label>
                      <div className="time-slots-grid">
                        {timeSlots.map(slot => (
                          <button
                            key={slot.time}
                            type="button"
                            className={`time-slot ${slot.booked ? 'booked' : ''} ${selectedTime === slot.time ? 'selected' : ''}`}
                            onClick={() => handleTimeSelect(slot.time)}
                            disabled={slot.booked}
                          >
                            {slot.time}
                            {slot.booked && <span className="booked-badge">Занято</span>}
                          </button>
                        ))}
                      </div>
                      {errors.time && <span className="error-message">❌ {errors.time}</span>}
                    </div>
                  )}
                </div>
              )}

              {/* Кнопка отправки */}
              <div className="form-actions">
                <button 
                  type="submit" 
                  className="btn btn--submit"
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? (
                    <>
                      <span className="loader"></span>
                      Оформление записи...
                    </>
                  ) : (
                    'Записаться на приём'
                  )}
                </button>
              </div>

              <p className="form-privacy">
                Нажимая кнопку, вы соглашаетесь с 
                <a href="#privacy"> политикой конфиденциальности</a>
              </p>
            </form>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Appointment;