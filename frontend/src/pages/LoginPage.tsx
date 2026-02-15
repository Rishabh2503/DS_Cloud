import React from 'react';
import { Layout } from '../components/layout/Layout';
import { LoginForm } from '../components/LoginForm';

export const LoginPage: React.FC = () => {
  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-md mx-auto bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold text-center mb-6">Login</h2>
          <LoginForm />
          <p className="text-center mt-4">
            Don't have an account?{' '}
            <a href="/register" className="text-primary-500 hover:text-primary-600 font-semibold">
              Register
            </a>
          </p>
        </div>
      </div>
    </Layout>
  );
};
