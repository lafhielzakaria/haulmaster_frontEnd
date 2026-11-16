import { request } from './client';

const P = '/api/v2/pneu';

export const getPneus    = ()           => request(P);
export const getPneuOne  = (id)         => request(`${P}/${id}`);
export const createPneu  = (body)       => request(P, { method: 'POST', body: JSON.stringify(body) });
export const updatePneu  = (id, body)   => request(`${P}/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const deletePneu  = (id)         => request(`${P}/${id}`, { method: 'DELETE' });
