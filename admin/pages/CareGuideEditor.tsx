import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import adminApi from '../../services/admin-api';
import {
  CareGuideArticle,
  ArticleSection,
  Difficulty,
  AnimalCategory,
} from '../../types';
import SectionEditor from '../components/SectionEditor';
import TagListEditor from '../components/TagListEditor';
import ImageUrlField from '../components/ImageUrlField';
import EnumDropdown, {
  DIFFICULTY_OPTIONS,
  ANIMAL_CATEGORY_OPTIONS,
} from '../components/EnumDropdown';
import SlugField from '../components/SlugField';
import LivePreview from '../components/LivePreview';
import { slugify } from '../utils/slugify';

interface CareGuideFormData {
  title: string;
  slug: string;
  category: AnimalCategory;
  author: string;
  date: string;
  readTime: string;
  difficulty: Difficulty;
  image: string;
  excerpt: string;
  sections: ArticleSection[];
  relatedSpecies: string[];
}

const emptyForm: CareGuideFormData = {
  title: '',
  slug: '',
  category: AnimalCategory.LIZARDS,
  author: 'Tiny Tails and Scales Team',
  date: new Date().toISOString().split('T')[0],
  readTime: '',
  difficulty: Difficulty.BEGINNER,
  image: '',
  excerpt: '',
  sections: [],
  relatedSpecies: [],
};

const CareGuideEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState<CareGuideFormData>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  useEffect(() => {
    if (isEditMode && id) {
      const fetchCareGuide = async () => {
        try {
          setLoading(true);
          setError(null);
          const data = await adminApi.getCareGuideById(id);
          setForm({
            title: data.title,
            slug: data.slug,
            category: data.category,
            author: data.author,
            date: data.date,
            readTime: data.readTime,
            difficulty: data.difficulty,
            image: data.image,
            excerpt: data.excerpt,
            sections: data.sections,
            relatedSpecies: data.relatedSpecies || [],
          });
        } catch (err: any) {
          setError(err.message || 'Failed to load care guide data');
        } finally {
          setLoading(false);
        }
      };
      fetchCareGuide();
    }
  }, [id, isEditMode]);

  const updateField = <K extends keyof CareGuideFormData>(
    field: K,
    value: CareGuideFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'title' && !isEditMode) {
      setForm((prev) => ({ ...prev, slug: slugify(value as string) }));
    }
  };

  const validate = (): string[] => {
    const errors: string[] = [];
    if (!form.title.trim()) errors.push('Title is required');
    if (!form.slug.trim()) errors.push('Slug is required');
    if (!form.excerpt.trim()) errors.push('Excerpt is required');
    if (!form.author.trim()) errors.push('Author is required');
    return errors;
  };

  const handleSave = async () => {
    setSuccessMessage(null);
    setError(null);
    const errors = validate();
    if (errors.length > 0) {
      setValidationErrors(errors);
      return;
    }
    setValidationErrors([]);

    try {
      setSaving(true);
      if (isEditMode && id) {
        await adminApi.updateCareGuide(id, form);
        setSuccessMessage('Care guide updated successfully');
      } else {
        await adminApi.createCareGuide(form);
        setSuccessMessage('Care guide created successfully');
      }
      setTimeout(() => navigate('/admin/care-guides'), 1200);
    } catch (err: any) {
      setError(err.message || 'Failed to save care guide');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#112112] p-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-3 text-stone-400">
            <span className="material-symbols-outlined animate-spin">
              progress_activity
            </span>
            Loading care guide data...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#112112] p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">
              {isEditMode ? 'Edit Care Guide' : 'New Care Guide'}
            </h1>
            <p className="mt-1 text-stone-400">
              {isEditMode
                ? 'Update the care guide details'
                : 'Create a new care guide article'}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/care-guides')}
            className="rounded-lg border border-stone-700 px-4 py-2 text-stone-300 hover:bg-stone-800 transition-colors"
          >
            <span className="material-symbols-outlined mr-1 align-middle text-base">
              arrow_back
            </span>
            Back to List
          </button>
        </div>

        {/* Alerts */}
        {error && (
          <div className="mb-6 rounded-xl border border-red-800 bg-red-900/20 p-4 text-red-400">
            <span className="material-symbols-outlined mr-2 align-middle">
              error
            </span>
            {error}
          </div>
        )}
        {successMessage && (
          <div className="mb-6 rounded-xl border border-emerald-800 bg-emerald-900/20 p-4 text-emerald-400">
            <span className="material-symbols-outlined mr-2 align-middle">
              check_circle
            </span>
            {successMessage}
          </div>
        )}
        {validationErrors.length > 0 && (
          <div className="mb-6 rounded-xl border border-amber-800 bg-amber-900/20 p-4 text-amber-400">
            <span className="material-symbols-outlined mr-2 align-middle">
              warning
            </span>
            <span className="font-medium">Please fix the following:</span>
            <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
              {validationErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* LEFT - Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Title */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Title <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => updateField('title', e.target.value)}
                placeholder="e.g. Complete Leopard Gecko Care Guide"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Slug */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <SlugField
                value={form.slug}
                onChange={(val) => updateField('slug', val)}
                sourceValue={form.title}
              />
            </div>

            {/* Excerpt */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Excerpt <span className="text-red-400">*</span>
              </label>
              <textarea
                value={form.excerpt}
                onChange={(e) => updateField('excerpt', e.target.value)}
                rows={4}
                placeholder="Brief description of this care guide..."
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Sections */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <SectionEditor
                sections={form.sections}
                onChange={(sections) => updateField('sections', sections)}
              />
            </div>
          </div>

          {/* RIGHT - Sidebar */}
          <div className="space-y-6 lg:col-span-1">
            {/* Image */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <ImageUrlField
                value={form.image}
                onChange={(val) => updateField('image', val)}
              />
            </div>

            {/* Category */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <EnumDropdown
                label="Category"
                options={ANIMAL_CATEGORY_OPTIONS}
                value={form.category}
                onChange={(val) =>
                  updateField('category', val as AnimalCategory)
                }
              />
            </div>

            {/* Difficulty */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <EnumDropdown
                label="Difficulty"
                options={DIFFICULTY_OPTIONS}
                value={form.difficulty}
                onChange={(val) =>
                  updateField('difficulty', val as Difficulty)
                }
              />
            </div>

            {/* Author */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Author <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={form.author}
                onChange={(e) => updateField('author', e.target.value)}
                placeholder="Author name"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Date */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Date
              </label>
              <input
                type="date"
                value={form.date}
                onChange={(e) => updateField('date', e.target.value)}
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Read Time */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Read Time
              </label>
              <input
                type="text"
                value={form.readTime}
                onChange={(e) => updateField('readTime', e.target.value)}
                placeholder="e.g. 8 min read"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Related Species */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <TagListEditor
                label="Related Species Slugs"
                tags={form.relatedSpecies}
                onChange={(tags) => updateField('relatedSpecies', tags)}
              />
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-8 flex items-center gap-4 rounded-xl border border-stone-800 bg-[#1C241D] p-6">
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-bold text-[#112112] hover:bg-primary/90 transition-colors disabled:opacity-50"
          >
            <span className="material-symbols-outlined text-xl">
              {saving ? 'progress_activity' : 'save'}
            </span>
            {saving
              ? 'Saving...'
              : isEditMode
                ? 'Update Care Guide'
                : 'Create Care Guide'}
          </button>
          <button
            onClick={() => navigate('/admin/care-guides')}
            className="rounded-lg border border-stone-700 px-4 py-2 text-stone-300 hover:bg-stone-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => setShowPreview(true)}
            className="rounded-lg border border-stone-700 px-4 py-2 text-stone-300 hover:bg-stone-800 transition-colors"
          >
            <span className="material-symbols-outlined mr-1 align-middle text-base">
              visibility
            </span>
            Preview
          </button>
        </div>

        {/* Live Preview */}
        {showPreview && (
          <LivePreview
            data={form}
            type="care-guide"
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    </div>
  );
};

export default CareGuideEditor;
