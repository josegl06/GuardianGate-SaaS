"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { Shield, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useUser } from "@/firebase";
import { Icons } from "@/components/icons";
import { signInWithSuperAdmin } from "@/firebase/auth/auth";

export default function SuperAdminLoginPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    if (!isUserLoading && user) {
      const from = searchParams.get("from");
      if (from) {
        router.push(from);
      } else {
        router.push("/admin/dashboard");
      }
    }
  }, [user, isUserLoading, router, searchParams]);

  if (isUserLoading || user) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Icons.logo className="h-12 w-12 animate-pulse text-primary" />
          <p className="text-muted-foreground">Loading your session...</p>
        </div>
      </div>
    );
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-secondary/40 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-2xl">
          <CardHeader className="items-center text-center">
            <div className="rounded-full bg-primary p-4 text-primary-foreground">
              <Icons.logo className="h-10 w-10" />
            </div>
            <CardTitle className="mt-4 text-3xl">GuardianGate</CardTitle>
            <p className="text-muted-foreground">Super Admin Portal</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={signInWithSuperAdmin}
              className="w-full justify-between"
              size="lg"
            >
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5" />
                Sign in as Super Admin
              </div>
              <ChevronRight className="h-5 w-5" />
            </Button>
          </CardContent>
        </Card>
        <p className="mt-6 text-center text-xs text-muted-foreground">
          This is a simulated login. No credentials required.
        </p>
      </div>
    </main>
  );
}
