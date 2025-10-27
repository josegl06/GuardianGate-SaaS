'use client';
import { initializeFirebase } from "..";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, AuthErrorCodes, Auth, signInAnonymously } from "firebase/auth";

const { auth } = initializeFirebase();

// This is a simplified, insecure, and client-side-only way to simulate
// custom claims for different user roles. In a real application, custom
// tokens should be minted by a secure backend server.
// Do NOT use this approach in production.
const SIMULATED_TOKENS = {
    // This token has been updated to use the provided email.
    super_admin: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOiJzdXBlcmFkbWluLXVzZXIiLCJlbWFpbCI6Impnb21lekBnb2xkdGVjaHB0eS5jb20iLCJuYW1lIjoiSm9zZSBHw7NtZXoiLCJyb2xlIjoic3VwZXJhZG1pbiIsImlhdCI6MTcxMDAwMDAwMH0.3-aKdmx2u9p-4Z-o_rQ-zX-oY-vX_wE-zX-yZ-qX_yQ",
    company_admin: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOiJjb21wYW55YWRtaW4tdXNlciIsImVtYWlsIjoic2FtYW50aGEubWlsbGVyQGlubm92YXRlaW5jLmNvbSIsIm5hbWUiOiJTYW1hbnRoYSBNaWxsZXIiLCJyb2xlIjoiY29tcGFueV9hZG1pbiIsImNvbXBhbnlJZCI6ImNvbXAtMSIsImlhdCI6MTcwOTg0NjQwMH0.7oJ8i_oD-5e_Z-a_3n_J_pX-D_1g_F-A_yB_C-E_2jI",
};

// Simplified sign-in for a company admin (still simulated)
export const signInWithCompanyAdmin = async () => {
    try {
        await signInAnonymously(auth);
    } catch (error) {
        console.error("Company Admin sign-in error:", error);
    }
};

/**
 * Signs in or creates a super admin user.
 * It attempts to sign in with the provided credentials. If that fails (likely
 * because the user doesn't exist), it then attempts to create the user.
 */
export const signInWithSuperAdmin = async (email: string, password: string) => {
    try {
        // Attempt to sign in the user first
        await signInWithEmailAndPassword(auth, email, password);
        console.log("Super Admin signed in successfully.");
    } catch (signInError: any) {
        // If sign-in fails, it might be because the user doesn't exist.
        // Let's try creating a new user.
        if (signInError.code === AuthErrorCodes.INVALID_CREDENTIAL || signInError.code === 'auth/user-not-found') {
            console.log("Sign-in failed, attempting to create a new Super Admin user...");
            try {
                await createUserWithEmailAndPassword(auth, email, password);
                console.log("Super Admin user created and signed in successfully.");
            } catch (creationError: any) {
                // If creation also fails, it's likely because the user already exists
                // (e.g., race condition or password was wrong in the first place).
                // In this case, we re-throw the original sign-in error as it's more relevant.
                console.error("Error creating Super Admin user, likely because they already exist:", creationError);
                throw signInError;
            }
        } else {
            // Handle other potential sign-in errors (e.g., network issues)
            console.error("Super Admin sign-in error:", signInError);
            throw signInError;
        }
    }
};
