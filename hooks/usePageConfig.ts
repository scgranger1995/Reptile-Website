import { useState, useEffect } from 'react';
import type { PageConfig } from '../types-page-editor';

export function usePageConfig(pageId: string): {
  config: PageConfig | null;
  loading: boolean;
  error: string | null;
} {
  const [config, setConfig] = useState<PageConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/public/pages/${pageId}`)
      .then(async (res) => {
        if (!res.ok) {
          // Page not published yet - fallback to original content
          setConfig(null);
          return;
        }
        const data = await res.json();
        setConfig(data);
      })
      .catch(() => {
        // Network error - fallback to original content
        setConfig(null);
      })
      .finally(() => setLoading(false));
  }, [pageId]);

  return { config, loading, error };
}
