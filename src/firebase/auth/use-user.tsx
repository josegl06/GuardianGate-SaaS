'use client';

import { useMemo, useEffect, useState } from 'react';
import { useFirebase, UserHookResult } from '@/firebase/provider';
import { IdTokenResult } from 'firebase/auth';

// Extend the User interface to include customClaims
export interface UserWithClaims extends UserHookResult {
  customClaims: IdTokenResult['claims'] | null;
}

/**
 * Hook for accessing the authenticated user's state, including custom claims.
 * @returns {UserWithClaims} Object with user, isUserLoading, userError, and customClaims.
 */
export const useUser = (): UserWithClaims => {
  const { user, isUserLoading, userError } = useFirebase();
  const [claims, setClaims] = useState<IdTokenResult['claims'] | null>(null);

  useEffect(() => {
    if (user) {
      user.getIdTokenResult().then((idTokenResult) => {
        setClaims(idTokenResult.claims);
      });
    } else {
      setClaims(null);
    }
  }, [user]);

  // Include customClaims in the returned object.
  return { user, isUserLoading, userError, customClaims: claims };
};
