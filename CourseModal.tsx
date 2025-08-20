import React from 'react';
import { X, Clock, Users, Star, Play, FileText, HelpCircle, PenTool } from 'lucide-react';
import { Course, Topic } from '../types/Course';

interface CourseModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
  onEnroll: (courseId: string) => void;
}

const getTopicIcon = (type: Topic['type']) => {
  switch (type) {
    case 'video':
      return Play;
    case 'reading':
      return FileText;
    case 'quiz':
      return HelpCircle;
    case 'assignment':
      return PenTool;
    default:
      return FileText;
  }
};

const CourseModal: React.FC<CourseModalProps> = ({ course, isOpen, onClose, onEnroll }) => {
  if (!isOpen || !course) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">{course.title}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <div className="p-6">
            {/* Course Header */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
              <div className="space-y-4">
                <div>
                  <p className="text-lg text-gray-600 mb-2">{course.university}</p>
                  <p className="text-gray-600">Instructor: {course.instructor}</p>
                </div>
                
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current mr-1" />
                    {course.rating} ({course.reviews.toLocaleString()})
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {course.duration}
                  </div>
                  <div className="flex items-center">
                    <Users className="h-4 w-4 mr-1" />
                    {course.enrolled.toLocaleString()} enrolled
                  </div>
                </div>

                <p className="text-gray-700 leading-relaxed">{course.description}</p>

                <div className="flex flex-wrap gap-2">
                  {course.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-4">
                  <div>
                    {course.price === 0 ? (
                      <span className="text-2xl font-bold text-green-600">Free</span>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-gray-900">${course.price}</span>
                        {course.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">
                            ${course.originalPrice}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => onEnroll(course.id)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Enroll Now
                  </button>
                </div>
              </div>
            </div>

            {/* Course Modules */}
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Course Modules</h3>
              <div className="space-y-4">
                {course.modules.map((module, moduleIndex) => (
                  <div key={module.id} className="border border-gray-200 rounded-lg overflow-hidden">
                    <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                      <div className="flex items-center justify-between">
                        <h4 className="font-semibold text-gray-900">
                          Module {moduleIndex + 1}: {module.title}
                        </h4>
                        <span className="text-sm text-gray-500 flex items-center">
                          <Clock className="h-4 w-4 mr-1" />
                          {module.duration}
                        </span>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="space-y-3">
                        {module.topics.map((topic, topicIndex) => {
                          const IconComponent = getTopicIcon(topic.type);
                          return (
                            <div key={topic.id} className="flex items-center space-x-3 p-3 hover:bg-gray-50 rounded-lg transition-colors duration-200">
                              <div className="flex-shrink-0">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                  <IconComponent className="h-4 w-4 text-blue-600" />
                                </div>
                              </div>
                              <div className="flex-1">
                                <p className="font-medium text-gray-900">{topic.title}</p>
                                <p className="text-sm text-gray-500 capitalize">{topic.type} • {topic.duration}</p>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseModal;