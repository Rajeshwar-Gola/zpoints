import { apiClient, USE_MOCK_API } from '@/services/api';
import { mockWalletSummary, mockWalletTransactions } from '@/services/mock.service';
import type { WalletSummary, WalletTransaction } from '@/types/api';

export async function getWalletSummary(token?: string | null): Promise<WalletSummary> {
  if (USE_MOCK_API) return mockWalletSummary();

  return apiClient<WalletSummary>('/wallet/summary', {
    method: 'GET',
    token,
  });
}

export async function getWalletTransactions(token?: string | null): Promise<WalletTransaction[]> {
  if (USE_MOCK_API) return mockWalletTransactions();

  return apiClient<WalletTransaction[]>('/wallet/transactions', {
    method: 'GET',
    token,
  });
}
