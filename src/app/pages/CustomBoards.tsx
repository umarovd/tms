import { useState } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Plus, GripVertical } from 'lucide-react';
import { toast } from 'sonner';

interface LoadCard {
  id: string;
  load: string;
  broker: string;
  route: string;
  rate: number;
  driver?: string;
}

interface Column {
  id: string;
  title: string;
  cards: LoadCard[];
}

const LoadCardItem = ({
  card,
  columnId,
  moveCard,
}: {
  card: LoadCard;
  columnId: string;
  moveCard: (cardId: string, fromColumn: string, toColumn: string) => void;
}) => {
  const [{ isDragging }, drag] = useDrag({
    type: 'card',
    item: { cardId: card.id, fromColumn: columnId },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  return (
    <div
      ref={drag}
      className={`bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all cursor-move ${
        isDragging ? 'opacity-50' : ''
      }`}
    >
      <div className="flex items-start justify-between mb-2">
        <div className="font-medium text-gray-900">{card.load}</div>
        <GripVertical className="w-4 h-4 text-gray-400" />
      </div>
      <div className="text-sm text-gray-600 mb-1">{card.broker}</div>
      <div className="text-sm text-gray-600 mb-2">{card.route}</div>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-emerald-600">
          ${card.rate.toLocaleString()}
        </span>
        {card.driver && (
          <span className="text-xs bg-gray-100 px-2 py-1 rounded">
            {card.driver}
          </span>
        )}
      </div>
    </div>
  );
};

const BoardColumn = ({
  column,
  moveCard,
}: {
  column: Column;
  moveCard: (cardId: string, fromColumn: string, toColumn: string) => void;
}) => {
  const [, drop] = useDrop({
    accept: 'card',
    drop: (item: { cardId: string; fromColumn: string }) => {
      if (item.fromColumn !== column.id) {
        moveCard(item.cardId, item.fromColumn, column.id);
      }
    },
  });

  return (
    <div
      ref={drop}
      className="flex-shrink-0 w-80 bg-gray-50 rounded-2xl p-4 h-fit"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900">{column.title}</h3>
        <span className="text-sm text-gray-500 bg-white px-2 py-1 rounded">
          {column.cards.length}
        </span>
      </div>
      <div className="space-y-3">
        {column.cards.map((card) => (
          <LoadCardItem
            key={card.id}
            card={card}
            columnId={column.id}
            moveCard={moveCard}
          />
        ))}
      </div>
    </div>
  );
};

export default function CustomBoards() {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'new',
      title: 'New',
      cards: [
        {
          id: '1',
          load: 'LOAD-2407',
          broker: 'Landstar',
          route: 'Miami, FL → Atlanta, GA',
          rate: 1400,
        },
      ],
    },
    {
      id: 'negotiations',
      title: 'Negotiations',
      cards: [
        {
          id: '2',
          load: 'LOAD-2408',
          broker: 'CH Robinson',
          route: 'Houston, TX → New Orleans, LA',
          rate: 1100,
        },
        {
          id: '3',
          load: 'LOAD-2409',
          broker: 'TQL',
          route: 'Denver, CO → Salt Lake City, UT',
          rate: 950,
        },
      ],
    },
    {
      id: 'assigned',
      title: 'Assigned',
      cards: [
        {
          id: '4',
          load: 'LOAD-2405',
          broker: 'Coyote Logistics',
          route: 'Seattle, WA → Portland, OR',
          rate: 850,
          driver: 'Sarah W.',
        },
      ],
    },
    {
      id: 'transit',
      title: 'In Transit',
      cards: [
        {
          id: '5',
          load: 'LOAD-2404',
          broker: 'TQL',
          route: 'LA, CA → Phoenix, AZ',
          rate: 1200,
          driver: 'Mike J.',
        },
      ],
    },
    {
      id: 'delivered',
      title: 'Delivered',
      cards: [
        {
          id: '6',
          load: 'LOAD-2403',
          broker: 'CH Robinson',
          route: 'Chicago, IL → Dallas, TX',
          rate: 2850,
          driver: 'John S.',
        },
      ],
    },
    {
      id: 'paid',
      title: 'Paid',
      cards: [
        {
          id: '7',
          load: 'LOAD-2402',
          broker: 'Coyote Logistics',
          route: 'Boston, MA → NYC, NY',
          rate: 800,
          driver: 'John S.',
        },
      ],
    },
  ]);

  const moveCard = (cardId: string, fromColumnId: string, toColumnId: string) => {
    setColumns((prevColumns) => {
      const newColumns = [...prevColumns];
      const fromColumn = newColumns.find((col) => col.id === fromColumnId);
      const toColumn = newColumns.find((col) => col.id === toColumnId);

      if (!fromColumn || !toColumn) return prevColumns;

      const cardIndex = fromColumn.cards.findIndex((c) => c.id === cardId);
      if (cardIndex === -1) return prevColumns;

      const [card] = fromColumn.cards.splice(cardIndex, 1);
      toColumn.cards.push(card);

      toast.success(`Moved ${card.load} to ${toColumn.title}`);

      return newColumns;
    });
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="p-8 h-full">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-gray-900 mb-1">
              Load Pipeline Board
            </h2>
            <p className="text-gray-600">
              Drag and drop loads between stages
            </p>
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors font-medium">
            <Plus className="w-5 h-5" />
            Create New Board
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-4">
          {columns.map((column) => (
            <BoardColumn
              key={column.id}
              column={column}
              moveCard={moveCard}
            />
          ))}
        </div>
      </div>
    </DndProvider>
  );
}
