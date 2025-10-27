'use client';
import { initializeFirebase } from "..";
import { signInWithCustomToken, signInWithEmailAndPassword, createUserWithEmailAndPassword, AuthErrorCodes } from "firebase/auth";

const { auth } = initializeFirebase();

// This is a simplified, insecure, and client-side-only way to simulate
// custom claims for different user roles. In a real application, custom
// tokens should be minted by a secure backend server.
// Do NOT use this approach in production.
const SIMULATED_TOKENS = {
    company_admin: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOiJjb21wYW55YWRtaW4tdXNlciIsImVtYWlsIjoic2FtYW50aGEubWlsbGVyQGlubm92YXRlaW5jLmNvbSIsIm5hbWUiOiJTYW1hbnRoYSBNaWxsZXIiLCJyb2xlIjoiY29tcGFueV9hZG1pbiIsImNvbXBhbnlJZCI6ImNvbXAtMSIsImlhdCI6MTcwOTg0NjQwMH0.7oJ8i_oD-5e_Z-a_3n_J_pX-D_1g_F-A_yB_C-E_2jI",
};

// Simplified sign-in for a company admin (still simulated)
export const signInWithCompanyAdmin = async () => {
    try {
        await signInWithCustomToken(auth, SIMULATED_TOKENS.company_admin);
    } catch (error) {
        console.error("Company Admin sign-in error:", error);
    }
};

/**
 * Signs in or creates a super admin user.
 * It attempts to sign in with a predefined email and password.
 * If the user doesn't exist, it creates the user with the same credentials.
 * NOTE: This flow does not set custom claims. Custom claims must be set
 * from a secure backend environment (e.g., a Cloud Function).
 */
export const signInWithSuperAdmin = async () => {
    const email = "jgomez@goldtechpty.com";
    const password = "password123"; // A default password for development

    try {
        // Attempt to sign in the user
        await signInWithEmailAndPassword(auth, email, password);
        console.log("Super Admin signed in successfully.");
    } catch (error: any) {
        // If the user does not exist, create them
        if (error.code === AuthErrorCodes.USER_DELETED) { // user-not-found in older SDKs
            console.log("Super Admin user not found, creating a new one...");
            try {
                await createUserWithEmailAndPassword(auth, email, password);
                console.log("Super Admin user created and signed in successfully.");
            } catch (creationError) {
                console.error("Error creating Super Admin user:", creationError);
            }
        } else if (error.code === AuthErrorCodes.INVALID_PASSWORD) { // wrong-password
            console.error("Super Admin sign-in error: Invalid password.");
        }
        else {
            // Handle other potential errors
            console.error("Super Admin sign-in error:", error);
        }
    }
};
