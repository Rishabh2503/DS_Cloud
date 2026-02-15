import React from 'react';
import { USPS } from '../../data/menu';

export const Features: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header with SEO */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose Banarasi Desi Khana?
          </h2>
          <p className="text-gray-600 mb-4 max-w-2xl mx-auto">
            We bring authentic Banarasi food to your door with quality, freshness, and tradition
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full"></div>
        </div>

        {/* Features grid with semantic HTML */}
        <dl className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {USPS.map((feature, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              itemScope
              itemType="https://schema.org/Thing"
            >
              {/* Icon background */}
              <div className="inline-block bg-gradient-to-br from-orange-200 to-red-200 p-4 rounded-xl mb-6 text-4xl group-hover:scale-110 transition-transform duration-300">
                <span role="img" aria-label={feature.title}>
                  {feature.icon}
                </span>
              </div>

              {/* Content with SEO */}
              <dt>
                <h3 
                  className="text-xl font-bold text-gray-900 mb-3"
                  itemProp="name"
                >
                  {feature.title}
                </h3>
              </dt>
              <dd>
                <p 
                  className="text-gray-600 leading-relaxed"
                  itemProp="description"
                >
                  {feature.description}
                </p>
                <p className="text-xs text-gray-400 mt-3 italic">
                  Keywords: {feature.keywords}
                </p>
              </dd>

              {/* Decorative line */}
              <div className="mt-6 h-1 w-12 bg-gradient-to-r from-orange-400 to-red-400 rounded-full group-hover:w-full transition-all duration-300"></div>
            </div>
          ))}
        </dl>

        {/* SEO Text section */}
        <div className="mt-16 bg-white rounded-2xl p-8 border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Commitment to Quality</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Banarasi Desi Khana is dedicated to bringing authentic homemade food to your table. 
            Every dish is prepared fresh using traditional Banarasi recipes with 100% natural ingredients. 
            We believe in quality over quantity and pride ourselves on maintaining the highest hygiene standards.
          </p>
          <p className="text-gray-700 leading-relaxed">
            From our signature parathas to light breakfast items and crispy snacks, every meal is a reflection 
            of love, care, and culinary excellence. We deliver within 45 minutes, ensuring your food arrives hot and fresh.
          </p>
        </div>
      </div>
    </section>
  );
};
