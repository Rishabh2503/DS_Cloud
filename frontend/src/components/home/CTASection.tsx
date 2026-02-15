import React from 'react';
import { Link } from 'react-router-dom';

export const CTASection: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Left card - How it works */}
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 md:p-12 text-white shadow-xl">
            <span className="inline-block text-4xl mb-4">⚡</span>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              How It Works
            </h3>
            <div className="space-y-4 mb-8">
              {[
                { step: '1', title: 'Browse', desc: 'Explore our fresh menu' },
                { step: '2', title: 'Order', desc: 'Add items to your cart' },
                { step: '3', title: 'Relax', desc: 'We prepare fresh for you' },
                { step: '4', title: 'Enjoy', desc: 'Receive at your doorstep' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-white bg-opacity-30 rounded-full flex items-center justify-center font-bold">
                    {item.step}
                  </div>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-blue-100 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/register">
              <button className="w-full bg-white text-purple-600 font-bold py-3 rounded-lg hover:bg-blue-50 transition-all duration-200">
                Get Started Now
              </button>
            </Link>
          </div>

          {/* Right card - Why Banarasi Desi Khana */}
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl p-8 md:p-12 text-white shadow-xl">
            <span className="inline-block text-4xl mb-4">💚</span>
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Why Banarasi Desi Khana?
            </h3>
            <div className="space-y-4 mb-8">
              {[
                { icon: '✨', title: 'Home Made', desc: 'Prepared fresh daily' },
                { icon: '🔒', title: 'Safe & Hygienic', desc: 'Highest food standards' },
                { icon: '💰', title: 'Best Prices', desc: 'Quality at affordable rates' },
                { icon: '🚀', title: 'Quick Delivery', desc: 'Hot meals in 45 minutes' },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <span className="flex-shrink-0 text-2xl">{item.icon}</span>
                  <div>
                    <p className="font-semibold">{item.title}</p>
                    <p className="text-orange-100 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/menu">
              <button className="w-full bg-white text-red-600 font-bold py-3 rounded-lg hover:bg-orange-50 transition-all duration-200">
                Explore Menu
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
