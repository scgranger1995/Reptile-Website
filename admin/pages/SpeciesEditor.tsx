import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import adminApi from '../../services/admin-api';
import {
  SpeciesGuide,
  ArticleSection,
  Difficulty,
} from '../../types';
import SectionEditor from '../components/SectionEditor';
import TagListEditor from '../components/TagListEditor';
import ImageUrlField from '../components/ImageUrlField';
import EnumDropdown, { DIFFICULTY_OPTIONS } from '../components/EnumDropdown';
import SlugField from '../components/SlugField';
import LivePreview from '../components/LivePreview';
import { slugify } from '../utils/slugify';

interface SpeciesFormData {
  name: string;
  scientificName: string;
  slug: string;
  summary: string;
  image: string;
  difficulty: Difficulty;
  lifespan: string;
  adultSize: string;
  nativeRange: string;
  diet: string;
  tags: string[];
  sections: ArticleSection[];
}

const emptyForm: SpeciesFormData = {
  name: '',
  scientificName: '',
  slug: '',
  summary: '',
  image: '',
  difficulty: Difficulty.BEGINNER,
  lifespan: '',
  adultSize: '',
  nativeRange: '',
  diet: '',
  tags: [],
  sections: [],
};

const SpeciesEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState<SpeciesFormData>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  useEffect(() => {
    if (isEditMode && id) {
      const fetchSpecies = async () => {
        try {
          setLoading(true);
          setError(null);
          const data = await adminApi.getSpeciesById(id);
          setForm({
            name: data.name,
            scientificName: data.scientificName,
            slug: data.slug,
            summary: data.summary,
            image: data.image,
            difficulty: data.difficulty,
            lifespan: data.lifespan,
            adultSize: data.adultSize,
            nativeRange: data.nativeRange,
            diet: data.diet,
            tags: data.tags,
            sections: data.sections,
          });
        } catch (err: any) {
          setError(err.message || 'Failed to load species data');
        } finally {
          setLoading(false);
        }
      };
      fetchSpecies();
    }
  }, [id, isEditMode]);

  const updateField = <K extends keyof SpeciesFormData>(
    field: K,
    value: SpeciesFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'name' && !isEditMode) {
      setForm((prev) => ({ ...prev, slug: slugify(value as string) }));
    }
  };

  const validate = (): string[] => {
    const errors: string[] = [];
    if (!form.name.trim()) errors.push('Name is required');
    if (!form.slug.trim()) errors.push('Slug is required');
    if (!form.scientificName.trim())
      errors.push('Scientific name is required');
    if (!form.summary.trim()) errors.push('Summary is required');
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
        await adminApi.updateSpecies(id, form);
        setSuccessMessage('Species updated successfully');
      } else {
        await adminApi.createSpecies(form);
        setSuccessMessage('Species created successfully');
      }
      setTimeout(() => navigate('/admin/species'), 1200);
    } catch (err: any) {
      setError(err.message || 'Failed to save species');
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
            Loading species data...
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
              {isEditMode ? 'Edit Species' : 'New Species'}
            </h1>
            <p className="mt-1 text-stone-400">
              {isEditMode
                ? 'Update the species guide details'
                : 'Create a new species guide'}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/species')}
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
            {/* Name */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="e.g. Leopard Gecko"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Scientific Name */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Scientific Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={form.scientificName}
                onChange={(e) =>
                  updateField('scientificName', e.target.value)
                }
                placeholder="e.g. Eublepharis macularius"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Slug */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <SlugField
                value={form.slug}
                onChange={(val) => updateField('slug', val)}
                sourceValue={form.name}
              />
            </div>

            {/* Summary */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Summary <span className="text-red-400">*</span>
              </label>
              <textarea
                value={form.summary}
                onChange={(e) => updateField('summary', e.target.value)}
                rows={6}
                placeholder="Write a brief summary of this species..."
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

            {/* Lifespan */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Lifespan
              </label>
              <input
                type="text"
                value={form.lifespan}
                onChange={(e) => updateField('lifespan', e.target.value)}
                placeholder="e.g. 15-20 years"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Adult Size */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Adult Size
              </label>
              <input
                type="text"
                value={form.adultSize}
                onChange={(e) => updateField('adultSize', e.target.value)}
                placeholder="e.g. 8-11 inches"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Native Range */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Native Range
              </label>
              <input
                type="text"
                value={form.nativeRange}
                onChange={(e) =>
                  updateField('nativeRange', e.target.value)
                }
                placeholder="e.g. Afghanistan, Pakistan, India"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Diet */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Diet
              </label>
              <input
                type="text"
                value={form.diet}
                onChange={(e) => updateField('diet', e.target.value)}
                placeholder="e.g. Insectivore"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Tags */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <TagListEditor
                label="Tags"
                tags={form.tags}
                onChange={(tags) => updateField('tags', tags)}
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
                ? 'Update Species'
                : 'Create Species'}
          </button>
          <button
            onClick={() => navigate('/admin/species')}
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
            type="species"
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    </div>
  );
};

export default SpeciesEditor;
