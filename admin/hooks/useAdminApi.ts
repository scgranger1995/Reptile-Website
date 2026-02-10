import { useState, useCallback } from 'react';

const BASE_URL = '/api';

function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('admin_token');
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export interface UseAdminApiReturn<T> {
  items: T[];
  loading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  fetchById: (id: string) => Promise<T>;
  create: (data: Omit<T, 'id'>) => Promise<T>;
  update: (id: string, data: Partial<T>) => Promise<T>;
  remove: (id: string) => Promise<void>;
  setItems: (value: T[] | ((prev: T[]) => T[])) => void;
}

export function useAdminApi<T extends { id: string }>(
  endpoint: string
): UseAdminApiReturn<T> {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRequest = async <R,>(
    url: string,
    options?: RequestInit
  ): Promise<R> => {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getAuthHeaders(),
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const body = await response.json().catch(() => null);
      throw new Error(
        body?.message || body?.error || `Request failed (${response.status})`
      );
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return undefined as unknown as R;
    }

    return response.json();
  };

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await handleRequest<T[]>(
        `${BASE_URL}/${endpoint}`
      );
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch items');
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  const fetchById = useCallback(
    async (id: string): Promise<T> => {
      setLoading(true);
      setError(null);
      try {
        const data = await handleRequest<T>(
          `${BASE_URL}/admin/${endpoint}/${id}`
        );
        return data;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Failed to fetch item';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [endpoint]
  );

  const create = useCallback(
    async (data: Omit<T, 'id'>): Promise<T> => {
      setLoading(true);
      setError(null);
      try {
        const created = await handleRequest<T>(
          `${BASE_URL}/${endpoint}`,
          {
            method: 'POST',
            body: JSON.stringify(data),
          }
        );
        setItems((prev) => [...prev, created]);
        return created;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Failed to create item';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [endpoint]
  );

  const update = useCallback(
    async (id: string, data: Partial<T>): Promise<T> => {
      setLoading(true);
      setError(null);
      try {
        const updated = await handleRequest<T>(
          `${BASE_URL}/admin/${endpoint}/${id}`,
          {
            method: 'PUT',
            body: JSON.stringify(data),
          }
        );
        setItems((prev) =>
          prev.map((item) => (item.id === id ? updated : item))
        );
        return updated;
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Failed to update item';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [endpoint]
  );

  const remove = useCallback(
    async (id: string): Promise<void> => {
      setLoading(true);
      setError(null);
      try {
        await handleRequest<void>(
          `${BASE_URL}/admin/${endpoint}/${id}`,
          { method: 'DELETE' }
        );
        setItems((prev) => prev.filter((item) => item.id !== id));
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Failed to delete item';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [endpoint]
  );

  return {
    items,
    loading,
    error,
    fetchAll,
    fetchById,
    create,
    update,
    remove,
    setItems,
  };
}
