import React, { useState } from 'react';
import adminApi from '../../services/admin-api';
import { useAdminAuth } from '../hooks/useAdminAuth';

interface AdminTopbarProps {
  onPublish?: () => void;
}

const AdminTopbar: React.FC<AdminTopbarProps> = ({ onPublish }) => {
  const { logout } = useAdminAuth();
  const [publishState, setPublishState] = useState<
    'idle' | 'loading' | 'success' | 'error'
  >('idle');
  const [publishMessage, setPublishMessage] = useState('');

  const handlePublish = async () => {
    setPublishState('loading');
    setPublishMessage('');
    try {
      const result = await adminApi.publish();
      setPublishState('success');
      setPublishMessage(result.message || 'Published successfully');
      onPublish?.();
      setTimeout(() => {
        setPublishState('idle');
        setPublishMessage('');
      }, 3000);
    } catch (err) {
      setPublishState('error');
      setPublishMessage(
        err instanceof Error ? err.message : 'Publish failed'
      );
      setTimeout(() => {
        setPublishState('idle');
        setPublishMessage('');
      }, 4000);
    }
  };

  return (
    <header className="h-16 bg-[#1C241D] border-b border-stone-800 flex items-center justify-between px-6">
      {/* Left: status message */}
      <div className="flex items-center gap-3">
        {publishMessage && (
          <span
            className={`text-sm ${
              publishState === 'success' ? 'text-primary' : 'text-red-400'
            }`}
          >
            {publishMessage}
          </span>
        )}
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-3">
        {/* View Public Site */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 border border-stone-700 text-stone-300 px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors text-sm"
        >
          <span className="material-symbols-outlined text-base">
            open_in_new
          </span>
          View Public Site
        </a>

        {/* Publish Changes */}
        <button
          onClick={handlePublish}
          disabled={publishState === 'loading'}
          className="flex items-center gap-1.5 bg-primary text-[#112112] font-bold px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {publishState === 'loading' ? (
            <>
              <span className="material-symbols-outlined text-base animate-spin">
                progress_activity
              </span>
              Publishing...
            </>
          ) : publishState === 'success' ? (
            <>
              <span className="material-symbols-outlined text-base">
                check_circle
              </span>
              Published
            </>
          ) : (
            <>
              <span className="material-symbols-outlined text-base">
                publish
              </span>
              Publish Changes
            </>
          )}
        </button>

        {/* Logout */}
        <button
          onClick={logout}
          className="flex items-center gap-1.5 border border-stone-700 text-stone-300 px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors text-sm"
        >
          <span className="material-symbols-outlined text-base">logout</span>
          Logout
        </button>
      </div>
    </header>
  );
};

export default AdminTopbar;
