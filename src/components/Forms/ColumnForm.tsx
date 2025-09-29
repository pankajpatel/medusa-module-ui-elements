import React from 'react';
import { PlusCircle, Trash2, GripVertical } from 'lucide-react';
import LinkForm from './LinkForm';
import { generateKey } from '../../utils/keyGenerator';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

interface ColumnFormProps {
  data: any;
  onChange: (data: any) => void;
}

const ColumnForm: React.FC<ColumnFormProps> = ({ data, onChange }) => {
  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...data,
      title: e.target.value
    });
  };

  const addLink = () => {
    const newLink = {
      cta: {
        label: 'New Link',
        link: '#',
        type: 'cta',
        key: generateKey()
      },
      type: 'link',
      key: generateKey()
    };

    onChange({
      ...data,
      links: [...data.links, newLink]
    });
  };

  const updateLink = (index: number, updatedLink: any) => {
    const newLinks = [...data.links];
    newLinks[index] = updatedLink;
    
    onChange({
      ...data,
      links: newLinks
    });
  };

  const removeLink = (index: number) => {
    const newLinks = [...data.links];
    newLinks.splice(index, 1);
    
    onChange({
      ...data,
      links: newLinks
    });
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const sourceIndex = result.source.index;
    const destinationIndex = result.destination.index;
    const newLinks = Array.from(data.links);
    const [reorderedItem] = newLinks.splice(sourceIndex, 1);
    newLinks.splice(destinationIndex, 0, reorderedItem);

    onChange({
      ...data,
      links: newLinks
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Column Title
        </label>
        <input
          type="text"
          value={data.title || ''}
          onChange={handleTitleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
        />
      </div>
      
      <div>
        <div className="flex justify-between items-center mb-3">
          <h4 className="text-sm font-medium text-gray-700">Links</h4>
          <button
            type="button"
            onClick={addLink}
            className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-800 transition-colors duration-200"
          >
            <PlusCircle className="h-4 w-4 mr-1" />
            Add Link
          </button>
        </div>
        
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId={`column-${data.key}`}>
            {(provided) => (
              <div 
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="space-y-3"
              >
                {data.links.map((link: any, index: number) => (
                  <Draggable
                    key={link.key}
                    draggableId={link.key}
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`border border-gray-200 rounded-md p-3 bg-white transition-all duration-200 ${
                          snapshot.isDragging ? 'shadow-lg ring-2 ring-indigo-500 ring-opacity-50' : ''
                        }`}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <div className="flex items-center gap-2">
                            <span
                              {...provided.dragHandleProps}
                              className="cursor-move text-gray-400 hover:text-gray-600"
                            >
                              <GripVertical className="h-4 w-4" />
                            </span>
                            <h5 className="text-xs font-medium text-gray-700">
                              Link {index + 1}
                            </h5>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeLink(index)}
                            className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <LinkForm 
                          data={link} 
                          onChange={(updatedLink) => updateLink(index, updatedLink)} 
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
                
                {data.links.length === 0 && (
                  <div className="text-center py-3 bg-white border border-gray-200 border-dashed rounded-md">
                    <p className="text-gray-500 text-sm">No links added yet</p>
                  </div>
                )}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
};

export default ColumnForm;