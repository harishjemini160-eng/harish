
import React from 'react';
import { CubeIcon } from './Icons';

const Header: React.FC = () => {
  return (
    <header className="text-center">
        <div className="inline-flex items-center gap-3 bg-gray-800 border border-gray-700 px-4 py-2 rounded-full">
            <CubeIcon />
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
                Merch Mockup Generator
            </h1>
        </div>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        Instantly create professional product mockups. Upload your logo, describe the product, and let AI do the rest.
      </p>
    </header>
  );
};

export default Header;
