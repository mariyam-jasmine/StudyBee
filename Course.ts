export interface Course {
    id: string;
    title: string;
    instructor: string;
    university: string;
    rating: number;
    reviews: number;
    price: number;
    originalPrice?: number;
    image: string;
    category: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    duration: string;
    enrolled: number;
    skills: string[];
    description: string;
    bestseller?: boolean;
    modules: Module[];
  }
  
  export interface Module {
    id: string;
    title: string;
    duration: string;
    topics: Topic[];
  }
  
  export interface Topic {
    id: string;
    title: string;
    type: 'video' | 'reading' | 'quiz' | 'assignment';
    duration: string;
    completed?: boolean;
  }
  
  export interface Category {
    id: string;
    name: string;
    icon: string;
    courseCount: number;
  }