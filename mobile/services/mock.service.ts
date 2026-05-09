import { palette } from '@/constants/theme';
import type {
  AuthResponse,
  OtpChallenge,
  RedeemHold,
  RedeemQuote,
  Venue,
  WalletSummary,
  WalletTransaction,
} from '@/types/api';

const delay = (ms = 600) => new Promise((resolve) => setTimeout(resolve, ms));
const POINT_VALUE_CENTS = 1;

let activeHold: RedeemHold | null = null;

const venues: Venue[] = [
  {
    id: 'venue_merri_deli',
    name: 'Merri Creek Deli',
    category: 'Cafe',
    distanceLabel: '300 m',
    rewardsLabel: 'Earn 4 pts per $1',
    rating: 4.8,
    acceptsRedemption: true,
    heroColor: palette.gumLeaf,
  },
  {
    id: 'venue_carlton_sushi',
    name: 'Carlton Sushi Bar',
    category: 'Japanese',
    distanceLabel: '1.1 km',
    rewardsLabel: 'Redeem from $5',
    rating: 4.7,
    acceptsRedemption: true,
    heroColor: palette.harbour,
  },
  {
    id: 'venue_brunswick_burger',
    name: 'Brunswick Burger Yard',
    category: 'Burgers',
    distanceLabel: '1.6 km',
    rewardsLabel: '2x points today',
    rating: 4.5,
    acceptsRedemption: true,
    heroColor: palette.clay,
  },
  {
    id: 'venue_yarra_green',
    name: 'Yarra Green Plate',
    category: 'Healthy',
    distanceLabel: '2.0 km',
    rewardsLabel: 'Earn 3 pts per $1',
    rating: 4.6,
    acceptsRedemption: false,
    heroColor: palette.eucalyptus,
  },
];

function getServerNow() {
  return new Date();
}

function getActiveHoldSnapshot() {
  if (!activeHold) return null;

  if (new Date(activeHold.expiresAt).getTime() <= Date.now()) {
    activeHold = {
      ...activeHold,
      status: 'expired',
      serverTime: getServerNow().toISOString(),
    };
    return null;
  }

  return {
    ...activeHold,
    serverTime: getServerNow().toISOString(),
  };
}

export async function mockRequestOtp(destination: string): Promise<OtpChallenge> {
  await delay();

  if (!destination.trim()) {
    throw new Error('Enter an email address');
  }

  return {
    challengeId: 'mock_challenge_123456',
    destination,
  };
}

export async function mockVerifyOtp(challengeId: string, code: string): Promise<AuthResponse> {
  await delay();

  if (!challengeId || code.trim().length < 4) {
    throw new Error('Enter the verification code');
  }

  return {
    accessToken: 'mock-access-token',
    user: {
      id: 'user_1',
      name: 'zpoints user',
      email: 'member@zpoints.app',
    },
  };
}

export async function mockWalletSummary(): Promise<WalletSummary> {
  await delay(350);

  const availablePoints = 12840;

  return {
    availablePoints,
    pendingPoints: 640,
    lifetimePoints: 48200,
    spendingPowerCents: availablePoints * POINT_VALUE_CENTS,
    currency: 'AUD',
    loyaltyId: 'zp-6100-2840',
    barcodeValue: '61234567890123',
    barcodeDisplayValue: '6123 4567 8901 23',
    expiringPoints: 420,
    updatedAt: getServerNow().toISOString(),
    tier: {
      name: 'Gold',
      currentPoints: 2450,
      nextTierName: 'Platinum',
      nextTierPoints: 5000,
    },
  };
}

export async function mockWalletTransactions(): Promise<WalletTransaction[]> {
  await delay(350);

  return [
    {
      id: 'txn_1',
      venueName: 'Merri Creek Deli',
      type: 'earn',
      points: 148,
      amountCents: 3700,
      occurredAt: '2026-05-08T09:40:00.000Z',
    },
    {
      id: 'txn_2',
      venueName: 'Carlton Sushi Bar',
      type: 'redeem',
      points: -1200,
      amountCents: -1200,
      occurredAt: '2026-05-05T10:15:00.000Z',
    },
    {
      id: 'txn_3',
      venueName: 'Brunswick Burger Yard',
      type: 'earn',
      points: 230,
      amountCents: 5750,
      occurredAt: '2026-04-29T08:25:00.000Z',
    },
    {
      id: 'txn_4',
      venueName: 'Yarra Green Plate',
      type: 'earn',
      points: 96,
      amountCents: 3200,
      occurredAt: '2026-04-22T02:10:00.000Z',
    },
  ];
}

export async function mockVenues(): Promise<Venue[]> {
  await delay(350);

  return venues;
}

export async function mockRedeemQuote(amountCents: number, venueId: string): Promise<RedeemQuote> {
  await delay(300);

  const venue = venues.find((item) => item.id === venueId && item.acceptsRedemption);

  if (!venue) {
    throw new Error('This venue is not accepting redemptions');
  }

  if (amountCents < 100) {
    throw new Error('Minimum redemption amount is $1');
  }

  return {
    amountCents,
    pointsCost: Math.ceil(amountCents / POINT_VALUE_CENTS),
    venueId,
    venueName: venue.name,
  };
}

export async function mockCreateRedeemHold(amountCents: number, venueId: string): Promise<RedeemHold> {
  const quote = await mockRedeemQuote(amountCents, venueId);
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000).toISOString();

  activeHold = {
    ...quote,
    id: `hold_${Date.now()}`,
    barcodeValue: '99887766554433',
    barcodeDisplayValue: '9988 7766 5544 33',
    expiresAt,
    serverTime: getServerNow().toISOString(),
    status: 'active',
  };

  return activeHold;
}

export async function mockActiveRedeemHold(): Promise<RedeemHold | null> {
  await delay(250);

  return getActiveHoldSnapshot();
}
