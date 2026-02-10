import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import adminApi, { DashboardStats } from '../../services/admin-api';
import { Difficulty, AnimalCategory, DIYCategory } from '../../types';

const AdminDashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const data = await adminApi.getDashboardStats();
        setStats(data);
      } catch (err: any) {
        setError(err.message || 'Failed to load dashboard stats');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#112112] p-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8">
            <div className="h-8 w-48 animate-pulse rounded-lg bg-[#1C241D]" />
            <div className="mt-2 h-4 w-72 animate-pulse rounded-lg bg-[#1C241D]" />
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-32 animate-pulse rounded-xl border border-stone-800 bg-[#1C241D]"
              />
            ))}
          </div>
          <div className="mt-8 h-48 animate-pulse rounded-xl border border-stone-800 bg-[#1C241D]" />
          <div className="mt-8 h-64 animate-pulse rounded-xl border border-stone-800 bg-[#1C241D]" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#112112] p-8">
        <div className="mx-auto max-w-7xl">
          <div className="rounded-xl border border-red-800 bg-red-900/20 p-6 text-red-400">
            <span className="material-symbols-outlined mr-2 align-middle">error</span>
            {error}
          </div>
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const statCards = [
    {
      label: 'Species Guides',
      count: stats.speciesCount,
      icon: 'pets',
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10',
    },
    {
      label: 'Care Guides',
      count: stats.careGuidesCount,
      icon: 'menu_book',
      color: 'text-blue-400',
      bgColor: 'bg-blue-400/10',
    },
    {
      label: 'DIY Projects',
      count: stats.diyProjectsCount,
      icon: 'construction',
      color: 'text-amber-400',
      bgColor: 'bg-amber-400/10',
    },
  ];

  const difficultyValues = Object.values(Difficulty);
  const animalCategoryValues = Object.values(AnimalCategory);
  const diyCategoryValues = Object.values(DIYCategory);

  const totalContent =
    stats.speciesCount + stats.careGuidesCount + stats.diyProjectsCount;

  return (
    <div className="min-h-screen bg-[#112112] p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Dashboard</h1>
          <p className="mt-1 text-stone-400">
            Overview of your Reptile Blog content
          </p>
        </div>

        {/* Stat Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {statCards.map((card) => (
            <div
              key={card.label}
              className="rounded-xl border border-stone-800 bg-[#1C241D] p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-stone-400">
                    {card.label}
                  </p>
                  <p className="mt-2 text-4xl font-bold text-white">
                    {card.count}
                  </p>
                </div>
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${card.bgColor}`}
                >
                  <span
                    className={`material-symbols-outlined text-2xl ${card.color}`}
                  >
                    {card.icon}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mt-8 rounded-xl border border-stone-800 bg-[#1C241D] p-6">
          <h2 className="mb-4 text-lg font-bold text-white">Quick Actions</h2>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/admin/species/new"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-[#112112] hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">add</span>
              New Species
            </Link>
            <Link
              to="/admin/care-guides/new"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-[#112112] hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">add</span>
              New Care Guide
            </Link>
            <Link
              to="/admin/diy-projects/new"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-[#112112] hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined text-xl">add</span>
              New DIY Project
            </Link>
          </div>
        </div>

        {/* Content Breakdown */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* By Difficulty */}
          <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
            <h2 className="mb-4 text-lg font-bold text-white">
              Content by Difficulty
            </h2>
            <div className="space-y-4">
              {difficultyValues.map((difficulty) => {
                const difficultyCount = stats.byDifficulty?.[difficulty] ?? 0;
                const percentage =
                  totalContent > 0
                    ? Math.round((difficultyCount / totalContent) * 100)
                    : 0;
                const colorMap: Record<string, string> = {
                  [Difficulty.BEGINNER]: 'bg-emerald-500',
                  [Difficulty.INTERMEDIATE]: 'bg-amber-500',
                  [Difficulty.EXPERT]: 'bg-red-500',
                };
                return (
                  <div key={difficulty}>
                    <div className="mb-1 flex items-center justify-between">
                      <span className="text-sm text-stone-300">
                        {difficulty}
                      </span>
                      <span className="text-sm font-medium text-stone-400">
                        {difficultyCount}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-stone-800">
                      <div
                        className={`h-full rounded-full ${colorMap[difficulty] || 'bg-primary'} transition-all`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* By Category */}
          <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
            <h2 className="mb-4 text-lg font-bold text-white">
              Content by Category
            </h2>
            <div className="space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-500">
                Animal Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {animalCategoryValues.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400"
                  >
                    {cat}
                  </span>
                ))}
              </div>
              <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-stone-500">
                DIY Categories
              </h3>
              <div className="flex flex-wrap gap-2">
                {diyCategoryValues.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-400"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Category Counts */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
            <h2 className="mb-4 text-lg font-bold text-white">Care Guide Categories</h2>
            <div className="space-y-3">
              {Object.entries(stats.byCareCategory || {}).map(([cat, count]) => (
                <div key={cat} className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400 capitalize">{cat}</span>
                  <span className="text-sm font-medium text-stone-400">{count}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
            <h2 className="mb-4 text-lg font-bold text-white">DIY Categories</h2>
            <div className="space-y-3">
              {Object.entries(stats.byDIYCategory || {}).map(([cat, count]) => (
                <div key={cat} className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-400">{cat}</span>
                  <span className="text-sm font-medium text-stone-400">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
