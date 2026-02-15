import React from 'react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-orange-500 rounded-full flex items-center justify-center overflow-hidden">
                <img src="/src/assets/mom icons/3.png" alt="Mother" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Banarasi Desi Khana</h3>
                <p className="text-xs text-orange-400">माँ के हाथ का खाना</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-6">
              Authentic home-made food prepared with love. Every dish made the way a mother would make it.
            </p>
            {/* Social links */}
            <div className="flex gap-4">
              {[
                { icon: '📱', label: 'Facebook' },
                { icon: '🐦', label: 'Twitter' },
                { icon: '📷', label: 'Instagram' },
                { icon: '▶️', label: 'YouTube' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  title={social.label}
                  className="w-10 h-10 rounded-full bg-orange-500 bg-opacity-20 hover:bg-opacity-40 flex items-center justify-center transition-all duration-200 text-orange-400 hover:text-orange-300 text-lg"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '/' },
                { name: 'Menu', href: '/menu' },
                { name: 'About Us', href: '/about' },
                { name: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-orange-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Support</h4>
            <ul className="space-y-3">
              {[
                { name: 'FAQ', href: '/faq' },
                { name: 'Shipping Info', href: '#' },
                { name: 'Returns & Refunds', href: '#' },
                { name: 'Terms & Conditions', href: '#' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-orange-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              {[
                { name: 'About', href: '#' },
                { name: 'Blog', href: '#' },
                { name: 'Careers', href: '#' },
                { name: 'Partner with Us', href: '#' },
              ].map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-orange-400 transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6">Get in Touch</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-xl mt-1">📍</span>
                <div className="text-sm">
                  <p className="text-gray-400">DS Cloud HQ</p>
                  <p className="text-white">Mumbai, India</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">📞</span>
                <a href="tel:+919876543210" className="text-sm hover:text-orange-400 transition-colors">
                  +91 9876 543 210
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-xl mt-1">✉️</span>
                <a href="mailto:hello@dscloud.com" className="text-sm hover:text-orange-400 transition-colors break-all">
                  hello@dscloud.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl">⏰</span>
                <p className="text-sm">8 AM - 11 PM, Daily</p>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8"></div>

        {/* Bottom footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-400">
            &copy; {currentYear} DS Cloud. All rights reserved. | Made with <span className="text-red-500">❤️</span> for food lovers
          </p>
          <div className="flex gap-4 text-sm">
            <a href="#" className="hover:text-orange-400 transition-colors">Privacy Policy</a>
            <span className="text-gray-700">•</span>
            <a href="#" className="hover:text-orange-400 transition-colors">Terms of Service</a>
            <span className="text-gray-700">•</span>
            <a href="#" className="hover:text-orange-400 transition-colors">Cookie Policy</a>
          </div>
        </div>

        {/* Payment methods */}
        <div className="flex flex-wrap justify-center gap-4 mt-8 pt-8 border-t border-gray-800">
          <span className="text-xs text-gray-500">We Accept:</span>
          {['💳', '🏦', '📱', '💰'].map((icon, index) => (
            <span key={index} className="text-2xl opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
              {icon}
            </span>
          ))}
        </div>
      </div>

      {/* Floating action */}
      <div className="fixed bottom-6 right-6 z-40 space-y-3">
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-all duration-200 transform hover:scale-110"
          title="WhatsApp"
        >
          💬
        </a>
      </div>
    </footer>
  );
};
