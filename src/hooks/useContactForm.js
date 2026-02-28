import { useState, useCallback } from 'react';
import { 
  validateName, 
  validateEmail, 
  validatePhone, 
  validateMessage,
  formatPhone,
  formatName 
} from '../utils/validation';

const useContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const [touched, setTouched] = useState({
    name: false,
    phone: false,
    email: false,
    message: false
  });

  const [formStatus, setFormStatus] = useState('idle');

  const handleNameChange = useCallback((e) => {
    let value = e.target.value;
    
    // Разрешаем только кириллицу, пробелы и дефис
    value = value.replace(/[^А-ЯЁа-яё\s-]/g, '');
    
    // Автоформатирование (первая буква заглавная)
    value = formatName(value);
    
    setFormData(prev => ({ ...prev, name: value }));
    
    if (touched.name) {
      const validation = validateName(value);
      setErrors(prev => ({ ...prev, name: validation.message }));
    }
  }, [touched.name]);

  const handlePhoneChange = useCallback((e) => {
    let value = e.target.value;
    
    // Форматируем по маске
    value = formatPhone(value);
    
    setFormData(prev => ({ ...prev, phone: value }));
    
    if (touched.phone) {
      const validation = validatePhone(value);
      setErrors(prev => ({ ...prev, phone: validation.message }));
    }
  }, [touched.phone]);

  const handleEmailChange = useCallback((e) => {
    let value = e.target.value.toLowerCase().trim();
    
    // Базовая очистка
    value = value.replace(/\s/g, '');
    
    setFormData(prev => ({ ...prev, email: value }));
    
    if (touched.email) {
      const validation = validateEmail(value);
      setErrors(prev => ({ ...prev, email: validation.message }));
    }
  }, [touched.email]);

  const handleMessageChange = useCallback((e) => {
    const value = e.target.value;
    
    setFormData(prev => ({ ...prev, message: value }));
    
    if (touched.message) {
      const validation = validateMessage(value);
      setErrors(prev => ({ ...prev, message: validation.message }));
    }
  }, [touched.message]);

  const handleBlur = useCallback((field) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    
    switch (field) {
      case 'name':
        const nameValidation = validateName(formData.name);
        setErrors(prev => ({ ...prev, name: nameValidation.message }));
        break;
      case 'phone':
        const phoneValidation = validatePhone(formData.phone);
        setErrors(prev => ({ ...prev, phone: phoneValidation.message }));
        break;
      case 'email':
        const emailValidation = validateEmail(formData.email);
        setErrors(prev => ({ ...prev, email: emailValidation.message }));
        break;
      case 'message':
        const messageValidation = validateMessage(formData.message);
        setErrors(prev => ({ ...prev, message: messageValidation.message }));
        break;
      default:
        break;
    }
  }, [formData]);

  const validateAll = useCallback(() => {
    const nameValidation = validateName(formData.name);
    const phoneValidation = validatePhone(formData.phone);
    const emailValidation = validateEmail(formData.email);
    const messageValidation = validateMessage(formData.message);

    setErrors({
      name: nameValidation.message,
      phone: phoneValidation.message,
      email: emailValidation.message,
      message: messageValidation.message
    });

    setTouched({
      name: true,
      phone: true,
      email: true,
      message: true
    });

    return (
      nameValidation.valid &&
      phoneValidation.valid &&
      emailValidation.valid &&
      messageValidation.valid
    );
  }, [formData]);

  const resetForm = useCallback(() => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      message: ''
    });
    setErrors({
      name: '',
      phone: '',
      email: '',
      message: ''
    });
    setTouched({
      name: false,
      phone: false,
      email: false,
      message: false
    });
    setFormStatus('idle');
  }, []);

  return {
    formData,
    errors,
    touched,
    formStatus,
    setFormStatus,
    handleNameChange,
    handlePhoneChange,
    handleEmailChange,
    handleMessageChange,
    handleBlur,
    validateAll,
    resetForm
  };
};

export default useContactForm;