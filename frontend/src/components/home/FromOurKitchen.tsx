import React from 'react';

export const FromOurKitchen: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            ✨ From Our Kitchen ✨
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Meet the heart behind Banarasi Desi Khana - where traditional recipes are prepared with love
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Mother's Story */}
          <div className="space-y-8">
            {/* Mother Cooking - Image representation */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-shadow">
              <div className="text-center">
                <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-purple-500 via-orange-500 to-red-500 rounded-full overflow-hidden shadow-lg">
                  <img src="/src/assets/mom icons/2.png" alt="Mother cooking" className="w-full h-full object-contain" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">माँ के हाथ का खाना</h3>
                <p className="text-gray-700 leading-relaxed">
                  Every meal is prepared with the same love and care that only a mother can provide. 
                  Traditional recipes passed down through generations, made fresh every morning with 
                  the finest ingredients.
                </p>
              </div>
            </div>

            {/* Features with Mother Theme */}
            <div className="space-y-4">
              <div className="flex gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl flex-shrink-0">🏠</div>
                <div>
                  <h4 className="font-bold text-gray-900">Homemade Quality</h4>
                  <p className="text-sm text-gray-600">Made in our kitchen like home cooking</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl flex-shrink-0">🌿</div>
                <div>
                  <h4 className="font-bold text-gray-900">Pure Ingredients</h4>
                  <p className="text-sm text-gray-600">No preservatives, only natural ingredients</p>
                </div>
              </div>
              <div className="flex gap-4 p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="text-3xl flex-shrink-0">❤️</div>
                <div>
                  <h4 className="font-bold text-gray-900">Made with Love</h4>
                  <p className="text-sm text-gray-600">Every dish is prepared with care</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Menu Images & Visuals */}
          <div className="space-y-6">
            {/* Mother Cooking Images Grid */}
            <div className="grid grid-cols-2 gap-4">
              {/* Image 1 */}
              <div className="relative bg-gradient-to-br from-purple-100 to-orange-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow h-64 flex items-center justify-center overflow-hidden">
                <img src="/src/assets/mom icons/1.png" alt="Mother cooking" className="w-full h-full object-contain" />
                <div className="absolute inset-0 bg-black bg-opacity-30 hover:bg-opacity-0 transition-all flex items-center justify-center">
                  <p className="text-white font-bold text-center drop-shadow-lg">Cooking with<br/>Heart & Soul</p>
                </div>
              </div>

              {/* Image 2 */}
              <div className="relative bg-gradient-to-br from-green-100 to-yellow-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow h-64 flex items-center justify-center overflow-hidden">
                <img src="/src/assets/mom icons/3.png" alt="Mother special" className="w-full h-full object-contain" />
                <div className="absolute inset-0 bg-black bg-opacity-30 hover:bg-opacity-0 transition-all flex items-center justify-center">
                  <p className="text-white font-bold text-center drop-shadow-lg">Traditional<br/>Banarasi Recipes</p>
                </div>
              </div>

              {/* Image 3 */}
              <div className="relative bg-gradient-to-br from-blue-100 to-cyan-50 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow h-64 flex items-center justify-center col-span-2">
                <div className="text-center w-full">
                  <div className="text-6xl mb-2">🍛 🥘 🍚</div>
                  <p className="font-semibold text-blue-900">26 Delicious Items on Our Menu</p>
                  <p className="text-xs text-gray-600 mt-2">From Light Breakfast to Traditional Parathas, Snacks, Noodles & Beverages</p>
                </div>
              </div>
            </div>

            {/* Menu Summary Card */}
            <div className="bg-gradient-to-r from-purple-500 to-orange-500 rounded-xl p-8 text-white shadow-lg">
              <h3 className="text-2xl font-bold mb-4">Our Menu Includes:</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>🌅 6 Breakfast Items</div>
                <div>🫓 11 Parathas</div>
                <div>🥘 5 Snacks</div>
                <div>🍜 3 Noodles</div>
                <div className="col-span-2">☕ 2 Beverages (Cold Coffee & Chache)</div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <p className="text-lg text-gray-600 mb-6">
            Ready to taste homemade Banarasi food prepared with love?
          </p>
          <a href="/menu" className="inline-block bg-gradient-to-r from-orange-500 to-red-500 text-white px-8 py-4 rounded-lg font-bold hover:shadow-lg transition-all duration-200 transform hover:scale-105">
            Explore Our Full Menu →
          </a>
        </div>
      </div>
    </section>
  );
};

export default FromOurKitchen;
