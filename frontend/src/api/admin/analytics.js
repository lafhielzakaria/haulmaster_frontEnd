import { request } from './client';

const P = '/api/v2/analytics';

export const getEcoPerformance      = () => request(`${P}/drivers/eco-performance`);
export const getTireHealthMatrix    = () => request(`${P}/tires/health-matrix`);
export const getFinancialEsg        = () => request(`${P}/trips/financial-esg`);
export const getFleetUtilization    = () => request(`${P}/fleet/utilization-trends`);
