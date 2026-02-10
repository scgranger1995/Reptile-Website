import React from 'react';
import type { Block } from '../../../types-page-editor';
import { BLOCK_LABELS } from '../../../components/blocks';
import BlockToolbar from './BlockToolbar';

interface Props {
  block: Block;
  index: number;
  total: number;
  isSelected: boolean;
  onSelect: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onToggleVisible: () => void;
  children: React.ReactNode;
}

const EditorBlockWrapper: React.FC<Props> = ({
  block,
  index,
  total,
  isSelected,
  onSelect,
  onMoveUp,
  onMoveDown,
  onDuplicate,
  onDelete,
  onToggleVisible,
  children,
}) => {
  const isVisible = block.settings?.visible !== false;

  return (
    <div
      className={`relative group cursor-pointer transition-all ${
        !isVisible ? 'opacity-40' : ''
      } ${
        isSelected
          ? 'ring-2 ring-primary rounded-xl'
          : 'hover:ring-1 hover:ring-primary/50 hover:rounded-xl'
      }`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Block type label */}
      <div
        className={`absolute -top-3 left-2 z-30 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
          isSelected
            ? 'bg-primary text-background-dark'
            : 'bg-stone-800 text-stone-400 opacity-0 group-hover:opacity-100'
        } transition-opacity`}
      >
        {BLOCK_LABELS[block.type] || block.type}
      </div>

      {/* Toolbar - visible when selected */}
      {isSelected && (
        <BlockToolbar
          onMoveUp={onMoveUp}
          onMoveDown={onMoveDown}
          onDuplicate={onDuplicate}
          onDelete={onDelete}
          onToggleVisible={onToggleVisible}
          isVisible={isVisible}
          isFirst={index === 0}
          isLast={index === total - 1}
        />
      )}

      {/* Block content */}
      <div className="pointer-events-none">{children}</div>
    </div>
  );
};

export default EditorBlockWrapper;
