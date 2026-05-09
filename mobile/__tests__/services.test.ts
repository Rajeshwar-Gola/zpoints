import { describe, expect, it } from '@jest/globals';
import { getApiBaseUrl } from '@/services/api';
import { getDiscoverVenues } from '@/services/discover.service';
import { createRedeemHold, getActiveRedeemHold } from '@/services/redeem.service';
import { getWalletSummary } from '@/services/wallet.service';

describe('mobile services', () => {
  it('defaults to mock API mode', () => {
    expect(getApiBaseUrl()).toBe('mock://zpoints');
  });

  it('returns server-shaped wallet summary data', async () => {
    const wallet = await getWalletSummary('token');

    expect(wallet.availablePoints).toBeGreaterThan(0);
    expect(wallet.spendingPowerCents).toBe(wallet.availablePoints);
    expect(wallet.barcodeValue).toBeTruthy();
  });

  it('creates and resumes an active redemption hold', async () => {
    const venues = await getDiscoverVenues('token');
    const venue = venues.find((item) => item.acceptsRedemption);

    expect(venue).toBeTruthy();

    const hold = await createRedeemHold(1000, venue!.id, 'token');
    const activeHold = await getActiveRedeemHold('token');

    expect(activeHold?.id).toBe(hold.id);
    expect(activeHold?.status).toBe('active');
  });
});
