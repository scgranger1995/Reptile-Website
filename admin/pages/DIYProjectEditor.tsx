import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import adminApi from '../../services/admin-api';
import {
  DIYProject,
  ArticleSection,
  Difficulty,
  DIYCategory,
} from '../../types';
import SectionEditor from '../components/SectionEditor';
import TagListEditor from '../components/TagListEditor';
import ImageUrlField from '../components/ImageUrlField';
import EnumDropdown, {
  DIFFICULTY_OPTIONS,
  DIY_CATEGORY_OPTIONS,
} from '../components/EnumDropdown';
import SlugField from '../components/SlugField';
import LivePreview from '../components/LivePreview';
import { slugify } from '../utils/slugify';

interface DIYProjectFormData {
  title: string;
  slug: string;
  category: string;
  diyCategory: DIYCategory;
  time: string;
  cost: string;
  difficulty: Difficulty;
  description: string;
  image: string;
  builds: number;
  materials: string[];
  tools: string[];
  steps: ArticleSection[];
  suitableSpecies: string[];
}

const emptyForm: DIYProjectFormData = {
  title: '',
  slug: '',
  category: '',
  diyCategory: DIYCategory.WOOD,
  time: '',
  cost: '',
  difficulty: Difficulty.BEGINNER,
  description: '',
  image: '',
  builds: 0,
  materials: [],
  tools: [],
  steps: [],
  suitableSpecies: [],
};

const DIYProjectEditor: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [form, setForm] = useState<DIYProjectFormData>(emptyForm);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  useEffect(() => {
    if (isEditMode && id) {
      const fetchProject = async () => {
        try {
          setLoading(true);
          setError(null);
          const data = await adminApi.getDIYProjectById(id);
          setForm({
            title: data.title,
            slug: data.slug,
            category: data.category,
            diyCategory: data.diyCategory,
            time: data.time,
            cost: data.cost,
            difficulty: data.difficulty,
            description: data.description,
            image: data.image,
            builds: data.builds,
            materials: data.materials,
            tools: data.tools,
            steps: data.steps,
            suitableSpecies: data.suitableSpecies,
          });
        } catch (err: any) {
          setError(err.message || 'Failed to load DIY project data');
        } finally {
          setLoading(false);
        }
      };
      fetchProject();
    }
  }, [id, isEditMode]);

  const updateField = <K extends keyof DIYProjectFormData>(
    field: K,
    value: DIYProjectFormData[K]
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
    if (!form.description.trim()) errors.push('Description is required');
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
        await adminApi.updateDIYProject(id, form);
        setSuccessMessage('DIY project updated successfully');
      } else {
        await adminApi.createDIYProject(form);
        setSuccessMessage('DIY project created successfully');
      }
      setTimeout(() => navigate('/admin/diy-projects'), 1200);
    } catch (err: any) {
      setError(err.message || 'Failed to save DIY project');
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
            Loading DIY project data...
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
              {isEditMode ? 'Edit DIY Project' : 'New DIY Project'}
            </h1>
            <p className="mt-1 text-stone-400">
              {isEditMode
                ? 'Update the DIY project details'
                : 'Create a new DIY build project'}
            </p>
          </div>
          <button
            onClick={() => navigate('/admin/diy-projects')}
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
                placeholder="e.g. 4x2x2 Wooden Enclosure"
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

            {/* Description */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Description <span className="text-red-400">*</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) =>
                  updateField('description', e.target.value)
                }
                rows={5}
                placeholder="Describe this DIY project..."
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Build Steps */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <SectionEditor
                label="Build Steps"
                sections={form.steps}
                onChange={(steps) => updateField('steps', steps)}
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

            {/* Category (free text) */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Category
              </label>
              <input
                type="text"
                value={form.category}
                onChange={(e) => updateField('category', e.target.value)}
                placeholder="e.g. Woodworking"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* DIY Category */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <EnumDropdown
                label="DIY Category"
                options={DIY_CATEGORY_OPTIONS}
                value={form.diyCategory}
                onChange={(val) =>
                  updateField('diyCategory', val as DIYCategory)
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

            {/* Time */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Time
              </label>
              <input
                type="text"
                value={form.time}
                onChange={(e) => updateField('time', e.target.value)}
                placeholder="e.g. 6-8 hours"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Cost */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Cost
              </label>
              <input
                type="text"
                value={form.cost}
                onChange={(e) => updateField('cost', e.target.value)}
                placeholder="e.g. $150-200"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            {/* Builds */}
            <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
              <label className="mb-2 block text-sm font-medium text-stone-300">
                Builds
              </label>
              <input
                type="number"
                value={form.builds}
                onChange={(e) =>
                  updateField('builds', parseInt(e.target.value, 10) || 0)
                }
                min={0}
                placeholder="0"
                className="w-full rounded-lg border border-stone-700 bg-[#1C241D] px-4 py-3 text-white placeholder-stone-500 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>
        </div>

        {/* Full Width - Tag Editors */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Materials */}
          <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
            <TagListEditor
              label="Materials"
              tags={form.materials}
              onChange={(materials) => updateField('materials', materials)}
            />
          </div>

          {/* Tools */}
          <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
            <TagListEditor
              label="Tools"
              tags={form.tools}
              onChange={(tools) => updateField('tools', tools)}
            />
          </div>

          {/* Suitable Species */}
          <div className="rounded-xl border border-stone-800 bg-[#1C241D] p-6">
            <TagListEditor
              label="Suitable Species Slugs"
              tags={form.suitableSpecies}
              onChange={(species) =>
                updateField('suitableSpecies', species)
              }
            />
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
                ? 'Update DIY Project'
                : 'Create DIY Project'}
          </button>
          <button
            onClick={() => navigate('/admin/diy-projects')}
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
            type="diy-project"
            onClose={() => setShowPreview(false)}
          />
        )}
      </div>
    </div>
  );
};

export default DIYProjectEditor;
