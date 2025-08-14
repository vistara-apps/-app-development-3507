import { useState, useCallback } from 'react';

export function useFormValidation(initialValues = {}, validationRules = {}) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  
  const validate = useCallback((fieldName, value) => {
    if (!validationRules[fieldName]) return '';
    
    const rules = validationRules[fieldName];
    
    // Required validation
    if (rules.required && (!value || value.trim() === '')) {
      return rules.required === true 
        ? `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required` 
        : rules.required;
    }
    
    // Min value validation
    if (rules.min !== undefined && Number(value) < rules.min) {
      return rules.minMessage || `Value must be at least ${rules.min}`;
    }
    
    // Max value validation
    if (rules.max !== undefined && Number(value) > rules.max) {
      return rules.maxMessage || `Value must be at most ${rules.max}`;
    }
    
    // Pattern validation
    if (rules.pattern && !rules.pattern.test(value)) {
      return rules.patternMessage || `Invalid format`;
    }
    
    // Custom validation
    if (rules.validate) {
      return rules.validate(value, values);
    }
    
    return '';
  }, [validationRules, values]);
  
  const handleChange = useCallback((e) => {
    const { name, value } = e.target;
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validate(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  }, [touched, validate]);
  
  const handleBlur = useCallback((e) => {
    const { name, value } = e.target;
    setTouched(prev => ({ ...prev, [name]: true }));
    
    const error = validate(name, value);
    setErrors(prev => ({ ...prev, [name]: error }));
  }, [validate]);
  
  const setValue = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }));
    
    if (touched[name]) {
      const error = validate(name, value);
      setErrors(prev => ({ ...prev, [name]: error }));
    }
  }, [touched, validate]);
  
  const validateAll = useCallback(() => {
    const newErrors = {};
    let isValid = true;
    
    Object.keys(validationRules).forEach(fieldName => {
      const error = validate(fieldName, values[fieldName]);
      if (error) {
        isValid = false;
        newErrors[fieldName] = error;
      }
    });
    
    setErrors(newErrors);
    setTouched(Object.keys(validationRules).reduce((acc, field) => {
      acc[field] = true;
      return acc;
    }, {}));
    
    return isValid;
  }, [validate, values, validationRules]);
  
  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);
  
  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    setValue,
    validateAll,
    resetForm,
  };
}

