import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loadJSON, saveJSON } from '../utils/LocalStore';
import type { LoginFormValues, SignInResult, UserSession } from '../types';

const AUTH_STORAGE_KEY = 'auth_session';
const USERS_STORAGE_KEY = 'auth_users';

interface StoredUser {
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

interface AuthContextValue {
  session: UserSession | null;
  isSignedIn: boolean;
  signIn: (values: LoginFormValues) => SignInResult;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function normalizeCredentials(values: LoginFormValues) {
  const email = values.email.trim().toLowerCase();
  const password = values.password.trim();
  const fallbackName = email.split('@')[0] || 'Invitado';

  return {
    name: values.name.trim() || fallbackName,
    email,
    password,
  };
}

function buildSession(user: Pick<StoredUser, 'name' | 'email'>): UserSession {
  return {
    name: user.name,
    email: user.email,
    provider: 'local',
  };
}

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<UserSession | null>(() =>
    loadJSON<UserSession | null>(AUTH_STORAGE_KEY, null)
  );
  const [users, setUsers] = useState<StoredUser[]>(() =>
    loadJSON<StoredUser[]>(USERS_STORAGE_KEY, [])
  );

  useEffect(() => {
    saveJSON(AUTH_STORAGE_KEY, session);
  }, [session]);

  useEffect(() => {
    saveJSON(USERS_STORAGE_KEY, users);
  }, [users]);

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      isSignedIn: !!session,
      signIn: (values: LoginFormValues) => {
        const nextUser = normalizeCredentials(values);
        const existingUser = users.find((item) => item.email === nextUser.email);

        if (existingUser && existingUser.password !== nextUser.password) {
          throw new Error('INVALID_CREDENTIALS');
        }

        const account =
          existingUser ??
          ({
            ...nextUser,
            createdAt: new Date().toISOString(),
          } satisfies StoredUser);

        if (!existingUser) {
          setUsers((current) => [account, ...current]);
        }

        const nextSession = buildSession(account);
        setSession(nextSession);
        return {
          session: nextSession,
          isNewAccount: !existingUser,
        };
      },
      signOut: () => setSession(null),
    }),
    [session, users]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
