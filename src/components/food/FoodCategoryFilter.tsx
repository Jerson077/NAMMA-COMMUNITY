import React from 'react';
import { FoodCategory } from '../../types';

interface FoodCategoryFilterProps {
  selectedCategory: FoodCategory | '';
  onChange: (category: FoodCategory | '') => void;
}

const foodCategories = [
  { value: '', label: 'All Categories' },
  { value: 'fruits', label: 'Fruits' },
  { value: 'vegetables', label: 'Vegetables' },
  { value: 'dairy', label: 'Dairy' },
  { value: 'bakery', label: 'Bakery' },
  { value: 'ready_meals', label: 'Ready Meals' },
  { value: 'beverages', label: 'Beverages' },
  { value: 'pantry', label: 'Pantry' },
  { value: 'other', label: 'Other' }
];

const FoodCategoryFilter: React.FC<FoodCategoryFilterProps> = ({ selectedCategory, onChange }) => {
  return (
    <div className="flex flex-wrap gap-2 my-4">
      {foodCategories.map((category) => (
        <button
          key={category.value}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            selectedCategory === category.value
              ? 'bg-green-500 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
          onClick={() => onChange(category.value as FoodCategory | '')}
        >
          {category.label}
        </button>
      ))}
    </div>
  );
};

export default FoodCategoryFilter;