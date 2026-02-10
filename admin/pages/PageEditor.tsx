import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import type { Block, BlockType, PageConfig } from '../../types-page-editor';
import { getPageById, updatePage, publishPage } from '../../services/admin-api';
import EditorTopbar from '../components/editor/EditorTopbar';
import EditorCanvas from '../components/editor/EditorCanvas';
import EditorPropertyPanel from '../components/editor/EditorPropertyPanel';
import BlockPicker from '../components/editor/BlockPicker';

function generateId(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

const PageEditor: React.FC = () => {
  const { pageId } = useParams<{ pageId: string }>();
  const [page, setPage] = useState<PageConfig | null>(null);
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [showBlockPicker, setShowBlockPicker] = useState(false);

  useEffect(() => {
    if (!pageId) return;
    getPageById(pageId)
      .then((p) => {
        setPage(p);
        setBlocks(p.blocks || []);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [pageId]);

  const selectedBlock = blocks.find((b) => b.id === selectedBlockId) || null;

  const updateBlocks = useCallback((newBlocks: Block[]) => {
    setBlocks(newBlocks);
    setHasChanges(true);
  }, []);

  const handleMoveBlock = useCallback(
    (index: number, direction: 'up' | 'down') => {
      const newBlocks = [...blocks];
      const target = direction === 'up' ? index - 1 : index + 1;
      [newBlocks[index], newBlocks[target]] = [newBlocks[target], newBlocks[index]];
      updateBlocks(newBlocks);
    },
    [blocks, updateBlocks]
  );

  const handleDuplicateBlock = useCallback(
    (index: number) => {
      const newBlocks = [...blocks];
      const dupe: Block = {
        ...JSON.parse(JSON.stringify(blocks[index])),
        id: generateId(),
      };
      newBlocks.splice(index + 1, 0, dupe);
      updateBlocks(newBlocks);
      setSelectedBlockId(dupe.id);
    },
    [blocks, updateBlocks]
  );

  const handleDeleteBlock = useCallback(
    (index: number) => {
      const blockId = blocks[index].id;
      const newBlocks = blocks.filter((_, i) => i !== index);
      updateBlocks(newBlocks);
      if (selectedBlockId === blockId) {
        setSelectedBlockId(null);
      }
    },
    [blocks, selectedBlockId, updateBlocks]
  );

  const handleToggleVisible = useCallback(
    (index: number) => {
      const newBlocks = [...blocks];
      newBlocks[index] = {
        ...newBlocks[index],
        settings: {
          ...newBlocks[index].settings,
          visible: newBlocks[index].settings?.visible === false ? true : false,
        },
      };
      updateBlocks(newBlocks);
    },
    [blocks, updateBlocks]
  );

  const handleAddBlock = useCallback(
    (type: BlockType) => {
      const newBlock: Block = {
        id: generateId(),
        type,
        data: {},
        settings: { visible: true, paddingTop: 'none', paddingBottom: 'none' },
      };
      updateBlocks([...blocks, newBlock]);
      setSelectedBlockId(newBlock.id);
    },
    [blocks, updateBlocks]
  );

  const handleUpdateBlockData = useCallback(
    (key: string, value: any) => {
      if (!selectedBlockId) return;
      setBlocks((prev) =>
        prev.map((b) =>
          b.id === selectedBlockId ? { ...b, data: { ...b.data, [key]: value } } : b
        )
      );
      setHasChanges(true);
    },
    [selectedBlockId]
  );

  const handleUpdateBlockSettings = useCallback(
    (key: string, value: any) => {
      if (!selectedBlockId) return;
      setBlocks((prev) =>
        prev.map((b) =>
          b.id === selectedBlockId
            ? { ...b, settings: { ...b.settings, [key]: value } }
            : b
        )
      );
      setHasChanges(true);
    },
    [selectedBlockId]
  );

  const handleSave = async () => {
    if (!pageId) return;
    setIsSaving(true);
    try {
      await updatePage(pageId, { blocks });
      setHasChanges(false);
    } catch (err: any) {
      alert('Save failed: ' + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = async () => {
    if (!pageId) return;
    setIsPublishing(true);
    try {
      // Save first, then publish
      await updatePage(pageId, { blocks });
      await publishPage(pageId);
      setHasChanges(false);
      setPage((p) => p ? { ...p, publishedAt: new Date().toISOString() } : p);
    } catch (err: any) {
      alert('Publish failed: ' + err.message);
    } finally {
      setIsPublishing(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background-dark">
        <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
      </div>
    );
  }

  if (error || !page) {
    return (
      <div className="flex items-center justify-center h-screen bg-background-dark">
        <div className="text-center">
          <span className="material-symbols-outlined text-4xl text-red-400 mb-3">error</span>
          <p className="text-red-400">{error || 'Page not found'}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[calc(100vh-0px)] -m-6">
      <EditorTopbar
        pageTitle={page.title}
        isSaving={isSaving}
        isPublishing={isPublishing}
        hasChanges={hasChanges}
        onSave={handleSave}
        onPublish={handlePublish}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Canvas */}
        <EditorCanvas
          blocks={blocks}
          selectedBlockId={selectedBlockId}
          onSelectBlock={setSelectedBlockId}
          onMoveBlock={handleMoveBlock}
          onDuplicateBlock={handleDuplicateBlock}
          onDeleteBlock={handleDeleteBlock}
          onToggleVisible={handleToggleVisible}
          onAddBlock={() => setShowBlockPicker(true)}
        />

        {/* Property Panel */}
        <div className="w-80 border-l border-stone-700 bg-[#151C16] overflow-hidden flex flex-col shrink-0">
          <EditorPropertyPanel
            block={selectedBlock}
            onUpdateData={handleUpdateBlockData}
            onUpdateSettings={handleUpdateBlockSettings}
          />
        </div>
      </div>

      {/* Block Picker Modal */}
      <BlockPicker
        isOpen={showBlockPicker}
        onClose={() => setShowBlockPicker(false)}
        onSelect={handleAddBlock}
      />
    </div>
  );
};

export default PageEditor;
