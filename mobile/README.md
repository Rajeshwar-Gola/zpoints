# zpoints Mobile

Expo Router app for the zpoints mobile wallet.

Requires Node 20 or newer.

## Structure

```text
app/
  (auth)/        login and OTP
  (tabs)/        wallet, discover, history, profile
  barcode.tsx    full-screen loyalty barcode
  redeem/        amount, confirm, success
components/      shared mobile UI
services/        API client and domain services
hooks/           server-authoritative wallet and hold hooks
__tests__/       Jest and React Native Testing Library tests
e2e/             Detox tests
```

Mock API mode is on by default. Set `EXPO_PUBLIC_USE_MOCK_API=false` and `EXPO_PUBLIC_API_BASE_URL` to point the services at a real backend.

There is no local backend setup right now. Use mock services and mock responses for current mobile development; later, replace the service internals with real API calls while keeping the same hook and screen contracts.
