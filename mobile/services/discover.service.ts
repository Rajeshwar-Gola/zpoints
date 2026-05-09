import { apiClient, USE_MOCK_API } from '@/services/api';
import { mockVenues } from '@/services/mock.service';
import type { Venue } from '@/types/api';

export async function getDiscoverVenues(token?: string | null): Promise<Venue[]> {
  if (USE_MOCK_API) return mockVenues();

  return apiClient<Venue[]>('/discover/venues', {
    method: 'GET',
    token,
  });
}
