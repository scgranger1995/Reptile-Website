import React from 'react';
import type { Block } from '../types-page-editor';
import { BLOCK_REGISTRY } from './blocks';

interface Props {
  blocks: Block[];
}

const PADDING_MAP: Record<string, string> = {
  none: '',
  sm: 'pt-2 pb-2',
  md: 'pt-4 pb-4',
  lg: 'pt-8 pb-8',
  xl: 'pt-12 pb-12',
};

const BlockRenderer: React.FC<Props> = ({ blocks }) => {
  return (
    <>
      {blocks.map((block) => {
        if (block.settings?.visible === false) return null;

        const Component = BLOCK_REGISTRY[block.type];
        if (!Component) {
          console.warn(`Unknown block type: ${block.type}`);
          return null;
        }

        const padding = [
          block.settings?.paddingTop ? PADDING_MAP[block.settings.paddingTop] : '',
          block.settings?.paddingBottom ? PADDING_MAP[block.settings.paddingBottom] : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <div key={block.id} className={padding || undefined}>
            <Component data={block.data} />
          </div>
        );
      })}
    </>
  );
};

export default BlockRenderer;
