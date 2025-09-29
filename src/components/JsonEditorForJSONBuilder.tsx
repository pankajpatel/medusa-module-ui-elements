import React, { useState, useEffect } from 'react';
import { Check, AlertCircle } from 'lucide-react';

interface JsonEditorProps {
  data: any;
  onChange: (data: any) => void;
}

const JsonEditor: React.FC<JsonEditorProps> = ({ data, onChange }) => {
  const [jsonString, setJsonString] = useState<string>('');
  const [isValid, setIsValid] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      setJsonString(JSON.stringify(data, null, 2));
      setIsValid(true);
      setError(null);
    } catch (err) {
      setError(`Error parsing JSON: ${err instanceof Error ? err.message : String(err)}`);
      setIsValid(false);
    }
  }, [data]);

  const handleJsonChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setJsonString(value);
    
    try {
      const parsedJson = JSON.parse(value);
      setIsValid(true);
      setError(null);
      onChange(parsedJson);
    } catch (err) {
      setIsValid(false);
      setError(`Invalid JSON: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  return (
    <div className="relative">
      <div className="absolute right-3 top-3 z-10">
        {isValid ? (
          <div className="flex items-center text-green-600 bg-green-50 px-2 py-1 rounded-md text-sm">
            <Check className="h-4 w-4 mr-1" />
            <span>Valid JSON</span>
          </div>
        ) : (
          <div className="flex items-center text-red-600 bg-red-50 px-2 py-1 rounded-md text-sm">
            <AlertCircle className="h-4 w-4 mr-1" />
            <span>Invalid JSON</span>
          </div>
        )}
      </div>
      
      <textarea
        value={jsonString}
        onChange={handleJsonChange}
        className={`w-full h-[calc(100vh-300px)] min-h-[400px] p-4 font-mono text-sm border rounded-md focus:ring-2 focus:outline-none transition-colors duration-200 ${
          isValid 
            ? 'border-gray-300 focus:border-indigo-300 focus:ring-indigo-200' 
            : 'border-red-300 focus:border-red-300 focus:ring-red-200'
        }`}
        spellCheck="false"
      />
      
      {error && (
        <div className="mt-2 text-red-600 text-sm">
          {error}
        </div>
      )}
    </div>
  );
};

export default JsonEditor;