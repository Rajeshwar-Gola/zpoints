# zpoints Codex Project Context

## Codex Context File

Codex uses `AGENTS.md` as the repository/project instruction file. Keep this file at the repo root for guidance that should apply across the project. Add narrower `AGENTS.md` files in subdirectories only when a subtree needs different rules.

Repo-local Codex skill files are kept in `codex/skills/`. If a Codex environment only discovers global skills, copy or install those skill folders into `$CODEX_HOME/skills` before relying on automatic skill triggering.

## Executive Summary

zpoints is a cross-restaurant loyalty platform. Diners earn zpoints at Anchor restaurants and redeem loyalty value at connected Gourmet restaurants. zpoints does not process customer payments. Customers continue paying directly through the restaurant POS; zpoints applies loyalty value as a discount and performs inter-venue settlement through daily netting.

The MVP architecture is contract-first, event-driven, and modular. Fourteen logical services are consolidated into five deployment units for MVP operational simplicity while preserving clean boundaries for later scale-out.

Core product decisions:

- No in-app customer payments. Avoid merchant-of-record, PCI, AFSL, AML/KYC, chargeback, and POS-partner conflict risk.
- Single-barcode architecture. Every customer has one permanent barcode for earn and redeem.
- Server-side redemption hold. Redemption intent lives on the backend, not inside the barcode.
- Redis is authoritative for active real-time holds; Ledger is authoritative for durable history and audit.
- Universal Ledger. All point movements are double-entry, immutable, hash-chained, and auditable.
- Netting Engine. Cross-network obligations settle in daily batches instead of real-time venue-to-venue micro-payments.
- Merchant phone fallback. Oolio POS is primary, but merchant dashboard scanner uses the same POS APIs for POS-offline and non-POS venues.

## Current Repository Shape

This repo currently contains the customer mobile app:

```text
mobile/
  app/                 Expo Router routes
    (auth)/            login and OTP
    (tabs)/            wallet, discover, history, profile
    barcode.tsx        full-screen permanent barcode
    redeem/            amount, confirm, success hold flow
  components/          shared mobile UI
  services/            API switch, auth, wallet, redeem, discover services
  hooks/               useWallet, useHold, useDiscover, useAuth
  providers/           AuthProvider
  storage/             SecureStore wrappers
  types/               API and domain DTOs
  __tests__/           Jest tests
  e2e/                 Detox placeholder
```

There should be no root `app/`, `src/`, `components/`, `constants/`, `hooks/`, `assets/`, or generated native folders committed for this MVP mobile app. Treat those as stale unless explicitly reintroduced for a new package.

## Mobile App Role

The customer mobile app is a client, not a microservice. It is responsible for:

- Wallet balance and spending power display.
- Permanent barcode display for earn and redeem.
- Redeem amount selection and server-side hold creation.
- Active hold resume/polling based on server expiry.
- Restaurant discovery.
- Transaction history.
- Notifications when backend support is added.

The app must not process payments, store payment credentials, calculate authoritative balances, or encode redemption value in the barcode.

## Current API Mode

There is no local backend/dev API setup at this stage. Build and develop the mobile app against mock services and realistic mock responses.

- Mock mode is the default and expected path.
- Do not block mobile work waiting for local backend services.
- Keep service method names and DTOs shaped like the future real API.
- Replace mock implementations with real HTTP calls later behind the existing service interfaces.
- `EXPO_PUBLIC_USE_MOCK_API=false` is for future real API integration only.
- Do not introduce ad hoc local server dependencies for normal mobile development.

## Runtime Flows

### Earn Flow

1. Diner pays at restaurant POS directly.
2. Diner shows permanent zpoints barcode.
3. Oolio POS or merchant dashboard submits transaction to POS Gateway.
4. POS Gateway authenticates source, normalizes event, and publishes `pos.transaction_completed`.
5. Ledger creates double-entry journal entry and point batch.
6. Ledger publishes `points.earned` and `batch.created`.
7. Redis balance cache updates.
8. Mobile wallet displays updated balance and receives notification.

### Redeem Flow

1. Diner selects redemption amount in mobile app.
2. Mobile app calls `POST /v1/redeem/hold`.
3. Liquidity Gateway performs Redis-backed preflight:
   - available balance
   - circle membership
   - treasury/caps
   - velocity limits
   - active hold check
4. Liquidity Gateway creates `hold:{customerId}` in Redis with a 5-minute TTL.
5. Liquidity Gateway publishes `hold.created`.
6. Ledger persists hold to `redemption_holds`.
7. Staff scans the same customer barcode through POS or merchant dashboard.
8. POS Gateway returns active hold details.
9. Staff applies discount at POS.
10. POS webhook confirms transaction completion.
11. POS Gateway publishes `pos.redemption_confirmed`.
12. Ledger consumes the hold, applies FIFO batch consumption, creates journal entry, and publishes `points.redeemed`.
13. Treasury, pricing, guardrail, liquidity, and notification services react asynchronously.

### Hold Expiry And Race Handling

Redis is authoritative for active holds during real-time flows. Ledger is authoritative for historical and audit records.

Expiry handling:

- Redis keyspace notification for expired `hold:*` keys.
- Liquidity Gateway sweeper job.
- Ledger-side expiry update.

Race handling:

- If `pos.redemption_confirmed` reaches Ledger before `hold.created` persistence completes, Ledger retries with exponential backoff.
- If an expiry event arrives after the hold was consumed, Ledger ignores the expiry event.

### Merchant Phone Fallback

The merchant dashboard scanner calls the same POS APIs:

- `GET /v1/pos/customer/{barcode}`
- `POST /v1/pos/transaction`

Authentication differs by caller:

- POS uses POS API key.
- Merchant dashboard uses Venue JWT.

This enables POS-offline fallback, manual mode for venues without Oolio, and the same backend validation and ledger processing path.

### Netting And Settlement

1. Ledger records all earn and redeem activity in real time.
2. No venue-to-venue money moves during individual transactions.
3. Netting Engine runs daily.
4. Netting reads Ledger read replica under the documented exception.
5. Netting calculates per-venue net position.
6. Programmable Allocation splits positive net credits into:
   - Cash Out
   - Staff Rewards
   - B2B Marketing
7. Cash Out amounts are held for the configured payout delay.
8. Stripe Connect initiates payouts after successful reconciliation.
9. Any non-zero reconciliation blocks payout and triggers admin review.

## Engineering Rules

- Work inside `mobile/` for the Expo app.
- Use Node 20 or newer. On this machine, `PATH=/usr/local/opt/node/bin:$PATH` works.
- Prefer Expo Router file-based routing. Do not add manual navigators unless there is a clear reason.
- Screens use services through hooks. Do not call `fetch` directly from screens.
- Keep server data authoritative. Mobile UI may format values but must not own loyalty math.
- Keep the single permanent barcode stable. A redemption hold changes backend state, not barcode payload.
- Preserve mock and real API switch behavior through `EXPO_PUBLIC_USE_MOCK_API`.
- Keep generated output ignored: `mobile/dist`, `mobile/.expo`, `mobile/expo-env.d.ts`, `node_modules`, native generated folders.

## Verification

Run from `mobile/`:

```bash
PATH=/usr/local/opt/node/bin:$PATH npm run typecheck
PATH=/usr/local/opt/node/bin:$PATH npm run lint
PATH=/usr/local/opt/node/bin:$PATH npm run test -- --runInBand
PATH=/usr/local/opt/node/bin:$PATH npm run build
```

If the default shell Node is old, do not trust failures from `node` parsing modern syntax. Check `node -v` first.
