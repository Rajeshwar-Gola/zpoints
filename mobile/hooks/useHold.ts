import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { createRedeemHold, getActiveRedeemHold } from '@/services/redeem.service';
import { useAuth } from '@/hooks/useAuth';

type CreateHoldInput = {
  amountCents: number;
  venueId: string;
};

export function useHold() {
  const { token } = useAuth();
  const queryClient = useQueryClient();

  const activeHoldQuery = useQuery({
    queryKey: ['active-redeem-hold', token],
    queryFn: () => getActiveRedeemHold(token),
    enabled: Boolean(token),
    refetchInterval: 5000,
  });

  const createHoldMutation = useMutation({
    mutationFn: ({ amountCents, venueId }: CreateHoldInput) => createRedeemHold(amountCents, venueId, token),
    onSuccess: (hold) => {
      queryClient.setQueryData(['active-redeem-hold', token], hold);
      queryClient.invalidateQueries({ queryKey: ['wallet-summary', token] });
    },
  });

  return {
    activeHold: activeHoldQuery.data ?? null,
    isHoldLoading: activeHoldQuery.isLoading,
    holdError: activeHoldQuery.error,
    refetchHold: activeHoldQuery.refetch,
    createHold: createHoldMutation.mutateAsync,
    isCreatingHold: createHoldMutation.isPending,
  };
}
