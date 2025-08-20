import React, { useState } from 'react';
import { Search, TrendingUp, Award, Users } from 'lucide-react';

interface HeroSectionProps {
  onSearch: (query: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onSearch }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const stats = [
    { icon: Users, value: '100M+', label: 'Learners' },
    { icon: Award, value: '7,000+', label: 'Courses' },
    { icon: TrendingUp, value: '100+', label: 'Partners' },
  ];

  return (
    <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Learn Without
                <span className="block text-yellow-300">Limits</span>
              </h1>
              <p className="text-xl text-blue-100 leading-relaxed">
                Unlock your potential with thousands of courses from top universities and industry experts. 
                Learn at your own pace and build skills that matter.
              </p>
            </div>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="relative max-w-md">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="What do you want to learn?"
                className="block w-full pl-12 pr-4 py-4 border-0 rounded-lg leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button
                type="submit"
                className="absolute inset-y-0 right-0 px-6 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold rounded-r-lg transition-colors duration-200"
              >
                Search
              </button>
            </form>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-4 rounded-lg font-semibold transition-colors duration-200">
                Join for Free
              </button>
              <button className="border-2 border-white hover:bg-white hover:text-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors duration-200">
                Try StudyBee Plus
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-8 lg:gap-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center lg:text-left">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 bg-opacity-50 rounded-lg mb-4">
                  <stat.icon className="h-8 w-8 text-yellow-300" />
                </div>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-blue-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;