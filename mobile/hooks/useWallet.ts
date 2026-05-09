import { useQuery } from '@tanstack/react-query';
import { getWalletSummary, getWalletTransactions } from '@/services/wallet.service';
import { useAuth } from '@/hooks/useAuth';

export function useWallet() {
  const { token } = useAuth();

  return useQuery({
    queryKey: ['wallet-summary', token],
    queryFn: () => getWalletSummary(token),
    enabled: Boolean(token),
  });
}

export function useWalletTransactions() {
  const { token } = useAuth();

  return useQuery({
    queryKey: ['wallet-transactions', token],
    queryFn: () => getWalletTransactions(token),
    enabled: Boolean(token),
  });
}
