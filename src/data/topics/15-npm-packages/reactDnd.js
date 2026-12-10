const topic = {
  id: 'react-dnd',
  title: 'React DnD (Drag and Drop)',
  section: 'npm-packages',
  sectionTitle: 'NPM Packages',
  difficulty: 'advanced',
  estimatedMinutes: 45,
  content: [
    {
      type: 'text',
      body: 'React DnD is a set of React higher-order components and hooks for building complex drag-and-drop interfaces. It is built on top of a pluggable backend system — the most common being the HTML5 backend for desktop browsers. Unlike simpler drag libraries, React DnD models drag-and-drop as data transfer between sources and targets, which maps well to operations like reordering lists, moving items between columns (Kanban boards), and file uploads. It powers drag-and-drop in tools like Trello, Notion, and many production apps.',
    },
    {
      type: 'code',
      language: 'bash',
      title: 'Installation',
      code: `npm install react-dnd react-dnd-html5-backend`,
      explanation:
        'react-dnd is the core library with hooks and components. react-dnd-html5-backend is the backend that uses the native HTML5 drag-and-drop API. For touch devices, use react-dnd-touch-backend instead.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'DndProvider — Setting Up the Context',
      code: `import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

// Wrap your app (or the section that needs drag-and-drop) with DndProvider
function App() {
  return (
    <DndProvider backend={HTML5Backend}>
      <h1>My Kanban Board</h1>
      <KanbanBoard />
    </DndProvider>
  );
}

// For touch support, swap the backend:
// import { TouchBackend } from 'react-dnd-touch-backend';
// <DndProvider backend={TouchBackend}>`,
      explanation:
        'DndProvider creates a React context that all drag sources and drop targets use to communicate. The backend prop determines how drag events are captured — HTML5Backend uses native browser drag events, TouchBackend uses touch events. You only need one DndProvider, typically at the app root or around the drag-and-drop section.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useDrag — Making Elements Draggable',
      code: `import { useDrag } from 'react-dnd';

// Define drag types as constants to avoid typos
const ItemTypes = {
  CARD: 'card',
  COLUMN: 'column',
};

function DraggableCard({ id, text, index }) {
  const [{ isDragging }, dragRef] = useDrag({
    type: ItemTypes.CARD,     // what type of item this is
    item: { id, index },       // data sent to the drop target
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),  // track drag state for styling
    }),
  });

  return (
    <div
      ref={dragRef}
      style={{
        padding: '12px 16px',
        marginBottom: 8,
        background: 'white',
        borderRadius: 8,
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        opacity: isDragging ? 0.4 : 1,
        cursor: 'grab',
      }}
    >
      {text}
    </div>
  );
}`,
      explanation:
        'useDrag returns an array: [collectedProps, dragRef]. Attach dragRef to the DOM element that should be draggable. The type string identifies what kind of item is being dragged — drop targets can filter by type. The item object is the "payload" that the drop target receives. The collect function lets you read from the drag monitor to update styling (like reducing opacity while dragging).',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'useDrop — Creating Drop Targets',
      code: `import { useDrop } from 'react-dnd';

const ItemTypes = {
  CARD: 'card',
};

function DropZone({ onDrop, children }) {
  const [{ isOver, canDrop }, dropRef] = useDrop({
    accept: ItemTypes.CARD,       // which drag types this target accepts
    drop: (item) => {
      // item is the object from useDrag's item property
      console.log('Dropped card:', item.id);
      onDrop(item);
    },
    canDrop: (item) => {
      // optional: return false to reject certain items
      return true;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),      // is something hovering over this target?
      canDrop: monitor.canDrop(),    // can the current item be dropped here?
    }),
  });

  const backgroundColor = isOver && canDrop
    ? '#dcfce7'     // green highlight when hovering
    : canDrop
    ? '#f0fdf4'     // light green when dragging a compatible item
    : '#f9fafb';    // default

  return (
    <div
      ref={dropRef}
      style={{
        minHeight: 200,
        padding: 16,
        borderRadius: 12,
        border: '2px dashed #d1d5db',
        backgroundColor,
        transition: 'background-color 0.2s',
      }}
    >
      {children}
    </div>
  );
}`,
      explanation:
        'useDrop returns [collectedProps, dropRef]. Attach dropRef to the DOM element that should accept drops. The accept property specifies which drag types are allowed — if a dragged item has a different type, it will not trigger hover or drop on this target. The drop callback fires when an item is released over the target. The monitor provides real-time drag state like isOver and canDrop for visual feedback.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Drag Types and the Monitor',
      code: `import { useDrag, useDrop } from 'react-dnd';

// Types prevent incompatible drops
const ItemTypes = {
  TASK: 'task',
  FILE: 'file',
  IMAGE: 'image',
};

// This drop zone only accepts TASKs — dragging a FILE over it does nothing
function TaskColumn({ tasks, onTaskDrop }) {
  const [{ isOver }, dropRef] = useDrop({
    accept: ItemTypes.TASK,
    drop: (item) => onTaskDrop(item),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div ref={dropRef}>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </div>
  );
}

// This drop zone accepts both FILEs and IMAGEs
function UploadArea({ onUpload }) {
  const [{ isOver, itemType }, dropRef] = useDrop({
    accept: [ItemTypes.FILE, ItemTypes.IMAGE],
    drop: (item) => onUpload(item),
    collect: (monitor) => ({
      isOver: monitor.isOver(),
      itemType: monitor.getItemType(),  // which type is being dragged
    }),
  });

  return (
    <div ref={dropRef}>
      {isOver && itemType === ItemTypes.IMAGE
        ? 'Drop image here'
        : 'Drop files here'}
    </div>
  );
}

// The monitor provides rich drag state
// monitor.isDragging()       — is this specific item being dragged?
// monitor.isOver()           — is something hovering over this target?
// monitor.isOver({ shallow: true }) — hovering directly (not a nested target)?
// monitor.canDrop()          — can the current item be dropped here?
// monitor.getItemType()      — the type string of the dragged item
// monitor.getItem()          — the item data object
// monitor.getDropResult()    — the return value of the drop handler`,
      explanation:
        'Drag types are the core concept that makes React DnD powerful. They act as a contract between drag sources and drop targets. A drop target with accept: "task" will completely ignore items of type "file". You can accept multiple types using an array. The monitor object gives you real-time information about the drag operation, which you use for visual feedback and conditional logic.',
    },
    {
      type: 'code',
      language: 'jsx',
      title: 'Complete Sortable List Example',
      code: `import { useState, useCallback, useRef } from 'react';
import { DndProvider, useDrag, useDrop } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

const ItemTypes = { SORTABLE_ITEM: 'sortable-item' };

function SortableItem({ id, text, index, moveItem }) {
  const ref = useRef(null);

  const [{ isDragging }, dragRef] = useDrag({
    type: ItemTypes.SORTABLE_ITEM,
    item: { id, index },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [{ isOver }, dropRef] = useDrop({
    accept: ItemTypes.SORTABLE_ITEM,
    hover: (draggedItem) => {
      if (draggedItem.index === index) return;

      moveItem(draggedItem.index, index);
      // Update the dragged item's index so subsequent hovers work correctly
      draggedItem.index = index;
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  // Combine both refs onto one element
  dragRef(dropRef(ref));

  return (
    <div
      ref={ref}
      style={{
        padding: '12px 16px',
        marginBottom: 4,
        background: isOver ? '#eef2ff' : 'white',
        borderRadius: 8,
        border: '1px solid #e5e7eb',
        opacity: isDragging ? 0.3 : 1,
        cursor: 'grab',
        transition: 'background 0.15s',
      }}
    >
      {text}
    </div>
  );
}

function SortableList() {
  const [items, setItems] = useState([
    { id: '1', text: 'Learn React fundamentals' },
    { id: '2', text: 'Build a project with Vite' },
    { id: '3', text: 'Add TypeScript support' },
    { id: '4', text: 'Write tests with Vitest' },
    { id: '5', text: 'Deploy to production' },
  ]);

  const moveItem = useCallback((fromIndex, toIndex) => {
    setItems((prev) => {
      const updated = [...prev];
      const [moved] = updated.splice(fromIndex, 1);
      updated.splice(toIndex, 0, moved);
      return updated;
    });
  }, []);

  return (
    <DndProvider backend={HTML5Backend}>
      <div style={{ maxWidth: 400, margin: '0 auto' }}>
        <h2>Drag to Reorder</h2>
        {items.map((item, index) => (
          <SortableItem
            key={item.id}
            id={item.id}
            text={item.text}
            index={index}
            moveItem={moveItem}
          />
        ))}
      </div>
    </DndProvider>
  );
}

export default SortableList;`,
      explanation:
        'This is the classic sortable list pattern. Each item is both a drag source and a drop target. When you hover a dragged item over another item, the hover callback fires and reorders the array in state. The key trick is mutating draggedItem.index after the move so subsequent hover callbacks use the correct index. The refs are composed by calling dragRef(dropRef(ref)) to make one element both draggable and droppable.',
    },
    {
      type: 'tip',
      body: 'For simpler drag-and-drop needs (just reordering a list), consider @dnd-kit or react-beautiful-dnd (now maintained as @hello-pangea/dnd). React DnD shines when you need complex multi-type drag-and-drop with fine-grained control over behavior.',
    },
    {
      type: 'warning',
      body: 'Never place a DndProvider inside another DndProvider. If your app already has one at the root, do not add another in a child component. Multiple providers will cause errors. If you are building a reusable component, accept a "no-provider" option or check for an existing context.',
    },
  ],
  quiz: [
    {
      id: 'dnd-q1',
      difficulty: 'basic',
      question: 'What is the purpose of DndProvider?',
      options: [
        'It creates a visual drag indicator on the screen',
        'It provides the React context and backend that all drag sources and drop targets communicate through',
        'It handles animations during drag operations',
        'It stores the state of all draggable items',
      ],
      correctIndex: 1,
      explanation:
        'DndProvider creates the drag-and-drop context and connects it to a backend (HTML5Backend, TouchBackend). All useDrag and useDrop hooks need this context to work. It is typically placed at the app root or around the section that needs drag-and-drop.',
    },
    {
      id: 'dnd-q2',
      difficulty: 'intermediate',
      question: 'What is the role of the "type" in useDrag and "accept" in useDrop?',
      options: [
        'They define the visual appearance of the drag ghost',
        'They create a contract so drop targets only respond to compatible drag types',
        'They determine the animation speed of the drag operation',
        'They set the z-index of the dragged element',
      ],
      correctIndex: 1,
      explanation:
        'Drag types act as a contract between sources and targets. A drop target with accept: "card" will only respond to items dragged with type: "card". Items of other types will be completely ignored, preventing incompatible drops.',
    },
    {
      id: 'dnd-q3',
      difficulty: 'advanced',
      question: 'In a sortable list, why do you mutate draggedItem.index in the hover callback?',
      options: [
        'To trigger a re-render of the dragged component',
        'Because React DnD requires mutable item objects',
        'So subsequent hover callbacks use the updated index after the list has been reordered',
        'To prevent the drop event from firing prematurely',
      ],
      correctIndex: 2,
      explanation:
        'When you reorder items in state, the dragged item moves to a new position. If you do not update draggedItem.index, the next hover callback will use the old index, causing incorrect reordering. Mutating it directly (not through state) is intentional — it keeps the drag operation in sync with the list state without triggering extra renders.',
    },
  ],
};

export default topic;
