import React from 'react';
import { Link } from 'react-router-dom';
import { MENU_CATEGORIES } from '../../data/menu';

export const Categories: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header with SEO */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Explore Our Menu
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Authentic Banarasi breakfast, parathas, snacks, and more. All prepared fresh with traditional recipes.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MENU_CATEGORIES.map((category) => (
            <Link 
              key={category.id} 
              to={`/menu?category=${category.id}`}
              title={`Browse ${category.name} - ${category.description}`}
            >
              <article 
                className="relative group bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl overflow-hidden h-64 cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl border-2 border-transparent hover:border-orange-400"
                itemScope
                itemType="https://schema.org/Thing"
              >
                {/* Background overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>

                {/* Badge */}
                <div className="absolute top-4 right-4 bg-white text-gray-900 px-4 py-1 rounded-full text-sm font-bold shadow-lg transform -rotate-12 group-hover:rotate-0 transition-transform duration-300 z-10">
                  {category.name.split(' ')[0]}
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-6 text-center">
                  {/* Emoji */}
                  <div 
                    className="text-7xl mb-4 group-hover:scale-125 transition-transform duration-300"
                    role="img"
                    aria-label={category.name}
                  >
                    {category.emoji}
                  </div>

                  {/* Text */}
                  <h3 className="text-2xl font-bold mb-2" itemProp="name">
                    {category.name}
                  </h3>
                  <p 
                    className="text-white text-opacity-90 text-sm"
                    itemProp="description"
                  >
                    {category.description}
                  </p>

                  {/* SEO Keywords (hidden but indexed) */}
                  <meta itemProp="keywords" content={category.keywords} />

                  {/* CTA indicator */}
                  <div className="mt-4 text-sm font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
                    Explore <span>→</span>
                  </div>
                </div>

                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent opacity-0 group-hover:opacity-20 transform group-hover:translate-x-full transition-all duration-500"></div>
              </article>
            </Link>
          ))}
        </div>

        {/* SEO Content Section */}
        <div className="mt-16 bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-8 border border-orange-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Menu Categories</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {MENU_CATEGORIES.map((cat) => (
              <div key={cat.id}>
                <h4 className="font-bold text-orange-700 mb-2 text-lg">{cat.name}</h4>
                <p className="text-gray-700 text-sm mb-2">{cat.description}</p>
                <p className="text-xs text-gray-500">Featured items: Wide variety of homemade specialties</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
