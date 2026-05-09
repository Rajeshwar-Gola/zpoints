import { apiClient, USE_MOCK_API } from '@/services/api';
import {
  mockActiveRedeemHold,
  mockCreateRedeemHold,
  mockRedeemQuote,
} from '@/services/mock.service';
import type { RedeemHold, RedeemQuote } from '@/types/api';

export async function getRedeemQuote(
  amountCents: number,
  venueId: string,
  token?: string | null,
): Promise<RedeemQuote> {
  if (USE_MOCK_API) return mockRedeemQuote(amountCents, venueId);

  return apiClient<RedeemQuote>('/redeem/quote', {
    method: 'POST',
    token,
    body: JSON.stringify({ amountCents, venueId }),
  });
}

export async function createRedeemHold(
  amountCents: number,
  venueId: string,
  token?: string | null,
): Promise<RedeemHold> {
  if (USE_MOCK_API) return mockCreateRedeemHold(amountCents, venueId);

  return apiClient<RedeemHold>('/redeem/holds', {
    method: 'POST',
    token,
    body: JSON.stringify({ amountCents, venueId }),
  });
}

export async function getActiveRedeemHold(token?: string | null): Promise<RedeemHold | null> {
  if (USE_MOCK_API) return mockActiveRedeemHold();

  return apiClient<RedeemHold | null>('/redeem/holds/active', {
    method: 'GET',
    token,
  });
}
