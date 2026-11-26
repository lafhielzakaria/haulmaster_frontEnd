import { request } from './client';

const P = '/api/v2/trips';

export const getTrips       = ()           => request(P);
export const assignTrip     = (body)       => request(P, { method: 'POST', body: JSON.stringify(body) });
export const reassignTrip   = (id, body)   => request(`${P}/${id}/reassign`, { method: 'PATCH', body: JSON.stringify(body) });
export const startTrip      = (id)         => request(`${P}/${id}/start`, { method: 'PATCH' });
export const completeTrip   = (id)         => request(`${P}/${id}/complete`, { method: 'PATCH' });
export const driverTripsPdf = (driverId)   => request(`${P}/driver/${driverId}/pdf`);
