import axios from '@/lib/axios';

// Define the LoginResponse interface directly
interface LoginResponse {
  success: boolean;
  data: {
    token: string;
    name: string;
    email: string;
  };
  message: string;
}

// Types
export interface User {
  id: number;
  name: string;
  email: string;
  roles_list?: string[];
}

export interface Project {
  id: number;
  title: string;
  slug: string;
  description: string;
  category: string;
  location?: string;
  year?: number;
  overview?: Record<string, unknown>;
  materials?: string[];
  is_featured: boolean;
  order?: number;
  featured_image?: string;
  images?: string[];
  video_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Service {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon?: string;
  image?: string;
  video_url?: string;
  order?: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar?: string;
  rating: number;
  is_featured: boolean;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image?: string;
  order?: number;
  specialties?: string[];
  social_links?: { platform: string; url: string }[];
  experience?: string;
  education?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
}

export interface EstimateData {
  projectType: string;
  squareFootage: number;
  budget: string;
  timeline: string;
  description?: string;
  contactInfo: ContactFormData;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Authentication
export const csrf = () => axios.get('/sanctum/csrf-cookie');

export const login = async (credentials: { email: string; password: string }) => {
  await csrf();
  const response = await axios.post<LoginResponse>('/api/v1/auth/login', credentials);
  // Don't manually set the token in cookies - Laravel Sanctum handles this automatically
  // The token will be available in the response for use in Authorization header if needed
  return response;
};

export const logout = async () => {
  try {
    await axios.post('/api/v1/auth/logout');
  } catch (error) {
    console.error('Logout error:', error);
  } finally {
    // Always remove the token from cookies
    document.cookie = 'auth_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  }
};

export const getUser = async () => {
  return axios.get<User>('/api/v1/auth/user');
};

// Projects
export const getProjects = async () => {
  const response = await axios.get<ApiResponse<Project[]>>('/api/v1/projects');
  return response.data;
};

export const getProject = async (id: number) => {
  const response = await axios.get<ApiResponse<Project>>(`/api/v1/projects/${id}`);
  return response.data;
};

export const getProjectBySlug = async (slug: string) => {
  const response = await axios.get<ApiResponse<Project>>(`/api/v1/projects/${slug}`);
  return response.data;
};

export const createProject = async (data: FormData) => {
  const response = await axios.post<ApiResponse<Project>>('/api/v1/projects', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateProject = async (id: number, data: FormData) => {
  // Laravel requires _method: 'PUT' for FormData updates
  data.append('_method', 'PUT');
  const response = await axios.post<ApiResponse<Project>>(`/api/v1/projects/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteProject = async (id: number) => {
  const response = await axios.delete(`/api/v1/projects/${id}`);
  return response.data;
};

// Services
export const getServices = async () => {
  const response = await axios.get<ApiResponse<Service[]>>('/api/v1/services');
  return response.data;
};

export const getService = async (id: number) => {
  const response = await axios.get<ApiResponse<Service>>(`/api/v1/services/${id}`);
  return response.data;
};

export const createService = async (data: FormData) => {
  const response = await axios.post<ApiResponse<Service>>('/api/v1/services', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateService = async (id: number, data: FormData) => {
  data.append('_method', 'PUT');
  const response = await axios.post<ApiResponse<Service>>(`/api/v1/services/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteService = async (id: number) => {
  const response = await axios.delete(`/api/v1/services/${id}`);
  return response.data;
};

// Team Members
export const getTeamMembers = async () => {
  const response = await axios.get<ApiResponse<TeamMember[]>>('/api/v1/team-members');
  return response.data;
};

export const getTeamMember = async (id: number) => {
  const response = await axios.get<ApiResponse<TeamMember>>(`/api/v1/team-members/${id}`);
  return response.data;
};

export const createTeamMember = async (data: FormData) => {
  const response = await axios.post<ApiResponse<TeamMember>>('/api/v1/team-members', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateTeamMember = async (id: number, data: FormData) => {
  data.append('_method', 'PUT');
  const response = await axios.post<ApiResponse<TeamMember>>(`/api/v1/team-members/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteTeamMember = async (id: number) => {
  const response = await axios.delete(`/api/v1/team-members/${id}`);
  return response.data;
};

// Testimonials
export const getTestimonials = async () => {
  const response = await axios.get<ApiResponse<Testimonial[]>>('/api/v1/testimonials');
  return response.data;
};

export const getTestimonial = async (id: number) => {
  const response = await axios.get<ApiResponse<Testimonial>>(`/api/v1/testimonials/${id}`);
  return response.data;
};

export const createTestimonial = async (data: FormData) => {
  const response = await axios.post<ApiResponse<Testimonial>>('/api/v1/testimonials', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const updateTestimonial = async (id: number, data: FormData) => {
  data.append('_method', 'PUT');
  const response = await axios.post<ApiResponse<Testimonial>>(`/api/v1/testimonials/${id}`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteTestimonial = async (id: number) => {
  const response = await axios.delete(`/api/v1/testimonials/${id}`);
  return response.data;
};

// Contact & Estimate
export const submitContactForm = async (data: ContactFormData) => {
  const response = await axios.post<ApiResponse<unknown>>('/api/v1/contact', data);
  return response.data;
};

export const calculateEstimate = async (data: EstimateData) => {
  const response = await axios.post<ApiResponse<unknown>>('/api/v1/estimate', data);
  return response.data;
};