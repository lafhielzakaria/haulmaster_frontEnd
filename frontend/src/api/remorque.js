import { request } from './client';

const P = '/api/v2/remorques';

export const getRemorques   = ()           => request(P);
export const getRemorqueOne = (id)         => request(`${P}/${id}`);
export const createRemorque = (body)       => request(P, { method: 'POST', body: JSON.stringify(body) });
export const updateRemorque = (id, body)   => request(`${P}/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const deleteRemorque = (id)         => request(`${P}/${id}`, { method: 'DELETE' });
