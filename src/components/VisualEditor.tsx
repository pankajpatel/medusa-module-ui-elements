import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import MegaMenuForm from './Forms/MegaMenuForm';
import LinkForm from './Forms/LinkForm';
import { Trash2, GripVertical, ChevronDown, ChevronRight } from 'lucide-react';

interface VisualEditorProps {
  data: any[];
  onChange: (data: any[]) => void;
}

const VisualEditor: React.FC<VisualEditorProps> = ({ data, onChange }) => {
  const [collapsedItems, setCollapsedItems] = useState<Set<string>>(new Set());

  const handleDelete = (index: number) => {
    const newData = [...data];
    newData.splice(index, 1);
    onChange(newData);
  };

  const handleItemChange = (index: number, updatedItem: any) => {
    const newData = [...data];
    newData[index] = updatedItem;
    onChange(newData);
  };

  const toggleCollapse = (itemKey: string) => {
    setCollapsedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(itemKey)) {
        newSet.delete(itemKey);
      } else {
        newSet.add(itemKey);
      }
      return newSet;
    });
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const sourceIndex = result.source.index;
    const destinationIndex = result.destination.index;

    if (result.type === 'mainList') {
      const items = Array.from(data);
      const [reorderedItem] = items.splice(sourceIndex, 1);
      items.splice(destinationIndex, 0, reorderedItem);
      onChange(items);
    }
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="items" type="mainList">
        {(provided) => (
          <div
            {...provided.droppableProps}
            ref={provided.innerRef}
            className="space-y-6 overflow-y-auto max-h-[calc(100vh-260px)] pr-2"
          >
            {data.map((item, index) => (
              <Draggable
                key={item.key}
                draggableId={item.key}
                index={index}
              >
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    className={`group bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden transition-all duration-200 ${snapshot.isDragging ? 'shadow-lg ring-2 ring-indigo-500 ring-opacity-50' : 'hover:shadow-md'
                      }`}
                  >
                    <div className="bg-gray-50 px-4 py-2 flex items-center justify-between border-b border-gray-200">
                      <div className="flex items-center gap-2">
                        <span
                          {...provided.dragHandleProps}
                          className="cursor-move text-gray-400 hover:text-gray-600"
                        >
                          <GripVertical size={16} />
                        </span>
                        <button
                          onClick={() => toggleCollapse(item.key)}
                          className="flex items-center gap-2 focus:outline-none"
                        >
                          {collapsedItems.has(item.key) ? (
                            <ChevronRight size={16} />
                          ) : (
                            <ChevronDown size={16} />
                          )}
                          <h3 className="font-medium text-gray-700">
                            {item.type === 'dropdown'
                              ? `Mega Menu: ${item.title || 'Untitled'}`
                              : `Link: ${item.cta?.label || 'Untitled'}`
                            }
                          </h3>
                        </button>
                      </div>
                      <button
                        onClick={() => handleDelete(index)}
                        className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                        aria-label="Delete item"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    {!collapsedItems.has(item.key) && (
                      <div className="p-4">
                        {item.type === 'dropdown' ? (
                          <MegaMenuForm
                            data={item}
                            onChange={(updatedItem) => handleItemChange(index, updatedItem)}
                          />
                        ) : (
                          <LinkForm
                            data={item}
                            onChange={(updatedItem) => handleItemChange(index, updatedItem)}
                          />
                        )}
                      </div>
                    )}
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}

            {data.length === 0 && (
              <div className="bg-gray-50 border border-gray-200 border-dashed rounded-lg p-8 text-center">
                <p className="text-gray-500">No items added yet. Use the buttons above to add new items.</p>
              </div>
            )}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
};

export default VisualEditor;
