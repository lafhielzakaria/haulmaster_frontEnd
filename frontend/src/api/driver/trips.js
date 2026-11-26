import { request } from '../admin/client';

export const getMyTrips   = ()   => request('/api/v2/trips');
export const startTrip    = (id, startMileage) => request(`/api/v2/trips/${id}/start`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ startMileage }),
});
export const completeTrip = (id, payload) => request(`/api/v2/trips/${id}/complete`, {
  method: 'PATCH',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(payload),
});

export async function downloadMyPdf(driverId) {
  const token = localStorage.getItem('token');
  const res = await fetch(`http://localhost:5000/api/v2/trips/driver/${driverId}/pdf`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) throw new Error('Failed to download PDF');
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `ordre-mission-${driverId}.pdf`;
  a.click();
  URL.revokeObjectURL(url);
}
