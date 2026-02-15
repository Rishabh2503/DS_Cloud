import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Layout } from '../components/layout/Layout';
import { Hero } from '../components/home/Hero';
import { Features } from '../components/home/Features';
import { Categories } from '../components/home/Categories';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { CTASection } from '../components/home/CTASection';
import FromOurKitchen from '../components/home/FromOurKitchen';
export const HomePage = () => {
    return (_jsxs(Layout, { children: [_jsx(Hero, {}), _jsx(Features, {}), _jsx(Categories, {}), _jsx(FromOurKitchen, {}), _jsx(FeaturedProducts, {}), _jsx(CTASection, {})] }));
};
