import React, { useMemo, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { MENU_ITEMS, MENU_CATEGORIES, RESTAURANT_INFO } from '../data/menu';
import { useCartStore } from '../stores/cartStore';

export const MenuPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { addItem } = useCartStore();

  // SEO: Page title and metadata
  React.useEffect(() => {
    document.title = `Menu | ${RESTAURANT_INFO.name} | Authentic Banarasi Food Delivery`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        `Browse ${RESTAURANT_INFO.name} menu. Authentic Banarasi breakfast, parathas, snacks. Fresh homemade food prepared daily.`
      );
    }
  }, []);

  // Filter items
  const filteredItems = useMemo(() => {
    if (selectedCategory === 'all') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const handleAddToCart = (item: typeof MENU_ITEMS[0]) => {
    addItem({
      _id: item.id,
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image,
      available: item.available,
      preparationTime: item.preparationTime,
    }, 1);
  };

  return (
    <Layout>
      {/* SEO: Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Menu',
          name: `${RESTAURANT_INFO.name} Menu`,
          description: 'Complete menu of authentic Banarasi homemade food',
          itemListElement: MENU_ITEMS.map((item) => ({
            '@type': 'MenuItem',
            name: item.name,
            description: item.description,
            offers: {
              '@type': 'Offer',
              price: item.price,
              priceCurrency: 'INR',
            },
            prepTime: `PT${item.preparationTime}M`,
          })),
        })}
      </script>

      {/* Hero section */}
      <section className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {RESTAURANT_INFO.name} Menu
          </h1>
          <p className="text-lg text-orange-50 max-w-2xl">
            Fresh, authentic Banarasi food prepared to order. {MENU_ITEMS.length} delicious items to choose from.
          </p>
        </div>
      </section>

      {/* Category filter */}
      <section className="bg-white sticky top-20 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex overflow-x-auto gap-4 pb-2">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              All Items
            </button>
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu items grid */}
      <section className="py-12 bg-gradient-to-b from-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results count */}
          <p className="text-gray-600 mb-8 text-sm font-medium">
            Showing {filteredItems.length} items
            {selectedCategory !== 'all' &&
              ` in ${MENU_CATEGORIES.find((c) => c.id === selectedCategory)?.name}`}
          </p>

          {/* Items grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group flex flex-col"
                itemScope
                itemType="https://schema.org/MenuItem"
              >
                {/* Image area */}
                <div className="relative bg-gradient-to-br from-orange-100 to-red-100 h-48 flex items-center justify-center overflow-hidden group-hover:from-orange-200 group-hover:to-red-200 transition-all duration-300">
                  {/* Badge */}
                  {item.badge && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg transform -rotate-12 group-hover:rotate-0 transition-transform duration-300 z-10">
                      {item.badge}
                    </div>
                  )}

                  {/* Image placeholder */}
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    itemProp="image"
                  />
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col">
                  {/* Name and category */}
                  <div className="mb-3">
                    <h3 
                      className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors duration-200"
                      itemProp="name"
                    >
                      {item.name}
                    </h3>
                    <p className="text-xs text-orange-600 font-semibold capitalize">
                      {MENU_CATEGORIES.find((c) => c.id === item.category)?.name}
                    </p>
                  </div>

                  {/* Description */}
                  <p 
                    className="text-sm text-gray-600 mb-4 line-clamp-3"
                    itemProp="description"
                  >
                    {item.description}
                  </p>

                  {/* Rating and views */}
                  <div className="flex items-center justify-between mb-4 text-xs">
                    {item.rating && (
                      <div className="flex items-center gap-2">
                        <div className="flex gap-0.5">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <span
                              key={i}
                              className={i < Math.floor(item.rating!) ? 'text-yellow-400' : 'text-gray-300'}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <span className="text-gray-600 font-semibold">
                          {item.rating}
                        </span>
                      </div>
                    )}
                    {item.views && (
                      <span className="text-gray-500">
                        {item.views.toLocaleString()} views
                      </span>
                    )}
                  </div>

                  {/* Price and prep time */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-baseline gap-2">
                      <span 
                        className="text-2xl font-bold text-orange-600"
                        itemProp="price"
                        content={item.price.toString()}
                      >
                        ₹{item.price}
                      </span>
                      {item.originalPrice && (
                        <>
                          <span className="text-sm text-gray-500 line-through">
                            ₹{item.originalPrice}
                          </span>
                          <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">
                            {Math.round(
                              ((item.originalPrice - item.price) /
                                item.originalPrice) *
                                100
                            )}% off
                          </span>
                        </>
                      )}
                    </div>
                    <div className="text-xs text-gray-500 flex items-center gap-1">
                      <span>⏱</span>
                      <span itemProp="prepTime">
                        {item.preparationTime} min
                      </span>
                    </div>
                  </div>

                  {/* Hidden SEO metadata */}
                  <meta itemProp="priceCurrency" content="INR" />
                  <meta itemProp="availability" content="https://schema.org/InStock" />

                  {/* Add to cart button */}
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-md mt-auto"
                    aria-label={`Add ${item.name} to cart`}
                  >
                    Add to Cart
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No items found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About Our Menu</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-bold text-orange-700 mb-4">Fresh & Homemade</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Every item in our {RESTAURANT_INFO.name} menu is carefully prepared using traditional Banarasi recipes. 
                We use only the freshest ingredients and no artificial preservatives. Each dish is made to order, 
                ensuring you get the hottest and freshest food possible.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Our commitment to quality means we never compromise on taste or nutrition. 
                Whether it's breakfast, snacks, or quick meals, every item reflects our passion for authentic food.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-bold text-orange-700 mb-4">Quick & Convenient</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                Enjoy authentic Banarasi food without leaving your home. Our delivery is fast - 
                most items reach you within 45 minutes of ordering.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With {MENU_ITEMS.length} delicious options ranging from healthy breakfast items to crispy snacks, 
                there's something for everyone. Perfect for busy professionals, students, or families looking for quick meals.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
