'use client';

import { useMemo } from 'react';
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

  // Memoize claims to prevent unnecessary re-renders.
  const customClaims = useMemo(() => {
    // When loading or if there's no user, there are no claims.
    if (isUserLoading || !user) {
      return null;
    }
    
    // The claims are on the stsTokenManager property of the user object
    // after a token refresh. We need to cast the user to 'any' to access it.
    const tokenResult = (user as any).stsTokenManager?.accessToken;

    if (tokenResult) {
      try {
        // The token is a JWT, so we decode the payload part.
        const payload = JSON.parse(atob(tokenResult.split('.')[1]));
        return payload;
      } catch (e) {
        console.error("Error decoding custom claims:", e);
        return null;
      }
    }

    return null;
  }, [user, isUserLoading]);

  // Include customClaims in the returned object.
  return { user, isUserLoading, userError, customClaims };
};
