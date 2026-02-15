import React from 'react';
import { Layout } from '../components/layout/Layout';
import { Hero } from '../components/home/Hero';
import { Features } from '../components/home/Features';
import { Categories } from '../components/home/Categories';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { CTASection } from '../components/home/CTASection';
import FromOurKitchen from '../components/home/FromOurKitchen';

export const HomePage: React.FC = () => {
  return (
    <Layout>
      <Hero />
      <Features />
      <Categories />
      <FromOurKitchen />
      <FeaturedProducts />
      <CTASection />
    </Layout>
  );
};
