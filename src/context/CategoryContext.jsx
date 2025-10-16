import React, { createContext, useContext, useState } from 'react';
import { TASK_CATEGORIES, getCategoryList, getSubCategories, getSubSubCategories } from '../data/categories';

const CategoryContext = createContext();

export const useCategoryContext = () => {
  const context = useContext(CategoryContext);
  if (!context) {
    throw new Error('useCategoryContext must be used within CategoryProvider');
  }
  return context;
};

export const CategoryProvider = ({ children }) => {
  const [categories] = useState(TASK_CATEGORIES);

  const getCategoryHierarchy = () => {
    return getCategoryList();
  };

  const getSubCategoryList = (category) => {
    return getSubCategories(category);
  };

  const getSubSubCategoryList = (category, subCategory) => {
    return getSubSubCategories(category, subCategory);
  };

  return (
    <CategoryContext.Provider 
      value={{ 
        categories, 
        getCategoryHierarchy, 
        getSubCategoryList, 
        getSubSubCategoryList 
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};