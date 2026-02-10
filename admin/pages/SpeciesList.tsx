import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import adminApi from '../../services/admin-api';
import { SpeciesGuide } from '../../types';
import ContentTable from '../components/ContentTable';
import ConfirmDialog from '../components/ConfirmDialog';

const SpeciesList: React.FC = () => {
  const navigate = useNavigate();
  const [species, setSpecies] = useState<SpeciesGuide[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SpeciesGuide | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchSpecies = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminApi.getAllSpecies();
      setSpecies(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load species');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSpecies();
  }, [fetchSpecies]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await adminApi.deleteSpecies(deleteTarget.id);
      setSpecies((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err.message || 'Failed to delete species');
    } finally {
      setDeleting(false);
    }
  };

  const difficultyColor = (difficulty: string): string => {
    switch (difficulty) {
      case 'Beginner':
        return 'bg-emerald-500/10 text-emerald-400';
      case 'Intermediate':
        return 'bg-amber-500/10 text-amber-400';
      case 'Expert':
        return 'bg-red-500/10 text-red-400';
      default:
        return 'bg-stone-500/10 text-stone-400';
    }
  };

  const columns = [
    {
      key: 'image' as const,
      header: 'Image',
      render: (item: SpeciesGuide) => (
        <img
          src={item.image}
          alt={item.name}
          className="h-10 w-10 rounded-lg object-cover"
        />
      ),
    },
    {
      key: 'name' as const,
      header: 'Name',
      render: (item: SpeciesGuide) => (
        <span className="font-medium text-white">{item.name}</span>
      ),
    },
    {
      key: 'scientificName' as const,
      header: 'Scientific Name',
      render: (item: SpeciesGuide) => (
        <span className="italic text-stone-400">{item.scientificName}</span>
      ),
    },
    {
      key: 'difficulty' as const,
      header: 'Difficulty',
      render: (item: SpeciesGuide) => (
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${difficultyColor(item.difficulty)}`}
        >
          {item.difficulty}
        </span>
      ),
    },
    {
      key: 'tags' as const,
      header: 'Tags',
      render: (item: SpeciesGuide) => (
        <span className="text-sm text-stone-400">
          {item.tags.length} tag{item.tags.length !== 1 ? 's' : ''}
        </span>
      ),
    },
    {
      key: 'actions' as const,
      header: 'Actions',
      render: (item: SpeciesGuide) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/admin/species/${item.id}/edit`)}
            className="rounded-lg border border-stone-700 px-3 py-1.5 text-sm text-stone-300 hover:bg-stone-800 transition-colors"
          >
            <span className="material-symbols-outlined text-base align-middle">
              edit
            </span>
          </button>
          <button
            onClick={() => setDeleteTarget(item)}
            className="rounded-lg border border-red-800 px-3 py-1.5 text-sm text-red-400 hover:bg-red-900/30 transition-colors"
          >
            <span className="material-symbols-outlined text-base align-middle">
              delete
            </span>
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#112112] p-8">
      <div className="mx-auto max-w-7xl">
        <ContentTable
          title="Species Guides"
          createPath="/admin/species/new"
          columns={columns}
          data={species}
          loading={loading}
          error={error}
          onEdit={(item) => navigate(`/admin/species/${item.id}/edit`)}
          onDelete={(item) => setDeleteTarget(item)}
        />

        <ConfirmDialog
          open={!!deleteTarget}
          title="Delete Species"
          message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
          confirmLabel={deleting ? 'Deleting...' : 'Delete'}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          destructive
        />
      </div>
    </div>
  );
};

export default SpeciesList;
