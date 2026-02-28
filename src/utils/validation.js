// Валидация ФИО (2-3 слова, только кириллица)
export const validateName = (name) => {
  if (!name || name.trim().length === 0) {
    return { valid: false, message: 'Введите ваше ФИО' };
  }

  const words = name.trim().split(/\s+/);
  
  if (words.length < 2) {
    return { valid: false, message: 'Введите фамилию и имя (минимум 2 слова)' };
  }
  
  if (words.length > 3) {
    return { valid: false, message: 'Максимум 3 слова (Фамилия Имя Отчество)' };
  }

  const cyrillicPattern = /^[А-ЯЁа-яё\s-]+$/;
  
  for (const word of words) {
    if (!cyrillicPattern.test(word)) {
      return { valid: false, message: 'Используйте только кириллицу (русские буквы)' };
    }
    if (word.length < 2) {
      return { valid: false, message: 'Каждое слово должно содержать минимум 2 буквы' };
    }
    if (word[0] !== word[0].toUpperCase()) {
      return { valid: false, message: 'Каждое слово должно начинаться с заглавной буквы' };
    }
  }

  return { valid: true, message: '' };
};

// Валидация телефона
export const validatePhone = (phone) => {
  const numbers = phone.replace(/\D/g, '');
  if (numbers.length < 11) {
    return { valid: false, message: 'Введите полный номер телефона' };
  }
  return { valid: true, message: '' };
};

// Валидация SNILS
export const validateSnils = (snils) => {
  const numbers = snils.replace(/\D/g, '');
  
  if (numbers.length !== 11) {
    return { valid: false, message: 'СНИЛС должен содержать 11 цифр' };
  }

  // Проверка контрольного числа
  const checkDigit = calculateSnilsCheckDigit(numbers.slice(0, 9));
  if (checkDigit !== numbers.slice(9)) {
    return { valid: false, message: 'Неверный контрольный номер СНИЛС' };
  }

  return { valid: true, message: '' };
};

// Расчёт контрольного числа СНИЛС
const calculateSnilsCheckDigit = (snilsBase) => {
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(snilsBase[i]) * (9 - i);
  }
  
  if (sum < 100) {
    return sum.toString().padStart(2, '0');
  } else if (sum === 100 || sum === 101) {
    return '00';
  } else {
    return (sum % 101).toString().padStart(2, '0');
  }
};

// Валидация email
export const validateEmail = (email) => {
  if (!email || email.trim().length === 0) {
    return { valid: false, message: 'Введите email' };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return { valid: false, message: 'Введите корректный email' };
  }

  return { valid: true, message: '' };
};

// Валидация пароля
export const validatePassword = (password) => {
  if (!password || password.length === 0) {
    return { valid: false, message: 'Введите пароль' };
  }

  if (password.length < 6) {
    return { valid: false, message: 'Пароль должен содержать минимум 6 символов' };
  }

  if (!/[A-Za-z]/.test(password) || !/[0-9]/.test(password)) {
    return { valid: false, message: 'Пароль должен содержать буквы и цифры' };
  }

  return { valid: true, message: '' };
};

// Валидация сообщения ✅ ДОБАВЛЕНО
export const validateMessage = (message) => {
  if (!message || message.trim().length === 0) {
    return { valid: false, message: 'Введите сообщение' };
  }

  if (message.trim().length < 10) {
    return { 
      valid: false, 
      message: 'Сообщение должно содержать минимум 10 символов' 
    };
  }

  return { valid: true, message: '' };
};

// Маска для телефона +7 (___) ___-__-__
export const formatPhone = (value) => {
  let numbers = value.replace(/\D/g, '');
  
  if (numbers.length > 11) {
    numbers = numbers.slice(0, 11);
  }
  
  if (numbers.length > 0 && numbers[0] !== '7') {
    if (numbers[0] === '8') {
      numbers = '7' + numbers.slice(1);
    } else {
      numbers = '7' + numbers;
    }
  }
  
  let formatted = '+7';
  
  if (numbers.length > 1) {
    formatted += ' (' + numbers.slice(1, 4);
  }
  if (numbers.length >= 5) {
    formatted += ') ' + numbers.slice(4, 7);
  }
  if (numbers.length >= 8) {
    formatted += '-' + numbers.slice(7, 9);
  }
  if (numbers.length >= 10) {
    formatted += '-' + numbers.slice(9, 11);
  }
  
  return formatted;
};

// Маска для СНИЛС xxx-xxx-xxx xx
export const formatSnils = (value) => {
  let numbers = value.replace(/\D/g, '');
  
  if (numbers.length > 11) {
    numbers = numbers.slice(0, 11);
  }
  
  let formatted = '';
  
  if (numbers.length > 0) {
    formatted += numbers.slice(0, 3);
  }
  if (numbers.length >= 4) {
    formatted += '-' + numbers.slice(3, 6);
  }
  if (numbers.length >= 7) {
    formatted += '-' + numbers.slice(6, 9);
  }
  if (numbers.length >= 10) {
    formatted += ' ' + numbers.slice(9, 11);
  }
  
  return formatted;
};

// Форматирование ФИО
export const formatName = (value) => {
  return value
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
};