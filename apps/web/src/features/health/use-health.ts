import { healthResponseSchema, type HealthResponseType } from '@deskvio/shared';
import { useQuery, type UseQueryResult } from '@tanstack/react-query';
import { apiRequest } from '@/lib/api-client';

const healthKeys = {
  all: ['health'] as const,
};

export function useHealth(): UseQueryResult<HealthResponseType> {
  return useQuery({
    queryKey: healthKeys.all,
    queryFn: ({ signal }) =>
      apiRequest('/health', { schema: healthResponseSchema, signal, acceptStatuses: [503] }),
    staleTime: 0,
  });
}
