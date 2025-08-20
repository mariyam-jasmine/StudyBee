import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Globe } from 'lucide-react';

const Footer: React.FC = () => {
  const footerSections = [
    {
      title: 'StudyBee',
      links: [
        'About', 'What We Offer', 'Leadership', 'Careers', 'Catalog', 'StudyBee Plus', 'Professional Certificates'
      ]
    },
    {
      title: 'Community',
      links: [
        'Learners', 'Partners', 'Developers', 'Beta Testers', 'Translators', 'Blog', 'Tech Blog'
      ]
    },
    {
      title: 'More',
      links: [
        'Press', 'Investors', 'Terms', 'Privacy', 'Help', 'Accessibility', 'Contact', 'Articles'
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="text-2xl font-bold text-white mb-4">StudyBee</div>
            <p className="text-gray-400 mb-6">
              Learn without limits. Build skills with courses, certificates, and degrees online from world-class universities and companies.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="text-gray-400 hover:text-white transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h3 className="text-white font-semibold mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-sm text-gray-400">
              © 2025 StudyBee Inc. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <button className="flex items-center text-gray-400 hover:text-white transition-colors duration-200">
                <Globe className="h-4 w-4 mr-2" />
                English
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;