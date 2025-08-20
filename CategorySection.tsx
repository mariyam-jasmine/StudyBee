import React from 'react';
import { 
  BarChart3, 
  Briefcase, 
  Code, 
  Heart, 
  Brain, 
  Globe, 
  Palette, 
  Calculator 
} from 'lucide-react';
import { Category } from '../types/Course';

interface CategorySectionProps {
  categories: Category[];
  onCategorySelect: (category: string) => void;
}

const iconMap = {
  BarChart3,
  Briefcase,
  Code,
  Heart,
  Brain,
  Globe,
  Palette,
  Calculator,
};

const CategorySection: React.FC<CategorySectionProps> = ({ categories, onCategorySelect }) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Popular Categories
          </h2>
          <p className="text-xl text-gray-600">
            Discover courses across diverse subjects and build skills for any career path
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon as keyof typeof iconMap];
            
            return (
              <button
                key={category.id}
                onClick={() => onCategorySelect(category.name)}
                className="group bg-white p-6 rounded-xl shadow-sm hover:shadow-lg border border-gray-200 hover:border-blue-300 transition-all duration-300 text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 group-hover:bg-blue-100 rounded-lg mb-4 transition-colors duration-300">
                  <IconComponent className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors duration-300">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {category.courseCount.toLocaleString()} courses
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;