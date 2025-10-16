import React from 'react';
import { useCategoryContext } from '../../context/CategoryContext';
import Dropdown from '../common/Dropdown';

const CategorySelector = ({ 
  selectedCategory, 
  selectedSubCategory, 
  selectedSubSubCategory,
  onCategoryChange,
  onSubCategoryChange,
  onSubSubCategoryChange
}) => {
  const { getCategoryHierarchy, getSubCategoryList, getSubSubCategoryList } = useCategoryContext();

  const categories = getCategoryHierarchy();
  const subCategories = selectedCategory ? getSubCategoryList(selectedCategory) : [];
  const subSubCategories = selectedCategory && selectedSubCategory 
    ? getSubSubCategoryList(selectedCategory, selectedSubCategory) 
    : [];

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Task Category *
        </label>
        <Dropdown
          value={selectedCategory}
          onChange={(value) => {
            onCategoryChange(value);
            onSubCategoryChange('');
            onSubSubCategoryChange('');
          }}
          options={categories}
          placeholder="Select Category"
          className="w-full"
        />
      </div>

      {selectedCategory && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Sub-Category *
          </label>
          <Dropdown
            value={selectedSubCategory}
            onChange={(value) => {
              onSubCategoryChange(value);
              onSubSubCategoryChange('');
            }}
            options={subCategories}
            placeholder="Select Sub-Category"
            className="w-full"
          />
        </div>
      )}

      {selectedSubCategory && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Sub-SubCategory *
          </label>
          <Dropdown
            value={selectedSubSubCategory}
            onChange={onSubSubCategoryChange}
            options={subSubCategories}
            placeholder="Select Sub-SubCategory"
            className="w-full"
          />
        </div>
      )}
    </div>
  );
};

export default CategorySelector;