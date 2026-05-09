export type User = {
  id: string;
  name: string;
  email: string;
};

export type AuthResponse = {
  accessToken: string;
  user: User;
};

export type OtpChallenge = {
  challengeId: string;
  destination: string;
};

export type WalletSummary = {
  availablePoints: number;
  pendingPoints: number;
  lifetimePoints: number;
  spendingPowerCents: number;
  currency: 'AUD';
  loyaltyId: string;
  barcodeValue: string;
  barcodeDisplayValue: string;
  expiringPoints: number;
  updatedAt: string;
  tier: {
    name: string;
    currentPoints: number;
    nextTierName: string;
    nextTierPoints: number;
  };
};

export type Venue = {
  id: string;
  name: string;
  category: string;
  distanceLabel: string;
  rewardsLabel: string;
  rating: number;
  acceptsRedemption: boolean;
  heroColor: string;
};

export type WalletTransaction = {
  id: string;
  venueName: string;
  type: 'earn' | 'redeem' | 'hold' | 'release';
  points: number;
  amountCents: number;
  occurredAt: string;
};

export type RedeemQuote = {
  amountCents: number;
  pointsCost: number;
  venueId: string;
  venueName: string;
};

export type RedeemHold = RedeemQuote & {
  id: string;
  barcodeValue: string;
  barcodeDisplayValue: string;
  expiresAt: string;
  serverTime: string;
  status: 'active' | 'redeemed' | 'expired';
};
