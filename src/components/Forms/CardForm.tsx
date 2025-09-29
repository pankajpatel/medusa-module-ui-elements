import React from 'react';
import CtaForm from './CtaForm';
import ImageForm from './ImageForm';

interface CardFormProps {
  data: any;
  onChange: (data: any) => void;
}

const CardForm: React.FC<CardFormProps> = ({ data, onChange }) => {
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...data,
      title: e.target.value
    });
  };

  const handleCtaChange = (updatedCta: any) => {
    onChange({
      ...data,
      cta: updatedCta
    });
  };

  const handleImageChange = (updatedImage: any) => {
    onChange({
      ...data,
      image: updatedImage
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Card Title
        </label>
        <input
          type="text"
          value={data.title || ''}
          onChange={handleTitleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
        />
      </div>
      
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">CTA</h4>
        <div className="pl-3 border-l-2 border-gray-200">
          <CtaForm 
            data={data.cta} 
            onChange={handleCtaChange} 
          />
        </div>
      </div>
      
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-2">Image</h4>
        <div className="pl-3 border-l-2 border-gray-200">
          <ImageForm 
            data={data.image} 
            onChange={handleImageChange} 
          />
        </div>
      </div>
    </div>
  );
};

export default CardForm;