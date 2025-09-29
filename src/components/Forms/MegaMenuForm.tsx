import type { ChangeEvent, FC } from 'react';
import { PlusCircle, Trash2, GripVertical } from 'lucide-react';
import LinkForm from './LinkForm';
import CardForm from './CardForm';
import ColumnForm from './ColumnForm';
import { generateKey } from '../../utils/keyGenerator';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';

interface MegaMenuFormProps {
  data: any;
  onChange: (data: any) => void;
}

const MegaMenuForm: FC<MegaMenuFormProps> = ({ data, onChange }) => {
  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange({
      ...data,
      title: e.target.value
    });
  };

  const addColumn = () => {
    const newColumn = {
      key: generateKey(),
      title: 'New Column',
      links: []
    };

    onChange({
      ...data,
      columns: [...data.columns, newColumn]
    });
  };

  const updateColumn = (index: number, updatedColumn: any) => {
    const newColumns = [...data.columns];
    newColumns[index] = updatedColumn;

    onChange({
      ...data,
      columns: newColumns
    });
  };

  const removeColumn = (index: number) => {
    const newColumns = [...data.columns];
    newColumns.splice(index, 1);

    onChange({
      ...data,
      columns: newColumns
    });
  };

  const addCard = () => {
    const newCard = {
      type: 'card',
      key: generateKey(),
      title: 'New Card',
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
    };

    onChange({
      ...data,
      cards: [...data.cards, newCard]
    });
  };

  const updateCard = (index: number, updatedCard: any) => {
    const newCards = [...data.cards];
    newCards[index] = updatedCard;

    onChange({
      ...data,
      cards: newCards
    });
  };

  const removeCard = (index: number) => {
    const newCards = [...data.cards];
    newCards.splice(index, 1);

    onChange({
      ...data,
      cards: newCards
    });
  };

  const onDragEnd = (result: any) => {
    if (!result.destination) return;

    const sourceIndex = result.source.index;
    const destinationIndex = result.destination.index;
    const listType = result.type;

    if (listType === 'columns') {
      const newColumns = Array.from(data.columns);
      const [reorderedItem] = newColumns.splice(sourceIndex, 1);
      newColumns.splice(destinationIndex, 0, reorderedItem);
      onChange({
        ...data,
        columns: newColumns
      });
    } else if (listType === 'cards') {
      const newCards = Array.from(data.cards);
      const [reorderedItem] = newCards.splice(sourceIndex, 1);
      newCards.splice(destinationIndex, 0, reorderedItem);
      onChange({
        ...data,
        cards: newCards
      });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Menu Title
        </label>
        <input
          type="text"
          value={data.title || ''}
          onChange={handleTitleChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
        />
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        {/* Columns */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-md font-medium text-gray-700">Columns</h3>
            <button
              type="button"
              onClick={addColumn}
              className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-800 transition-colors duration-200"
            >
              <PlusCircle className="h-4 w-4 mr-1" />
              Add Column
            </button>
          </div>

          <Droppable droppableId="columns" type="columns">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="space-y-4"
              >
                {data.columns.map((column: any, index: number) => (
                  <Draggable
                    key={column.key}
                    draggableId={column.key}
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`border border-gray-200 rounded-md p-4 bg-gray-50 transition-all duration-200 ${snapshot.isDragging ? 'shadow-lg ring-2 ring-indigo-500 ring-opacity-50' : ''
                          }`}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center gap-2">
                            <span
                              {...provided.dragHandleProps}
                              className="cursor-move text-gray-400 hover:text-gray-600"
                            >
                              <GripVertical className="h-4 w-4" />
                            </span>
                            <h4 className="text-sm font-medium text-gray-700">
                              Column {index + 1}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeColumn(index)}
                            className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <ColumnForm
                          data={column}
                          onChange={(updatedColumn) => updateColumn(index, updatedColumn)}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}

                {data.columns.length === 0 && (
                  <div className="text-center py-4 bg-gray-50 border border-gray-200 border-dashed rounded-md">
                    <p className="text-gray-500 text-sm">No columns added yet</p>
                  </div>
                )}
              </div>
            )}
          </Droppable>
        </div>

        {/* Cards */}
        <div>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-md font-medium text-gray-700">Cards</h3>
            <button
              type="button"
              onClick={addCard}
              className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-800 transition-colors duration-200"
            >
              <PlusCircle className="h-4 w-4 mr-1" />
              Add Card
            </button>
          </div>

          <Droppable droppableId="cards" type="cards">
            {(provided) => (
              <div
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="space-y-4"
              >
                {data.cards.map((card: any, index: number) => (
                  <Draggable
                    key={card.key}
                    draggableId={card.key}
                    index={index}
                  >
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`border border-gray-200 rounded-md p-4 bg-gray-50 transition-all duration-200 ${snapshot.isDragging ? 'shadow-lg ring-2 ring-indigo-500 ring-opacity-50' : ''
                          }`}
                      >
                        <div className="flex justify-between items-center mb-3">
                          <div className="flex items-center gap-2">
                            <span
                              {...provided.dragHandleProps}
                              className="cursor-move text-gray-400 hover:text-gray-600"
                            >
                              <GripVertical className="h-4 w-4" />
                            </span>
                            <h4 className="text-sm font-medium text-gray-700">
                              Card {index + 1}
                            </h4>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeCard(index)}
                            className="text-gray-400 hover:text-red-500 transition-colors duration-200"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <CardForm
                          data={card}
                          onChange={(updatedCard) => updateCard(index, updatedCard)}
                        />
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}

                {data.cards.length === 0 && (
                  <div className="text-center py-4 bg-gray-50 border border-gray-200 border-dashed rounded-md">
                    <p className="text-gray-500 text-sm">No cards added yet</p>
                  </div>
                )}
              </div>
            )}
          </Droppable>
        </div>
      </DragDropContext>
    </div>
  );
};

export default MegaMenuForm;
