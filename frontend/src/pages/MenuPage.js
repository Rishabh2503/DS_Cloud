import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import React, { useMemo, useState } from 'react';
import { Layout } from '../components/layout/Layout';
import { MENU_ITEMS, MENU_CATEGORIES, RESTAURANT_INFO } from '../data/menu';
import { useCartStore } from '../stores/cartStore';
export const MenuPage = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const { addItem } = useCartStore();
    // SEO: Page title and metadata
    React.useEffect(() => {
        document.title = `Menu | ${RESTAURANT_INFO.name} | Authentic Banarasi Food Delivery`;
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription) {
            metaDescription.setAttribute('content', `Browse ${RESTAURANT_INFO.name} menu. Authentic Banarasi breakfast, parathas, snacks. Fresh homemade food prepared daily.`);
        }
    }, []);
    // Filter items
    const filteredItems = useMemo(() => {
        if (selectedCategory === 'all')
            return MENU_ITEMS;
        return MENU_ITEMS.filter((item) => item.category === selectedCategory);
    }, [selectedCategory]);
    const handleAddToCart = (item) => {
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
    return (_jsxs(Layout, { children: [_jsx("script", { type: "application/ld+json", children: JSON.stringify({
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
                }) }), _jsx("section", { className: "bg-gradient-to-r from-orange-500 to-red-500 text-white py-12", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("h1", { className: "text-4xl md:text-5xl font-bold mb-4", children: [RESTAURANT_INFO.name, " Menu"] }), _jsxs("p", { className: "text-lg text-orange-50 max-w-2xl", children: ["Fresh, authentic Banarasi food prepared to order. ", MENU_ITEMS.length, " delicious items to choose from."] })] }) }), _jsx("section", { className: "bg-white sticky top-20 z-30 shadow-md", children: _jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6", children: _jsxs("div", { className: "flex overflow-x-auto gap-4 pb-2", children: [_jsx("button", { onClick: () => setSelectedCategory('all'), className: `px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${selectedCategory === 'all'
                                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`, children: "All Items" }), MENU_CATEGORIES.map((category) => (_jsx("button", { onClick: () => setSelectedCategory(category.id), className: `px-6 py-2 rounded-full font-semibold whitespace-nowrap transition-all ${selectedCategory === category.id
                                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`, children: category.name.split(' ')[0] }, category.id)))] }) }) }), _jsx("section", { className: "py-12 bg-gradient-to-b from-white to-orange-50", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsxs("p", { className: "text-gray-600 mb-8 text-sm font-medium", children: ["Showing ", filteredItems.length, " items", selectedCategory !== 'all' &&
                                    ` in ${MENU_CATEGORIES.find((c) => c.id === selectedCategory)?.name}`] }), _jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8", children: filteredItems.map((item) => (_jsxs("article", { className: "bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 group flex flex-col", itemScope: true, itemType: "https://schema.org/MenuItem", children: [_jsxs("div", { className: "relative bg-gradient-to-br from-orange-100 to-red-100 h-48 flex items-center justify-center overflow-hidden group-hover:from-orange-200 group-hover:to-red-200 transition-all duration-300", children: [item.badge && (_jsx("div", { className: "absolute top-3 right-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg transform -rotate-12 group-hover:rotate-0 transition-transform duration-300 z-10", children: item.badge })), _jsx("img", { src: item.image, alt: item.name, className: "w-full h-full object-cover group-hover:scale-110 transition-transform duration-300", itemProp: "image" })] }), _jsxs("div", { className: "p-6 flex-grow flex flex-col", children: [_jsxs("div", { className: "mb-3", children: [_jsx("h3", { className: "text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors duration-200", itemProp: "name", children: item.name }), _jsx("p", { className: "text-xs text-orange-600 font-semibold capitalize", children: MENU_CATEGORIES.find((c) => c.id === item.category)?.name })] }), _jsx("p", { className: "text-sm text-gray-600 mb-4 line-clamp-3", itemProp: "description", children: item.description }), _jsxs("div", { className: "flex items-center justify-between mb-4 text-xs", children: [item.rating && (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "flex gap-0.5", children: Array.from({ length: 5 }).map((_, i) => (_jsx("span", { className: i < Math.floor(item.rating) ? 'text-yellow-400' : 'text-gray-300', children: "\u2605" }, i))) }), _jsx("span", { className: "text-gray-600 font-semibold", children: item.rating })] })), item.views && (_jsxs("span", { className: "text-gray-500", children: [item.views.toLocaleString(), " views"] }))] }), _jsxs("div", { className: "flex items-center justify-between mb-4", children: [_jsxs("div", { className: "flex items-baseline gap-2", children: [_jsxs("span", { className: "text-2xl font-bold text-orange-600", itemProp: "price", content: item.price.toString(), children: ["\u20B9", item.price] }), item.originalPrice && (_jsxs(_Fragment, { children: [_jsxs("span", { className: "text-sm text-gray-500 line-through", children: ["\u20B9", item.originalPrice] }), _jsxs("span", { className: "text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full", children: [Math.round(((item.originalPrice - item.price) /
                                                                                item.originalPrice) *
                                                                                100), "% off"] })] }))] }), _jsxs("div", { className: "text-xs text-gray-500 flex items-center gap-1", children: [_jsx("span", { children: "\u23F1" }), _jsxs("span", { itemProp: "prepTime", children: [item.preparationTime, " min"] })] })] }), _jsx("meta", { itemProp: "priceCurrency", content: "INR" }), _jsx("meta", { itemProp: "availability", content: "https://schema.org/InStock" }), _jsx("button", { onClick: () => handleAddToCart(item), className: "w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-3 rounded-lg hover:from-orange-600 hover:to-red-600 transition-all duration-200 transform hover:scale-105 shadow-md mt-auto", "aria-label": `Add ${item.name} to cart`, children: "Add to Cart" })] })] }, item.id))) }), filteredItems.length === 0 && (_jsx("div", { className: "text-center py-12", children: _jsx("p", { className: "text-gray-600 text-lg", children: "No items found in this category." }) }))] }) }), _jsx("section", { className: "bg-white py-12", children: _jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [_jsx("h2", { className: "text-3xl font-bold text-gray-900 mb-6", children: "About Our Menu" }), _jsxs("div", { className: "grid md:grid-cols-2 gap-8", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-xl font-bold text-orange-700 mb-4", children: "Fresh & Homemade" }), _jsxs("p", { className: "text-gray-700 leading-relaxed mb-4", children: ["Every item in our ", RESTAURANT_INFO.name, " menu is carefully prepared using traditional Banarasi recipes. We use only the freshest ingredients and no artificial preservatives. Each dish is made to order, ensuring you get the hottest and freshest food possible."] }), _jsx("p", { className: "text-gray-700 leading-relaxed", children: "Our commitment to quality means we never compromise on taste or nutrition. Whether it's breakfast, snacks, or quick meals, every item reflects our passion for authentic food." })] }), _jsxs("div", { children: [_jsx("h3", { className: "text-xl font-bold text-orange-700 mb-4", children: "Quick & Convenient" }), _jsx("p", { className: "text-gray-700 leading-relaxed mb-4", children: "Enjoy authentic Banarasi food without leaving your home. Our delivery is fast - most items reach you within 45 minutes of ordering." }), _jsxs("p", { className: "text-gray-700 leading-relaxed", children: ["With ", MENU_ITEMS.length, " delicious options ranging from healthy breakfast items to crispy snacks, there's something for everyone. Perfect for busy professionals, students, or families looking for quick meals."] })] })] })] }) })] }));
};
