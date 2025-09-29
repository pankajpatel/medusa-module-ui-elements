import React, { useState } from 'react';
import { TabSelector } from './TabSelector';
import VisualEditor from './VisualEditor';
import JsonEditor from './JsonEditorForJSONBuilder';
import { JsonPreview } from './JsonPreview';
import { generateKey } from '../utils/keyGenerator';
// import { defaultFormData } from '../data/defaultData';

const JsonBuilder: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'visual' | 'json'>('visual');
  const [formData, setFormData] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleVisualUpdate = (newData: any[]) => {
    try {
      setFormData(newData);
      setError(null);
    } catch (err) {
      setError(`Error updating data: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const handleJsonUpdate = (newData: any) => {
    try {
      setFormData(newData);
      setError(null);
    } catch (err) {
      setError(`Invalid JSON structure: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  const addNewItem = (type: 'dropdown' | 'link') => {
    const newItem = type === 'dropdown'
      ? {
        type: 'dropdown',
        key: generateKey(),
        title: 'New Mega Menu',
        columns: [
          {
            key: generateKey(),
            title: 'Column 1',
            links: [
              {
                cta: {
                  label: 'New Link',
                  link: '#',
                  type: 'cta',
                  key: generateKey()
                },
                type: 'link',
                key: generateKey()
              }
            ]
          }
        ],
        cards: [
          {
            type: 'card',
            key: generateKey(),
            title: 'Featured Card',
            cta: {
              label: 'Learn More',
              link: '#',
              type: 'cta',
              key: generateKey()
            },
            image: {
              key: generateKey(),
              type: 'image',
              asset: {
                url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600'
              }
            }
          }
        ]
      }
      : {
        cta: {
          label: 'New Link',
          link: '#',
          type: 'cta',
          key: generateKey()
        },
        type: 'link',
        key: generateKey()
      };

    setFormData([...formData, newItem]);
  };

  return (
    <div className="container mx-auto">
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="border-b border-gray-200">
          <TabSelector activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        <div className="p-4 md:p-6">
          <div className="flex flex-col lg:flex-row gap-6">
            <div className="lg:w-3/5 flex flex-col">
              {/* Controls */}
              <div className="mb-4 flex justify-between items-center">
                <h2 className="text-lg font-medium text-gray-800">
                  {activeTab === 'visual' ? 'Visual Editor' : 'JSON Editor'}
                </h2>
                {activeTab === 'visual' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => addNewItem('link')}
                      className="px-3 py-1.5 bg-blue-50 text-blue-600 text-sm rounded-md border border-blue-200 hover:bg-blue-100 transition-colors duration-200"
                    >
                      + Add Link
                    </button>
                    <button
                      onClick={() => addNewItem('dropdown')}
                      className="px-3 py-1.5 bg-indigo-50 text-indigo-600 text-sm rounded-md border border-indigo-200 hover:bg-indigo-100 transition-colors duration-200"
                    >
                      + Add Mega Menu
                    </button>
                  </div>
                )}
              </div>

              {/* Editors */}
              {activeTab === 'visual' ? (
                <VisualEditor data={formData} onChange={handleVisualUpdate} />
              ) : (
                <JsonEditor data={formData} onChange={handleJsonUpdate} />
              )}

              {/* Error display */}
              {error && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
                  {error}
                </div>
              )}
            </div>

            {/* Preview */}
            <div className="lg:w-2/5">
              <div className="mb-4">
                <h2 className="text-lg font-medium text-gray-800">Preview</h2>
              </div>
              <JsonPreview data={formData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JsonBuilder;
