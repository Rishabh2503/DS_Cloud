import React from 'react';
import { useCartStore } from '../../stores/cartStore';
import { MENU_ITEMS } from '../../data/menu';

export const FeaturedProducts: React.FC = () => {
  const { addItem } = useCartStore();

  // Get top featured items (marked as isSpecial)
  const featured = MENU_ITEMS
    .filter(item => item.isSpecial)
    .slice(0, 4);

  const handleAddToCart = (product: typeof MENU_ITEMS[0]) => {
    addItem({
      _id: product.id,
      name: product.name,
      price: product.price,
      description: product.description,
      category: product.category,
      image: product.image,
      available: product.available,
      preparationTime: product.preparationTime,
    }, 1);
  };

  return (
    <section 
      className="py-16 md:py-24 bg-gradient-to-b from-orange-50 to-white"
      itemScope
      itemType="https://schema.org/ItemList"
    >
      <meta itemProp="name" content="Featured Banarasi Desi Khana Dishes" />
      <meta itemProp="description" content="Most loved homemade dishes by our customers at Banarasi Desi Khana" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            🔥 Trending Now
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Most Loved Dishes from माँ के हाथ का खाना
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Our customers' favorite homemade specialties from Banarasi Desi Khana
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-orange-500 to-red-500 mx-auto rounded-full mt-4"></div>
        </div>

        {/* Products grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product) => (
            <article
              key={product.id}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              itemScope
              itemType="https://schema.org/MenuItem"
            >
              <meta itemProp="identifier" content={product.id} />
              <meta itemProp="name" content={product.name} />
              <meta itemProp="description" content={product.description} />
              <meta itemProp="image" content={product.image} />
              <meta itemProp="offers" itemType="https://schema.org/Offer" content="" />
              <meta itemProp="aggregateRating" itemType="https://schema.org/AggregateRating" content="" />
              
              {/* Image area */}
              <div className="relative bg-gradient-to-br from-orange-100 to-red-100 h-48 flex items-center justify-center overflow-hidden group-hover:from-orange-200 group-hover:to-red-200 transition-all duration-300">
                {/* Badge */}
                {product.badge && (
                  <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg transform -rotate-12 group-hover:rotate-0 transition-transform duration-300 z-10">
                    {product.badge}
                  </div>
                )}

                {/* Image */}
                <img 
                  src={product.image} 
                  alt={`${product.name} - Homemade ${product.category} from Banarasi Desi Khana`}
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-300"
                  loading="lazy"
                />

                {/* Shine overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-white via-transparent to-transparent opacity-0 group-hover:opacity-30 transform group-hover:translate-x-full transition-all duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Name */}
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors duration-200">
                  {product.name}
                </h3>

                {/* Description */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {product.description}
                </p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className={i < Math.floor(product.rating ?? 4) ? 'text-yellow-400' : 'text-gray-300'}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-600 font-semibold">
                    {product.rating || 4.5}
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold text-orange-600">
                      ₹{product.price}
                    </span>
                    {(product.originalPrice ?? 0) > product.price && (
                      <span className="text-sm text-gray-500 line-through">
                        ₹{product.originalPrice}
                      </span>
                    )}
                  </div>
                  {(product.originalPrice ?? 0) > product.price && (
                    <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                      {Math.round((((product.originalPrice ?? product.price) - product.price) / (product.originalPrice ?? product.price)) * 100)}% off
                    </span>
                  )}
                </div>

                {/* Add to cart button */}
                <button
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-md"
                >
                  Add to Cart
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <a
            href="/menu"
            className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-lg font-bold hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-lg"
          >
            View Full Menu →
          </a>
        </div>
      </div>
    </section>
  );
};
