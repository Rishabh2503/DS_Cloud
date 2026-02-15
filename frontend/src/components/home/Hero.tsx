import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { RESTAURANT_INFO } from '../../data/menu';

export const Hero: React.FC = () => {
  // SEO: Update meta tags
  useEffect(() => {
    document.title = `${RESTAURANT_INFO.name} | ${RESTAURANT_INFO.tagline} | Homemade Food Delivery`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        `${RESTAURANT_INFO.name} - ${RESTAURANT_INFO.slogan}. Fresh homemade Banarasi food delivery. Authentic recipes, no preservatives, quick delivery.`
      );
    }
  }, []);

  return (
    <>
      {/* SEO: Structured Data */}
      <script type='application/ld+json'>
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Restaurant',
          name: RESTAURANT_INFO.name,
          description: RESTAURANT_INFO.description,
          image:
            'https://images.unsplash.com/photo-1585937302583-b8b27142025a?w=800',
          address: {
            '@type': 'PostalAddress',
            streetAddress: RESTAURANT_INFO.location
          },
          telephone: RESTAURANT_INFO.phone,
          email: RESTAURANT_INFO.email,
          openingHours: 'Mo-Su 08:00-23:00',
          priceRange: '₹40-₹150',
          servesCuisine: 'Indian, Banarasi'
        })}
      </script>

      <section className='relative bg-gradient-to-r from-orange-500 via-red-500 to-orange-600 overflow-hidden'>
        {/* Decorative background elements */}
        <div className='absolute inset-0 opacity-10'>
          <div className='absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl'></div>
          <div className='absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl'></div>
        </div>

        <div className='relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28'>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
            {/* Left content */}
            <div className='text-white space-y-6 z-10'>
              <div className='space-y-3'>
                <h1 className='text-5xl md:text-6xl font-black leading-tight'>
                  {RESTAURANT_INFO.name}
                </h1>
                <p className='text-2xl md:text-3xl font-light text-orange-50'>
                  {RESTAURANT_INFO.tagline}
                </p>
                <p className='text-lg md:text-xl text-orange-50 italic font-semibold'>
                  "{RESTAURANT_INFO.slogan}"
                </p>
              </div>

              <p className='text-lg md:text-xl text-orange-50 leading-relaxed max-w-md'>
                {RESTAURANT_INFO.description} Experience authentic Banarasi
                breakfast, parathas, and snacks prepared the traditional way.
              </p>

              {/* CTA Buttons */}
              <div className='flex flex-col sm:flex-row gap-4 pt-4'>
                <Link
                  to='/menu'
                  className='w-full sm:w-auto'>
                  <button
                    className='w-full bg-white text-orange-600 font-bold py-3 px-8 rounded-lg hover:bg-orange-50 transition-all duration-200 transform hover:scale-105 shadow-lg'
                    aria-label='Browse our complete menu of homemade Banarasi food'>
                    Browse Menu
                  </button>
                </Link>
                <Link
                  to='/register'
                  className='w-full sm:w-auto'>
                  <button
                    className='w-full border-2 border-white text-white font-bold py-3 px-8 rounded-lg hover:bg-white hover:bg-opacity-10 transition-all duration-200'
                    aria-label='Sign up for Banarasi Desi Khana food delivery'>
                    Get Started
                  </button>
                </Link>
              </div>

              {/* Trust badges with SEO */}
              <div className='flex flex-wrap gap-6 pt-6'>
                <div className='flex items-center gap-2 text-orange-50'>
                  <span className='text-2xl'>✓</span>
                  <span className='text-sm font-medium'>Fresh Daily Made</span>
                </div>
                <div className='flex items-center gap-2 text-orange-50'>
                  <span className='text-2xl'>🏠</span>
                  <span className='text-sm font-medium'>100% Homemade</span>
                </div>
                <div className='flex items-center gap-2 text-orange-50'>
                  <span className='text-2xl'>⚡</span>
                  <span className='text-sm font-medium'>45 Min Delivery</span>
                </div>
              </div>
            </div>

            {/* Right visual - Mother's illustration */}
            <div className='relative h-full min-h-96 flex items-center justify-center z-10'>
              <div className='space-y-6 text-center'>
                {/* Mother's cute illustration */}
                <div className='relative'>
                  <div className='w-64 h-72 mx-auto bg-gradient-to-b from-purple-100 to-orange-50 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-4'>
                    {/* Image */}
                    <img
                      src='/src/assets/mom icons/1.png'
                      alt='Mother cooking'
                      className='w-40 h-40 object-contain mb-4'
                    />

                    {/* Hindi Text Below Image */}
                    <div className='text-center'>
                      <p className='text-lg font-bold text-purple-800'>
                        माँ के हाथ
                      </p>
                      <p className='text-sm text-orange-600 font-medium'>
                        से तैयार
                      </p>
                    </div>
                  </div>
                  {/* Decorative elements around mother */}
                  <div
                    className='absolute -top-4 -left-4 text-4xl animate-spin'
                    style={{ animationDuration: '4s' }}>
                    🥘
                  </div>
                  <div
                    className='absolute -bottom-4 -right-4 text-4xl animate-bounce'
                    style={{ animationDuration: '2s' }}>
                    🍛
                  </div>
                  <div className='absolute top-1/2 -right-8 text-3xl animate-pulse'>
                    🌶️
                  </div>
                </div>
                <div className='inline-block bg-white bg-opacity-20 backdrop-blur-md rounded-full px-6 py-3 text-white font-semibold'>
                  Order in 3 minutes
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className='absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-pulse'>
            <svg
              className='w-6 h-6'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
              aria-hidden='true'>
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M19 14l-7 7m0 0l-7-7m7 7V3'
              />
            </svg>
          </div>
        </div>
      </section>
    </>
  );
};
