import React from 'react';
import { Link } from 'react-router-dom';

interface Props {
  pageTitle: string;
  isSaving: boolean;
  isPublishing: boolean;
  hasChanges: boolean;
  onSave: () => void;
  onPublish: () => void;
}

const EditorTopbar: React.FC<Props> = ({
  pageTitle,
  isSaving,
  isPublishing,
  hasChanges,
  onSave,
  onPublish,
}) => (
  <div className="flex items-center justify-between px-4 py-2.5 bg-[#1C241D] border-b border-stone-700">
    <div className="flex items-center gap-3">
      <Link
        to="/admin/pages"
        className="flex items-center gap-1 text-sm text-stone-400 hover:text-white transition-colors"
      >
        <span className="material-symbols-outlined text-lg">arrow_back</span>
        Pages
      </Link>
      <div className="w-px h-5 bg-stone-700" />
      <h1 className="text-sm font-bold text-white">{pageTitle}</h1>
      {hasChanges && (
        <span className="inline-flex h-2 w-2 rounded-full bg-amber-400" title="Unsaved changes" />
      )}
    </div>

    <div className="flex items-center gap-2">
      <button
        onClick={onSave}
        disabled={isSaving || !hasChanges}
        className="flex items-center gap-1.5 rounded-lg border border-stone-600 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
      >
        {isSaving ? (
          <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
        ) : (
          <span className="material-symbols-outlined text-base">save</span>
        )}
        Save
      </button>
      <button
        onClick={onPublish}
        disabled={isPublishing}
        className="flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-background-dark hover:bg-green-400 disabled:opacity-50 transition-colors"
      >
        {isPublishing ? (
          <span className="material-symbols-outlined text-base animate-spin">progress_activity</span>
        ) : (
          <span className="material-symbols-outlined text-base">publish</span>
        )}
        Publish
      </button>
    </div>
  </div>
);

export default EditorTopbar;
