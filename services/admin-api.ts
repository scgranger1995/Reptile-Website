import type {
  SpeciesGuide,
  CareGuideArticle,
  DIYProject,
} from '../types';
import type { PageConfig } from '../types-page-editor';

const BASE_URL = '/api';

interface LoginResponse {
  token: string;
}

interface PublishResponse {
  success: boolean;
  message: string;
}

export interface DashboardStats {
  speciesCount: number;
  careGuidesCount: number;
  diyProjectsCount: number;
  byDifficulty: Record<string, number>;
  byCareCategory: Record<string, number>;
  byDIYCategory: Record<string, number>;
}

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

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => null);
    const message =
      errorBody?.message || errorBody?.error || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return response.json();
}

// Auth
export async function login(
  username: string,
  password: string
): Promise<LoginResponse> {
  return request<LoginResponse>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  });
}

// Species
export async function getAllSpecies(): Promise<SpeciesGuide[]> {
  return request<SpeciesGuide[]>('/species');
}

export async function getSpeciesById(id: string): Promise<SpeciesGuide> {
  return request<SpeciesGuide>(`/species/${id}`);
}

export async function createSpecies(
  data: Omit<SpeciesGuide, 'id'>
): Promise<SpeciesGuide> {
  return request<SpeciesGuide>('/species', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateSpecies(
  id: string,
  data: Partial<SpeciesGuide>
): Promise<SpeciesGuide> {
  return request<SpeciesGuide>(`/species/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteSpecies(id: string): Promise<void> {
  await request<void>(`/species/${id}`, { method: 'DELETE' });
}

// Care Guides
export async function getAllCareGuides(): Promise<CareGuideArticle[]> {
  return request<CareGuideArticle[]>('/care-guides');
}

export async function getCareGuideById(
  id: string
): Promise<CareGuideArticle> {
  return request<CareGuideArticle>(`/care-guides/${id}`);
}

export async function createCareGuide(
  data: Omit<CareGuideArticle, 'id'>
): Promise<CareGuideArticle> {
  return request<CareGuideArticle>('/care-guides', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateCareGuide(
  id: string,
  data: Partial<CareGuideArticle>
): Promise<CareGuideArticle> {
  return request<CareGuideArticle>(`/care-guides/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteCareGuide(id: string): Promise<void> {
  await request<void>(`/care-guides/${id}`, { method: 'DELETE' });
}

// DIY Projects
export async function getAllDIYProjects(): Promise<DIYProject[]> {
  return request<DIYProject[]>('/diy-projects');
}

export async function getDIYProjectById(id: string): Promise<DIYProject> {
  return request<DIYProject>(`/diy-projects/${id}`);
}

export async function createDIYProject(
  data: Omit<DIYProject, 'id'>
): Promise<DIYProject> {
  return request<DIYProject>('/diy-projects', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateDIYProject(
  id: string,
  data: Partial<DIYProject>
): Promise<DIYProject> {
  return request<DIYProject>(`/diy-projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteDIYProject(id: string): Promise<void> {
  await request<void>(`/diy-projects/${id}`, { method: 'DELETE' });
}

// Dashboard
export async function getDashboardStats(): Promise<DashboardStats> {
  return request<DashboardStats>('/dashboard/stats');
}

// Pages
export async function getAllPages(): Promise<PageConfig[]> {
  return request<PageConfig[]>('/pages');
}

export async function getPageById(id: string): Promise<PageConfig> {
  return request<PageConfig>(`/pages/${id}`);
}

export async function updatePage(
  id: string,
  data: Partial<PageConfig>
): Promise<PageConfig> {
  return request<PageConfig>(`/pages/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function publishPage(id: string): Promise<PageConfig> {
  return request<PageConfig>(`/pages/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ publishedAt: new Date().toISOString() }),
  });
}

// Publish
export async function publish(): Promise<PublishResponse> {
  return request<PublishResponse>('/publish', { method: 'POST' });
}

const adminApi = {
  login,
  getAllSpecies,
  getSpeciesById,
  createSpecies,
  updateSpecies,
  deleteSpecies,
  getAllCareGuides,
  getCareGuideById,
  createCareGuide,
  updateCareGuide,
  deleteCareGuide,
  getAllDIYProjects,
  getDIYProjectById,
  createDIYProject,
  updateDIYProject,
  deleteDIYProject,
  getDashboardStats,
  getAllPages,
  getPageById,
  updatePage,
  publishPage,
  publish,
};

export default adminApi;
