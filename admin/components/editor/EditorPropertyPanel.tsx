import React from 'react';
import type { Block } from '../../../types-page-editor';
import { BLOCK_LABELS } from '../../../components/blocks';
import { BLOCK_FIELD_CONFIGS } from './block-field-configs';
import TextField from './fields/TextField';
import TextAreaField from './fields/TextAreaField';
import SelectField from './fields/SelectField';
import ToggleField from './fields/ToggleField';
import ArrayField from './fields/ArrayField';
import LinkField from './fields/LinkField';

interface Props {
  block: Block | null;
  onUpdateData: (key: string, value: any) => void;
  onUpdateSettings: (key: string, value: any) => void;
}

const EditorPropertyPanel: React.FC<Props> = ({ block, onUpdateData, onUpdateSettings }) => {
  if (!block) {
    return (
      <div className="flex h-full items-center justify-center px-6 text-center">
        <div>
          <span className="material-symbols-outlined text-4xl text-stone-600 mb-3">touch_app</span>
          <p className="text-sm text-stone-500">Select a block to edit its properties</p>
        </div>
      </div>
    );
  }

  const fieldConfigs = BLOCK_FIELD_CONFIGS[block.type] || [];

  return (
    <div className="p-4 overflow-y-auto h-full">
      <div className="mb-4 pb-3 border-b border-stone-700">
        <h3 className="text-sm font-bold text-white">{BLOCK_LABELS[block.type] || block.type}</h3>
        <p className="text-[10px] text-stone-500 mt-0.5 font-mono">{block.id.slice(0, 8)}</p>
      </div>

      {/* Block-specific fields */}
      {fieldConfigs.map((field) => {
        const val = block.data[field.key];

        switch (field.type) {
          case 'text':
            return (
              <TextField
                key={field.key}
                label={field.label}
                value={val ?? ''}
                onChange={(v) => onUpdateData(field.key, v)}
                placeholder={field.placeholder}
              />
            );
          case 'textarea':
            return (
              <TextAreaField
                key={field.key}
                label={field.label}
                value={val ?? ''}
                onChange={(v) => onUpdateData(field.key, v)}
                placeholder={field.placeholder}
                rows={field.rows}
              />
            );
          case 'select':
            return (
              <SelectField
                key={field.key}
                label={field.label}
                value={String(val ?? '')}
                onChange={(v) => onUpdateData(field.key, v)}
                options={field.options || []}
              />
            );
          case 'toggle':
            return (
              <ToggleField
                key={field.key}
                label={field.label}
                value={Boolean(val)}
                onChange={(v) => onUpdateData(field.key, v)}
              />
            );
          case 'array':
            return (
              <ArrayField
                key={field.key}
                label={field.label}
                value={val || []}
                onChange={(v) => onUpdateData(field.key, v)}
                fields={field.arrayFields || []}
              />
            );
          case 'link':
            return (
              <LinkField
                key={field.key}
                label={field.label}
                value={val || null}
                onChange={(v) => onUpdateData(field.key, v)}
              />
            );
          default:
            return null;
        }
      })}

      {/* Settings section */}
      <div className="mt-6 pt-4 border-t border-stone-700">
        <h4 className="text-xs font-bold text-stone-400 uppercase tracking-wider mb-3">Settings</h4>
        <ToggleField
          label="Visible"
          value={block.settings?.visible !== false}
          onChange={(v) => onUpdateSettings('visible', v)}
        />
        <SelectField
          label="Padding Top"
          value={block.settings?.paddingTop || 'none'}
          onChange={(v) => onUpdateSettings('paddingTop', v)}
          options={[
            { value: 'none', label: 'None' },
            { value: 'sm', label: 'Small' },
            { value: 'md', label: 'Medium' },
            { value: 'lg', label: 'Large' },
            { value: 'xl', label: 'Extra Large' },
          ]}
        />
        <SelectField
          label="Padding Bottom"
          value={block.settings?.paddingBottom || 'none'}
          onChange={(v) => onUpdateSettings('paddingBottom', v)}
          options={[
            { value: 'none', label: 'None' },
            { value: 'sm', label: 'Small' },
            { value: 'md', label: 'Medium' },
            { value: 'lg', label: 'Large' },
            { value: 'xl', label: 'Extra Large' },
          ]}
        />
      </div>
    </div>
  );
};

export default EditorPropertyPanel;
