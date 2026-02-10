import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import adminApi from '../../services/admin-api';
import { CareGuideArticle } from '../../types';
import ContentTable from '../components/ContentTable';
import ConfirmDialog from '../components/ConfirmDialog';

const CareGuidesList: React.FC = () => {
  const navigate = useNavigate();
  const [careGuides, setCareGuides] = useState<CareGuideArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CareGuideArticle | null>(
    null
  );
  const [deleting, setDeleting] = useState(false);

  const fetchCareGuides = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminApi.getAllCareGuides();
      setCareGuides(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load care guides');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCareGuides();
  }, [fetchCareGuides]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await adminApi.deleteCareGuide(deleteTarget.id);
      setCareGuides((prev) =>
        prev.filter((g) => g.id !== deleteTarget.id)
      );
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err.message || 'Failed to delete care guide');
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

  const categoryColor = (category: string): string => {
    switch (category) {
      case 'lizards':
        return 'bg-green-500/10 text-green-400';
      case 'snakes':
        return 'bg-purple-500/10 text-purple-400';
      case 'amphibians':
        return 'bg-blue-500/10 text-blue-400';
      case 'invertebrates':
        return 'bg-orange-500/10 text-orange-400';
      default:
        return 'bg-stone-500/10 text-stone-400';
    }
  };

  const columns = [
    {
      key: 'image' as const,
      header: 'Image',
      render: (item: CareGuideArticle) => (
        <img
          src={item.image}
          alt={item.title}
          className="h-10 w-10 rounded-lg object-cover"
        />
      ),
    },
    {
      key: 'title' as const,
      header: 'Title',
      render: (item: CareGuideArticle) => (
        <span className="font-medium text-white">{item.title}</span>
      ),
    },
    {
      key: 'category' as const,
      header: 'Category',
      render: (item: CareGuideArticle) => (
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium capitalize ${categoryColor(item.category)}`}
        >
          {item.category}
        </span>
      ),
    },
    {
      key: 'difficulty' as const,
      header: 'Difficulty',
      render: (item: CareGuideArticle) => (
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${difficultyColor(item.difficulty)}`}
        >
          {item.difficulty}
        </span>
      ),
    },
    {
      key: 'author' as const,
      header: 'Author',
      render: (item: CareGuideArticle) => (
        <span className="text-sm text-stone-400">{item.author}</span>
      ),
    },
    {
      key: 'date' as const,
      header: 'Date',
      render: (item: CareGuideArticle) => (
        <span className="text-sm text-stone-400">{item.date}</span>
      ),
    },
    {
      key: 'actions' as const,
      header: 'Actions',
      render: (item: CareGuideArticle) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/admin/care-guides/${item.id}/edit`)}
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
          title="Care Guides"
          createPath="/admin/care-guides/new"
          columns={columns}
          data={careGuides}
          loading={loading}
          error={error}
          onEdit={(item) => navigate(`/admin/care-guides/${item.id}/edit`)}
          onDelete={(item) => setDeleteTarget(item)}
        />

        <ConfirmDialog
          open={!!deleteTarget}
          title="Delete Care Guide"
          message={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
          confirmLabel={deleting ? 'Deleting...' : 'Delete'}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
          destructive
        />
      </div>
    </div>
  );
};

export default CareGuidesList;
