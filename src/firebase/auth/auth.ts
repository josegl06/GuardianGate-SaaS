'use client';
import { initializeFirebase } from "..";
import { signInWithCustomToken } from "firebase/auth";

const { auth } = initializeFirebase();

// This is a simplified, insecure, and client-side-only way to simulate
// custom claims for different user roles. In a real application, custom
// tokens should be minted by a secure backend server.
// Do NOT use this approach in production.
const SIMULATED_TOKENS = {
    superadmin: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOiJzdXBlcmFkbWluLWpnb21leiIsImVtYWlsIjoiandvbWV6QGdvbGR0ZWNocHR5LmNvbSIsIm5hbWUiOiJKb3NlIEfDs21leiIsInJvbGUiOiJzdXBlcmFkbWluIiwiaWF0IjoxNzE5MjY0MDAwfQ.P1S7L5s7oZ-v9y_w9Zz_Q-y_x_w8z_X-A_C_b_E-1jA",
    company_admin: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1aWQiOiJjb21wYW55YWRtaW4tdXNlciIsImVtYWlsIjoic2FtYW50aGEubWlsbGVyQGlubm92YXRlaW5jLmNvbSIsIm5hbWUiOiJTYW1hbnRoYSBNaWxsZXIiLCJyb2xlIjoiY29tcGFueV9hZG1pbiIsImNvbXBhbnlJZCI6ImNvbXAtMSIsImlhdCI6MTcwOTg0NjQwMH0.7oJ8i_oD-5e_Z-a_3n_J_pX-D_1g_F-A_yB_C-E_2jI",
};

// Simplified sign-in for a company admin
export const signInWithCompanyAdmin = async () => {
    try {
        await signInWithCustomToken(auth, SIMULATED_TOKENS.company_admin);
    } catch (error) {
        console.error("Company Admin sign-in error:", error);
    }
};

// Simplified sign-in for a super admin
export const signInWithSuperAdmin = async () => {
    try {
        await signInWithCustomToken(auth, SIMULATED_TOKENS.superadmin);
    } catch (error) {
        console.error("Super Admin sign-in error:", error);
    }
};

// To generate a new token for testing:
// 1. Go to jwt.io
// 2. Set the algorithm to HS256.
// 3. Paste the following into the payload, modifying as needed:
//    {
//      "uid": "some-unique-id",
//      "email": "user@example.com",
//      "name": "Test User",
//      "role": "superadmin", // or "company_admin"
//      "companyId": "comp-x", // only for company_admin
//      "iat": 1709846400 // or any other timestamp
//    }
// 4. In the "Verify Signature" section, use a secret. For this simulation, the
//    secret doesn't matter, but in a real app, it would be your project's secret key.
//    You can just type 'secret' for now.
// 5. Copy the resulting token.
