import React from 'react';
import { Blocks } from 'lucide-react';

export const NavBar: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Blocks className="h-6 w-6 text-indigo-600" />
          <h1 className="text-xl font-semibold text-gray-800">JSON Builder</h1>
        </div>
        <nav className="hidden md:flex items-center space-x-6">
          <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors duration-200">
            Documentation
          </a>
          <a href="#" className="text-gray-600 hover:text-indigo-600 transition-colors duration-200">
            Examples
          </a>
          <a href="#" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-200">
            Save
          </a>
        </nav>
        <button className="md:hidden text-gray-600">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
};