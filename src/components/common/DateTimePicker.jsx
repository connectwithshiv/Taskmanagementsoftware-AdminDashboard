import React from 'react';

const DateTimePicker = ({ 
  value, 
  onChange, 
  label = '', 
  className = '',
  type = 'date',
  required = false,
  disabled = false,
  min = ''
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        min={min}
        className={`w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed ${className}`}
      />
    </div>
  );
};

export default DateTimePicker;