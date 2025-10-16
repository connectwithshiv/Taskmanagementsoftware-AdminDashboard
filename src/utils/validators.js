// URL Validation
export const isValidUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Email Validation
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Date Validation
export const isValidDate = (dateString) => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

// Future Date Validation
export const isFutureDate = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
};

// Deadline Validation (must be after assign date)
export const isValidDeadline = (assignDate, deadline) => {
  const assign = new Date(assignDate);
  const dead = new Date(deadline);
  return dead > assign;
};

// Stage Configuration Validation
export const validateStageConfig = (stage) => {
  const errors = {};
  
  if (!stage.name || stage.name.trim() === '') {
    errors.name = 'Stage name is required';
  }
  
  if (!stage.description || stage.description.trim() === '') {
    errors.description = 'Stage description is required';
  }
  
  if (!stage.estimatedTime || stage.estimatedTime.trim() === '') {
    errors.estimatedTime = 'Estimated time is required';
  }
  
  if (!stage.numberOfOutputs || stage.numberOfOutputs <= 0) {
    errors.numberOfOutputs = 'Number of outputs must be greater than 0';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Stage Assignment Validation
export const validateStageAssignment = (stage) => {
  const errors = {};
  
  if (!stage.doer || stage.doer.trim() === '') {
    errors.doer = 'Doer is required';
  }
  
  if (!stage.checker || stage.checker.trim() === '') {
    errors.checker = 'Checker is required';
  }
  
  if (stage.doer === stage.checker) {
    errors.checker = 'Doer and Checker cannot be the same person';
  }
  
  if (!stage.assignDate) {
    errors.assignDate = 'Assign date is required';
  }
  
  if (!stage.deadline) {
    errors.deadline = 'Deadline is required';
  }
  
  if (stage.assignDate && stage.deadline && !isValidDeadline(stage.assignDate, stage.deadline)) {
    errors.deadline = 'Deadline must be after assign date';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Task Creation Validation
export const validateTaskCreation = (taskData) => {
  const errors = {};
  
  if (!taskData.category) {
    errors.category = 'Category is required';
  }
  
  if (!taskData.subCategory) {
    errors.subCategory = 'Sub-category is required';
  }
  
  if (!taskData.subSubCategory) {
    errors.subSubCategory = 'Sub-subcategory is required';
  }
  
  if (!taskData.stages || taskData.stages.length === 0) {
    errors.stages = 'At least one stage is required';
  } else {
    taskData.stages.forEach((stage, index) => {
      const stageValidation = validateStageAssignment(stage);
      if (!stageValidation.isValid) {
        errors[`stage${index}`] = stageValidation.errors;
      }
    });
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Output Link Validation
export const validateOutputLink = (link) => {
  if (!link || link.trim() === '') {
    return { isValid: false, error: 'Output link is required' };
  }
  
  if (!isValidUrl(link)) {
    return { isValid: false, error: 'Invalid URL format' };
  }
  
  return { isValid: true, error: null };
};

// Feedback Validation
export const validateFeedback = (feedback, minLength = 10) => {
  if (!feedback || feedback.trim() === '') {
    return { isValid: false, error: 'Feedback is required' };
  }
  
  if (feedback.trim().length < minLength) {
    return { isValid: false, error: `Feedback must be at least ${minLength} characters` };
  }
  
  return { isValid: true, error: null };
};

// Number Validation
export const isPositiveNumber = (value) => {
  return !isNaN(value) && Number(value) > 0;
};

// String Length Validation
export const isValidLength = (str, min, max) => {
  const length = str ? str.trim().length : 0;
  return length >= min && length <= max;
};

// Required Field Validation
export const isRequired = (value) => {
  if (typeof value === 'string') {
    return value.trim() !== '';
  }
  return value !== null && value !== undefined;
};

// Multiple Fields Validation
export const validateMultipleFields = (fields) => {
  const errors = {};
  
  Object.entries(fields).forEach(([key, config]) => {
    const { value, required, type, minLength, maxLength } = config;
    
    if (required && !isRequired(value)) {
      errors[key] = `${key} is required`;
      return;
    }
    
    if (type === 'email' && value && !isValidEmail(value)) {
      errors[key] = 'Invalid email format';
    }
    
    if (type === 'url' && value && !isValidUrl(value)) {
      errors[key] = 'Invalid URL format';
    }
    
    if (type === 'number' && value && !isPositiveNumber(value)) {
      errors[key] = 'Must be a positive number';
    }
    
    if (minLength && value && !isValidLength(value, minLength, maxLength || Infinity)) {
      errors[key] = `Must be between ${minLength} and ${maxLength || 'unlimited'} characters`;
    }
  });
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

export default {
  isValidUrl,
  isValidEmail,
  isValidDate,
  isFutureDate,
  isValidDeadline,
  validateStageConfig,
  validateStageAssignment,
  validateTaskCreation,
  validateOutputLink,
  validateFeedback,
  isPositiveNumber,
  isValidLength,
  isRequired,
  validateMultipleFields
};