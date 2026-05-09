import { useQuery } from '@tanstack/react-query';
import { getDiscoverVenues } from '@/services/discover.service';
import { useAuth } from '@/hooks/useAuth';

export function useDiscover() {
  const { token } = useAuth();

  return useQuery({
    queryKey: ['discover-venues', token],
    queryFn: () => getDiscoverVenues(token),
    enabled: Boolean(token),
  });
}
