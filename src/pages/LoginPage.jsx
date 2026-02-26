import React from 'react';
import { Toaster } from 'react-hot-toast';
import LoginForm from '../components/LoginForm';

const LoginPage = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <Toaster position="top-right" />
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Sistema de Matrículas
        </h2>
        <LoginForm />
      </div>
    </div>
  );
};

export default LoginPage;
