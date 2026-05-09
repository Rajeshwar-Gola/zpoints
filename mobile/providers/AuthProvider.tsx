import { createContext, ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { clearSession, getStoredSession, saveSession } from '@/storage/auth.storage';
import { requestOtp as requestOtpChallenge, verifyOtp as verifyOtpChallenge } from '@/services/auth.service';
import type { OtpChallenge, User } from '@/types/api';

type AuthContextValue = {
  user: User | null;
  token: string | null;
  isBootstrapping: boolean;
  isAuthenticated: boolean;
  requestOtp: (destination: string) => Promise<OtpChallenge>;
  verifyOtp: (challengeId: string, code: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isBootstrapping, setIsBootstrapping] = useState(true);

  useEffect(() => {
    let mounted = true;

    getStoredSession()
      .then((session) => {
        if (!mounted || !session) return;
        setUser(session.user);
        setToken(session.token);
      })
      .finally(() => {
        if (mounted) setIsBootstrapping(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const requestOtp = useCallback((destination: string) => requestOtpChallenge(destination), []);

  const verifyOtp = useCallback(async (challengeId: string, code: string) => {
    const response = await verifyOtpChallenge(challengeId, code);
    await saveSession(response.accessToken, response.user);
    setToken(response.accessToken);
    setUser(response.user);
  }, []);

  const logout = useCallback(async () => {
    await clearSession();
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isBootstrapping,
      isAuthenticated: Boolean(token && user),
      requestOtp,
      verifyOtp,
      logout,
    }),
    [user, token, isBootstrapping, requestOtp, verifyOtp, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
