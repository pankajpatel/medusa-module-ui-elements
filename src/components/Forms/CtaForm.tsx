import React from 'react';

interface CtaFormProps {
  data: any;
  onChange: (data: any) => void;
}

const CtaForm: React.FC<CtaFormProps> = ({ data, onChange }) => {
  const handleLabelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...data,
      label: e.target.value
    });
  };

  const handleLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...data,
      link: e.target.value
    });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Label
        </label>
        <input
          type="text"
          value={data.label || ''}
          onChange={handleLabelChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          placeholder="Enter link text"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          URL
        </label>
        <input
          type="text"
          value={data.link || ''}
          onChange={handleLinkChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          placeholder="https://example.com"
        />
      </div>
    </div>
  );
};

export default CtaForm;