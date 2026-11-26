import { request } from '../admin/client';

export const getProfile = () => request('/api/shared/auth/profile');
