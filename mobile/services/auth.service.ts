import { apiClient, USE_MOCK_API } from '@/services/api';
import { mockRequestOtp, mockVerifyOtp } from '@/services/mock.service';
import type { AuthResponse, OtpChallenge } from '@/types/api';

export async function requestOtp(destination: string): Promise<OtpChallenge> {
  if (USE_MOCK_API) return mockRequestOtp(destination);

  return apiClient<OtpChallenge>('/auth/otp/request', {
    method: 'POST',
    body: JSON.stringify({ destination }),
  });
}

export async function verifyOtp(challengeId: string, code: string): Promise<AuthResponse> {
  if (USE_MOCK_API) return mockVerifyOtp(challengeId, code);

  return apiClient<AuthResponse>('/auth/otp/verify', {
    method: 'POST',
    body: JSON.stringify({ challengeId, code }),
  });
}
