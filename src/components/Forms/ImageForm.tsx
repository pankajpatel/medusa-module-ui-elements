import React from 'react';

interface ImageFormProps {
  data: any;
  onChange: (data: any) => void;
}

const ImageForm: React.FC<ImageFormProps> = ({ data, onChange }) => {
  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...data,
      asset: {
        ...data.asset,
        url: e.target.value
      }
    });
  };

  return (
    <div className="space-y-3">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Image URL
        </label>
        <input
          type="text"
          value={data.asset?.url || ''}
          onChange={handleUrlChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
          placeholder="https://example.com/image.jpg"
        />
      </div>
      
      {data.asset?.url && (
        <div className="mt-2">
          <img 
            src={data.asset.url} 
            alt="Preview" 
            className="max-h-32 rounded-md border border-gray-200 object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://via.placeholder.com/150?text=Invalid+Image+URL';
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageForm;