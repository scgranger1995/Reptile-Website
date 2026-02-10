import React from 'react';

interface Props {
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onToggleVisible: () => void;
  isVisible: boolean;
  isFirst: boolean;
  isLast: boolean;
}

const BlockToolbar: React.FC<Props> = ({
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onToggleVisible,
  isVisible,
  isFirst,
  isLast,
}) => (
  <div className="absolute -top-3 right-2 z-30 flex items-center gap-0.5 rounded-lg bg-[#1C241D] border border-stone-700 shadow-xl px-1 py-0.5">
    <button
      onClick={onMoveUp}
      disabled={isFirst}
      className="p-1 rounded hover:bg-stone-700 text-stone-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
      title="Move up"
    >
      <span className="material-symbols-outlined text-base">arrow_upward</span>
    </button>
    <button
      onClick={onMoveDown}
      disabled={isLast}
      className="p-1 rounded hover:bg-stone-700 text-stone-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
      title="Move down"
    >
      <span className="material-symbols-outlined text-base">arrow_downward</span>
    </button>
    <div className="w-px h-4 bg-stone-700 mx-0.5" />
    <button
      onClick={onDuplicate}
      className="p-1 rounded hover:bg-stone-700 text-stone-400 hover:text-white transition-colors"
      title="Duplicate"
    >
      <span className="material-symbols-outlined text-base">content_copy</span>
    </button>
    <button
      onClick={onToggleVisible}
      className="p-1 rounded hover:bg-stone-700 text-stone-400 hover:text-white transition-colors"
      title={isVisible ? 'Hide block' : 'Show block'}
    >
      <span className="material-symbols-outlined text-base">
        {isVisible ? 'visibility' : 'visibility_off'}
      </span>
    </button>
    <div className="w-px h-4 bg-stone-700 mx-0.5" />
    <button
      onClick={onDelete}
      className="p-1 rounded hover:bg-red-900/50 text-stone-400 hover:text-red-400 transition-colors"
      title="Delete"
    >
      <span className="material-symbols-outlined text-base">delete</span>
    </button>
  </div>
);

export default BlockToolbar;
