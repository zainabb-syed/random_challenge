import React from 'react';
import { Code, PenTool, FileText, Dumbbell, Smile } from 'lucide-react';
import type { Category } from '../App';

interface CategorySelectorProps {
  selectedCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const categories = [
  { 
    id: 'coding' as Category, 
    label: 'Coding', 
    icon: Code, 
    color: 'from-blue-500 to-cyan-500',
    hoverColor: 'from-blue-600 to-cyan-600'
  },
  { 
    id: 'drawing' as Category, 
    label: 'Drawing', 
    icon: PenTool, 
    color: 'from-pink-500 to-rose-500',
    hoverColor: 'from-pink-600 to-rose-600'
  },
  { 
    id: 'writing' as Category, 
    label: 'Writing', 
    icon: FileText, 
    color: 'from-green-500 to-emerald-500',
    hoverColor: 'from-green-600 to-emerald-600'
  },
  { 
    id: 'fitness' as Category, 
    label: 'Fitness', 
    icon: Dumbbell, 
    color: 'from-orange-500 to-amber-500',
    hoverColor: 'from-orange-600 to-amber-600'
  },
  { 
    id: 'fun' as Category, 
    label: 'Fun', 
    icon: Smile, 
    color: 'from-purple-500 to-violet-500',
    hoverColor: 'from-purple-600 to-violet-600'
  },
];

export const CategorySelector: React.FC<CategorySelectorProps> = ({
  selectedCategory,
  onCategoryChange,
}) => {
  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
        Choose Your Challenge Category
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
        {categories.map(({ id, label, icon: Icon, color, hoverColor }) => (
          <button
            key={id}
            onClick={() => onCategoryChange(id)}
            className={`
              relative group p-6 rounded-2xl transition-all duration-300 transform
              ${selectedCategory === id 
                ? `bg-gradient-to-br ${color} scale-105 shadow-2xl ring-4 ring-white/50` 
                : `bg-white/20 hover:bg-gradient-to-br hover:${hoverColor} hover:scale-105`
              }
              backdrop-blur-sm hover:shadow-xl
            `}
          >
            <Icon className="w-8 h-8 mx-auto mb-3 text-white group-hover:scale-110 transition-transform duration-200" />
            <span className="block text-white font-semibold text-lg">
              {label}
            </span>
            {selectedCategory === id && (
              <div className="absolute -top-1 -right-1 w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
};