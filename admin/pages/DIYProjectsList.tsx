import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import adminApi from '../../services/admin-api';
import { DIYProject } from '../../types';
import ContentTable from '../components/ContentTable';
import ConfirmDialog from '../components/ConfirmDialog';

const DIYProjectsList: React.FC = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<DIYProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<DIYProject | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await adminApi.getAllDIYProjects();
      setProjects(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load DIY projects');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      setDeleting(true);
      await adminApi.deleteDIYProject(deleteTarget.id);
      setProjects((prev) =>
        prev.filter((p) => p.id !== deleteTarget.id)
      );
      setDeleteTarget(null);
    } catch (err: any) {
      setError(err.message || 'Failed to delete DIY project');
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

  const diyCategoryColor = (category: string): string => {
    switch (category) {
      case 'wood-enclosures':
        return 'bg-amber-600/10 text-amber-500';
      case 'pvc-builds':
        return 'bg-sky-500/10 text-sky-400';
      case 'backgrounds':
        return 'bg-emerald-500/10 text-emerald-400';
      case 'electronics':
        return 'bg-violet-500/10 text-violet-400';
      default:
        return 'bg-stone-500/10 text-stone-400';
    }
  };

  const columns = [
    {
      key: 'image' as const,
      header: 'Image',
      render: (item: DIYProject) => (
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
      render: (item: DIYProject) => (
        <span className="font-medium text-white">{item.title}</span>
      ),
    },
    {
      key: 'category' as const,
      header: 'Category',
      render: (item: DIYProject) => (
        <span className="text-sm text-stone-400">{item.category}</span>
      ),
    },
    {
      key: 'diyCategory' as const,
      header: 'DIY Category',
      render: (item: DIYProject) => (
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${diyCategoryColor(item.diyCategory)}`}
        >
          {item.diyCategory}
        </span>
      ),
    },
    {
      key: 'difficulty' as const,
      header: 'Difficulty',
      render: (item: DIYProject) => (
        <span
          className={`inline-block rounded-full px-2.5 py-1 text-xs font-medium ${difficultyColor(item.difficulty)}`}
        >
          {item.difficulty}
        </span>
      ),
    },
    {
      key: 'cost' as const,
      header: 'Cost',
      render: (item: DIYProject) => (
        <span className="text-sm text-stone-400">{item.cost}</span>
      ),
    },
    {
      key: 'time' as const,
      header: 'Time',
      render: (item: DIYProject) => (
        <span className="text-sm text-stone-400">{item.time}</span>
      ),
    },
    {
      key: 'actions' as const,
      header: 'Actions',
      render: (item: DIYProject) => (
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/admin/diy-projects/${item.id}/edit`)}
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
          title="DIY Projects"
          createPath="/admin/diy-projects/new"
          columns={columns}
          data={projects}
          loading={loading}
          error={error}
          onEdit={(item) => navigate(`/admin/diy-projects/${item.id}/edit`)}
          onDelete={(item) => setDeleteTarget(item)}
        />

        <ConfirmDialog
          open={!!deleteTarget}
          title="Delete DIY Project"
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

export default DIYProjectsList;
