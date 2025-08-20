import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import CategorySection from './components/CategorySection';
import CourseGrid from './components/CourseGrid';
import Footer from './components/Footer';
import CourseModal from './components/CourseModal';
import LoginModal from './components/LoginModal';
import { courses, categories } from './data/mockData';
import { Course } from './types/Course';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [showCourseModal, setShowCourseModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory('');
  };

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category);
    setSearchQuery('');
  };

  const handleCourseClick = (course: Course) => {
    setSelectedCourse(course);
    setShowCourseModal(true);
  };

  const handleEnroll = (courseId: string) => {
    if (!isLoggedIn) {
      setShowCourseModal(false);
      setShowLoginModal(true);
    } else {
      // Handle enrollment logic here
      alert('Successfully enrolled in the course!');
      setShowCourseModal(false);
    }
  };

  const handleLogin = (email: string, password: string) => {
    // Mock login - in real app, this would authenticate with backend
    setIsLoggedIn(true);
    alert('Successfully logged in!');
  };

  const getPageTitle = () => {
    if (searchQuery) {
      return `Search Results`;
    } else if (selectedCategory) {
      return `${selectedCategory} Courses`;
    } else {
      return 'Popular Courses';
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header onSearch={handleSearch} />
      
      {!searchQuery && !selectedCategory && (
        <>
          <HeroSection onSearch={handleSearch} />
          <CategorySection 
            categories={categories} 
            onCategorySelect={handleCategorySelect} 
          />
        </>
      )}
      
      <CourseGrid 
        courses={courses}
        title={getPageTitle()}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onCourseClick={handleCourseClick}
      />
      
      <Footer />
      
      <CourseModal
        course={selectedCourse}
        isOpen={showCourseModal}
        onClose={() => setShowCourseModal(false)}
        onEnroll={handleEnroll}
      />
      
      <LoginModal
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={handleLogin}
      />
    </div>
  );
}

export default App;