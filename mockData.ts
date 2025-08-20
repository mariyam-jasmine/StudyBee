import { Course, Category, Module, Topic } from '../types/Course';

export const categories: Category[] = [
  { id: '1', name: 'Data Science', icon: 'BarChart3', courseCount: 2847 },
  { id: '2', name: 'Business', icon: 'Briefcase', courseCount: 1653 },
  { id: '3', name: 'Computer Science', icon: 'Code', courseCount: 3241 },
  { id: '4', name: 'Health', icon: 'Heart', courseCount: 892 },
  { id: '5', name: 'Psychology', icon: 'Brain', courseCount: 567 },
  { id: '6', name: 'Language Learning', icon: 'Globe', courseCount: 234 },
  { id: '7', name: 'Arts and Humanities', icon: 'Palette', courseCount: 456 },
  { id: '8', name: 'Math and Logic', icon: 'Calculator', courseCount: 789 },
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'Machine Learning Specialization',
    instructor: 'Andrew Ng',
    university: 'Stanford University',
    rating: 4.9,
    reviews: 87432,
    price: 49,
    originalPrice: 79,
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '3 months',
    enrolled: 134567,
    skills: ['Machine Learning', 'Python', 'TensorFlow', 'Neural Networks'],
    description: 'Master machine learning with hands-on projects and real-world applications.',
    bestseller: true,
    modules: [
      {
        id: 'm1',
        title: 'Introduction to Machine Learning',
        duration: '2 weeks',
        topics: [
          { id: 't1', title: 'What is Machine Learning?', type: 'video', duration: '15 min' },
          { id: 't2', title: 'Types of Machine Learning', type: 'reading', duration: '20 min' },
          { id: 't3', title: 'ML Applications Quiz', type: 'quiz', duration: '10 min' }
        ]
      },
      {
        id: 'm2',
        title: 'Supervised Learning',
        duration: '3 weeks',
        topics: [
          { id: 't4', title: 'Linear Regression', type: 'video', duration: '25 min' },
          { id: 't5', title: 'Classification Algorithms', type: 'video', duration: '30 min' },
          { id: 't6', title: 'Model Evaluation', type: 'assignment', duration: '2 hours' }
        ]
      },
      {
        id: 'm3',
        title: 'Neural Networks',
        duration: '4 weeks',
        topics: [
          { id: 't7', title: 'Introduction to Neural Networks', type: 'video', duration: '20 min' },
          { id: 't8', title: 'Deep Learning Fundamentals', type: 'reading', duration: '30 min' }
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'Google Data Analytics Professional Certificate',
    instructor: 'Google',
    university: 'Google',
    rating: 4.6,
    reviews: 156789,
    price: 0,
    image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Data Science',
    level: 'Beginner',
    duration: '6 months',
    enrolled: 234567,
    skills: ['Data Analysis', 'R', 'SQL', 'Tableau'],
    description: 'Learn data analytics skills with hands-on projects and real-world case studies.',
    bestseller: true,
    modules: [
      {
        id: 'm1',
        title: 'Foundations of Data Analytics',
        duration: '3 weeks',
        topics: [
          { id: 't1', title: 'Introduction to Data Analytics', type: 'video', duration: '18 min' },
          { id: 't2', title: 'Data Analytics Tools', type: 'reading', duration: '25 min' },
          { id: 't3', title: 'Analytics Process Quiz', type: 'quiz', duration: '15 min' }
        ]
      },
      {
        id: 'm2',
        title: 'Data Visualization',
        duration: '4 weeks',
        topics: [
          { id: 't4', title: 'Creating Charts and Graphs', type: 'video', duration: '22 min' },
          { id: 't5', title: 'Tableau Fundamentals', type: 'assignment', duration: '1.5 hours' }
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Financial Markets',
    instructor: 'Robert Shiller',
    university: 'Yale University',
    rating: 4.7,
    reviews: 45623,
    price: 0,
    image: 'https://images.pexels.com/photos/730547/pexels-photo-730547.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Business',
    level: 'Beginner',
    duration: '7 weeks',
    enrolled: 89234,
    skills: ['Finance', 'Economics', 'Investment', 'Risk Management'],
    description: 'Understand financial markets, institutions, and instruments.',
    modules: [
      {
        id: 'm1',
        title: 'Introduction to Financial Markets',
        duration: '2 weeks',
        topics: [
          { id: 't1', title: 'What are Financial Markets?', type: 'video', duration: '20 min' },
          { id: 't2', title: 'Market Participants', type: 'reading', duration: '15 min' },
          { id: 't3', title: 'Market Types and Functions', type: 'video', duration: '25 min' }
        ]
      },
      {
        id: 'm2',
        title: 'Investment Strategies',
        duration: '3 weeks',
        topics: [
          { id: 't4', title: 'Portfolio Management', type: 'video', duration: '30 min' },
          { id: 't5', title: 'Risk Assessment', type: 'assignment', duration: '2 hours' }
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'Python for Everybody Specialization',
    instructor: 'Charles Severance',
    university: 'University of Michigan',
    rating: 4.8,
    reviews: 234567,
    price: 49,
    originalPrice: 79,
    image: 'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Computer Science',
    level: 'Beginner',
    duration: '8 months',
    enrolled: 567890,
    skills: ['Python', 'Web Scraping', 'Databases', 'Data Visualization'],
    description: 'Learn to program and analyze data with Python.',
    bestseller: true,
    modules: [
      {
        id: 'm1',
        title: 'Python Basics',
        duration: '4 weeks',
        topics: [
          { id: 't1', title: 'Getting Started with Python', type: 'video', duration: '12 min' },
          { id: 't2', title: 'Variables and Data Types', type: 'video', duration: '18 min' },
          { id: 't3', title: 'Control Structures', type: 'assignment', duration: '1 hour' }
        ]
      },
      {
        id: 'm2',
        title: 'Data Structures',
        duration: '3 weeks',
        topics: [
          { id: 't4', title: 'Lists and Dictionaries', type: 'video', duration: '22 min' },
          { id: 't5', title: 'Working with Files', type: 'reading', duration: '15 min' }
        ]
      },
      {
        id: 'm3',
        title: 'Web Development with Python',
        duration: '5 weeks',
        topics: [
          { id: 't6', title: 'Web Scraping Basics', type: 'video', duration: '28 min' },
          { id: 't7', title: 'Database Connections', type: 'video', duration: '35 min' },
          { id: 't8', title: 'Final Project', type: 'assignment', duration: '3 hours' }
        ]
      }
    ]
  },
  {
    id: '5',
    title: 'IBM Data Science Professional Certificate',
    instructor: 'IBM',
    university: 'IBM',
    rating: 4.5,
    reviews: 98765,
    price: 39,
    originalPrice: 59,
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Data Science',
    level: 'Intermediate',
    duration: '11 months',
    enrolled: 167834,
    skills: ['Data Science', 'Python', 'Machine Learning', 'SQL'],
    description: 'Master the most up-to-date practical skills and knowledge data scientists use.',
    modules: [
      {
        id: 'm1',
        title: 'Data Science Methodology',
        duration: '3 weeks',
        topics: [
          { id: 't1', title: 'Data Science Process', type: 'video', duration: '16 min' },
          { id: 't2', title: 'Problem Definition', type: 'reading', duration: '20 min' },
          { id: 't3', title: 'Data Collection Methods', type: 'video', duration: '24 min' }
        ]
      },
      {
        id: 'm2',
        title: 'Machine Learning with Python',
        duration: '4 weeks',
        topics: [
          { id: 't4', title: 'Regression Analysis', type: 'video', duration: '32 min' },
          { id: 't5', title: 'Classification Models', type: 'assignment', duration: '2.5 hours' }
        ]
      }
    ]
  },
  {
    id: '6',
    title: 'The Science of Well-Being',
    instructor: 'Laurie Santos',
    university: 'Yale University',
    rating: 4.9,
    reviews: 567890,
    price: 0,
    image: 'https://images.pexels.com/photos/1024248/pexels-photo-1024248.jpeg?auto=compress&cs=tinysrgb&w=400',
    category: 'Health',
    level: 'Beginner',
    duration: '10 weeks',
    enrolled: 789123,
    skills: ['Psychology', 'Happiness', 'Mindfulness', 'Well-being'],
    description: 'Learn about the science of happiness and how to apply it to your life.',
    bestseller: true,
    modules: [
      {
        id: 'm1',
        title: 'Understanding Happiness',
        duration: '3 weeks',
        topics: [
          { id: 't1', title: 'What Makes Us Happy?', type: 'video', duration: '14 min' },
          { id: 't2', title: 'Common Misconceptions', type: 'reading', duration: '18 min' },
          { id: 't3', title: 'Happiness Research', type: 'quiz', duration: '12 min' }
        ]
      },
      {
        id: 'm2',
        title: 'Practical Strategies',
        duration: '4 weeks',
        topics: [
          { id: 't4', title: 'Gratitude Practices', type: 'video', duration: '16 min' },
          { id: 't5', title: 'Mindfulness Techniques', type: 'video', duration: '22 min' }
        ]
      }
    ]
  },
];