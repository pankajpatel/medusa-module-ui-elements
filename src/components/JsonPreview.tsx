import React from 'react';

interface JsonPreviewProps {
  data: any;
}

export const JsonPreview: React.FC<JsonPreviewProps> = ({ data }) => {
  // Recursive function to render JSON with proper indentation
  const renderJson = (obj: any, depth = 1): JSX.Element => {
    if (Array.isArray(obj)) {
      return (
        <div className="pl-4 border-l-2 border-indigo-100">
          {obj.map((item, i) => (
            <div key={i} className="mb-2">
              <span className="text-gray-500">[{i}]</span>:{' '}
              {typeof item === 'object' && item !== null ? (
                renderJson(item, depth + 1)
              ) : (
                <span className={getValueClass(item)}>{formatValue(item)}</span>
              )}
            </div>
          ))}
        </div>
      );
    } else if (typeof obj === 'object' && obj !== null) {
      return (
        <div className="pl-4 border-l-2 border-indigo-100">
          {Object.entries(obj).map(([key, value], i) => (
            <div key={key} className="mb-2">
              <span className="text-blue-600 font-medium">{key}</span>:{' '}
              {typeof value === 'object' && value !== null ? (
                renderJson(value, depth + 1)
              ) : (
                <span className={getValueClass(value)}>{formatValue(value)}</span>
              )}
            </div>
          ))}
        </div>
      );
    }

    return <span className={getValueClass(obj)}>{formatValue(obj)}</span>;
  };

  const getValueClass = (value: any): string => {
    if (typeof value === 'string') return 'text-green-600';
    if (typeof value === 'number') return 'text-purple-600';
    if (typeof value === 'boolean') return 'text-orange-600';
    if (value === null) return 'text-gray-500';
    return 'text-gray-800';
  };

  const formatValue = (value: any): string => {
    if (typeof value === 'string') return `"${value}"`;
    if (value === null) return 'null';
    return String(value);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 overflow-y-auto max-h-[calc(100vh-260px)]">
      <pre className="text-sm font-mono whitespace-pre-wrap break-words">
        {renderJson(data)}
      </pre>
    </div>
  );
};