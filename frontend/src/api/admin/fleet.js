import { request } from './client';

const P = '/api/v2/fleet';

export const getFleet    = (statut) => request(`${P}${statut ? `?statut=${statut}` : ''}`);
export const getFleetOne = (id)     => request(`${P}/${id}`);
export const createFleet = (body)   => request(P, { method: 'POST', body: JSON.stringify(body) });
export const updateFleet = (id, body) => request(`${P}/${id}`, { method: 'PUT', body: JSON.stringify(body) });
export const deleteFleet = (id)     => request(`${P}/${id}`, { method: 'DELETE' });
export const setFleetStatus = (id, statut) => request(`${P}/${id}/status`, { method: 'PATCH', body: JSON.stringify({ statut }) });
