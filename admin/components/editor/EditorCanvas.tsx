import React from 'react';
import type { Block } from '../../../types-page-editor';
import { BLOCK_REGISTRY } from '../../../components/blocks';
import EditorBlockWrapper from './EditorBlockWrapper';

interface Props {
  blocks: Block[];
  selectedBlockId: string | null;
  onSelectBlock: (id: string | null) => void;
  onMoveBlock: (index: number, direction: 'up' | 'down') => void;
  onDuplicateBlock: (index: number) => void;
  onDeleteBlock: (index: number) => void;
  onToggleVisible: (index: number) => void;
  onAddBlock: () => void;
}

const EditorCanvas: React.FC<Props> = ({
  blocks,
  selectedBlockId,
  onSelectBlock,
  onMoveBlock,
  onDuplicateBlock,
  onDeleteBlock,
  onToggleVisible,
  onAddBlock,
}) => {
  return (
    <div
      className="flex-1 overflow-y-auto bg-background-dark"
      onClick={() => onSelectBlock(null)}
    >
      <div className="min-h-full pb-24">
        {blocks.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-96 text-center">
            <span className="material-symbols-outlined text-5xl text-stone-600 mb-4">web</span>
            <p className="text-stone-500 mb-4">This page has no blocks yet</p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddBlock();
              }}
              className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-background-dark hover:bg-green-400 transition-colors"
            >
              <span className="material-symbols-outlined text-lg">add</span>
              Add First Block
            </button>
          </div>
        ) : (
          <>
            {blocks.map((block, index) => {
              const Component = BLOCK_REGISTRY[block.type];
              if (!Component) return null;

              return (
                <EditorBlockWrapper
                  key={block.id}
                  block={block}
                  index={index}
                  total={blocks.length}
                  isSelected={selectedBlockId === block.id}
                  onSelect={() => onSelectBlock(block.id)}
                  onMoveUp={() => onMoveBlock(index, 'up')}
                  onMoveDown={() => onMoveBlock(index, 'down')}
                  onDuplicate={() => onDuplicateBlock(index)}
                  onDelete={() => onDeleteBlock(index)}
                  onToggleVisible={() => onToggleVisible(index)}
                >
                  <Component data={block.data} />
                </EditorBlockWrapper>
              );
            })}

            {/* Add block button */}
            <div className="flex justify-center py-8">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAddBlock();
                }}
                className="flex items-center gap-2 rounded-lg border-2 border-dashed border-stone-700 px-6 py-3 text-sm text-stone-500 hover:border-primary hover:text-primary transition-colors"
              >
                <span className="material-symbols-outlined">add</span>
                Add Block
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EditorCanvas;
