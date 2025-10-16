import { useCategoryContext } from '../context/CategoryContext';
import { useTaskContext } from '../context/TaskContext';

export const useCategories = () => {
  const { categories, getCategoryHierarchy, getSubCategoryList, getSubSubCategoryList } = useCategoryContext();
  const { tasks } = useTaskContext();

  // Get all main categories
  const getCategories = () => {
    return getCategoryHierarchy();
  };

  // Get subcategories for a category
  const getSubCategories = (category) => {
    return getSubCategoryList(category);
  };

  // Get sub-subcategories
  const getSubSubCategories = (category, subCategory) => {
    return getSubSubCategoryList(category, subCategory);
  };

  // Get full category path
  const getCategoryPath = (category, subCategory, subSubCategory) => {
    return `${category} → ${subCategory} → ${subSubCategory}`;
  };

  // Filter tasks by category
  const filterTasksByCategory = (category, subCategory = null, subSubCategory = null) => {
    return tasks.filter(task => {
      if (subSubCategory) {
        return task.category === category && 
               task.subCategory === subCategory && 
               task.subSubCategory === subSubCategory;
      }
      if (subCategory) {
        return task.category === category && task.subCategory === subCategory;
      }
      return task.category === category;
    });
  };

  // Get category statistics
  const getCategoryStatistics = () => {
    const stats = {};
    
    getCategories().forEach(category => {
      const categoryTasks = filterTasksByCategory(category);
      stats[category] = {
        total: categoryTasks.length,
        active: categoryTasks.filter(t => t.progress < 100).length,
        completed: categoryTasks.filter(t => t.progress === 100).length
      };
    });
    
    return stats;
  };

  // Get tasks count by category
  const getTaskCountByCategory = (category) => {
    return filterTasksByCategory(category).length;
  };

  // Get most used category
  const getMostUsedCategory = () => {
    const stats = getCategoryStatistics();
    let maxCategory = null;
    let maxCount = 0;
    
    Object.entries(stats).forEach(([category, data]) => {
      if (data.total > maxCount) {
        maxCount = data.total;
        maxCategory = category;
      }
    });
    
    return { category: maxCategory, count: maxCount };
  };

  // Validate category selection
  const validateCategorySelection = (category, subCategory, subSubCategory) => {
    if (!category) return { valid: false, error: 'Category is required' };
    
    const categories = getCategories();
    if (!categories.includes(category)) {
      return { valid: false, error: 'Invalid category' };
    }
    
    if (!subCategory) return { valid: false, error: 'Sub-category is required' };
    
    const subCategories = getSubCategories(category);
    if (!subCategories.includes(subCategory)) {
      return { valid: false, error: 'Invalid sub-category' };
    }
    
    if (!subSubCategory) return { valid: false, error: 'Sub-subcategory is required' };
    
    const subSubCategories = getSubSubCategories(category, subCategory);
    if (!subSubCategories.includes(subSubCategory)) {
      return { valid: false, error: 'Invalid sub-subcategory' };
    }
    
    return { valid: true, error: null };
  };

  return {
    categories,
    getCategories,
    getSubCategories,
    getSubSubCategories,
    getCategoryPath,
    filterTasksByCategory,
    getCategoryStatistics,
    getTaskCountByCategory,
    getMostUsedCategory,
    validateCategorySelection
  };
};

export default useCategories;