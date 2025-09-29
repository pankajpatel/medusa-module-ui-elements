import React from 'react';
import { Code, Eye } from 'lucide-react';

interface TabSelectorProps {
  activeTab: 'visual' | 'json';
  onTabChange: (tab: 'visual' | 'json') => void;
}

export const TabSelector: React.FC<TabSelectorProps> = ({ activeTab, onTabChange }) => {
  return (
    <div className="flex border-b border-gray-200">
      <button
        className={`flex items-center space-x-2 py-4 px-6 text-sm font-medium transition-colors duration-200 relative ${
          activeTab === 'visual'
            ? 'text-indigo-600 hover:text-indigo-800'
            : 'text-gray-500 hover:text-gray-700'
        }`}
        onClick={() => onTabChange('visual')}
      >
        <Eye className="h-4 w-4" />
        <span>Visual Editor</span>
        {activeTab === 'visual' && (
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600"></span>
        )}
      </button>
      <button
        className={`flex items-center space-x-2 py-4 px-6 text-sm font-medium transition-colors duration-200 relative ${
          activeTab === 'json'
            ? 'text-indigo-600 hover:text-indigo-800'
            : 'text-gray-500 hover:text-gray-700'
        }`}
        onClick={() => onTabChange('json')}
      >
        <Code className="h-4 w-4" />
        <span>JSON Editor</span>
        {activeTab === 'json' && (
          <span className="absolute bottom-0 left-0 w-full h-0.5 bg-indigo-600"></span>
        )}
      </button>
    </div>
  );
};