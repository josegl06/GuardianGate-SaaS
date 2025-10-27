
"use client";

import { useUser } from "@/firebase";
import { useRouter, usePathname } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import {
  LayoutDashboard,
  Users,
  Truck,
  UserCheck,
  CalendarClock,
  KeyRound,
  FileText,
} from "lucide-react";
import { Icons } from "@/components/icons";
import { UserNav } from "@/components/user-nav";

const companyNav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/employees", label: "Employees", icon: Users },
  { href: "/trucks", label: "Trucks", icon: Truck },
  { href: "/drivers", label: "Drivers", icon: UserCheck },
  { href: "/visitors", label: "Visitors", icon: CalendarClock },
  { href: "/permissions", label: "Exit Permissions", icon: KeyRound },
  { href: "/reports", label: "Reports", icon: FileText },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading, customClaims } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push(`/login?from=${pathname}`);
    } else if (!isUserLoading && user && customClaims?.role === "superadmin") {
      router.push("/admin/dashboard");
    }
  }, [user, isUserLoading, router, pathname, customClaims]);

  if (isUserLoading || !user) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-background">
        <Icons.logo className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <SidebarProvider>
      <div className="flex">
        <Sidebar
          variant="sidebar"
          collapsible="icon"
          className="border-r border-sidebar-border"
        >
          <SidebarHeader className="p-4">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 font-headline text-xl font-semibold"
            >
              <Icons.logo className="h-8 w-8 text-sidebar-primary" />
              <span className="duration-200 group-data-[collapsible=icon]:opacity-0">
                GuardianGate
              </span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarMenu>
              {companyNav.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarContent>
          <SidebarFooter className="p-4">
            <div className="duration-200 group-data-[collapsible=icon]:opacity-0">
              <UserNav />
            </div>
            <div className="hidden items-center justify-center group-data-[collapsible=icon]:flex">
               <UserNav />
            </div>
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="flex h-screen flex-col">
           <header className="flex h-14 shrink-0 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
              <div className="md:hidden">
                <SidebarTrigger />
              </div>
              <div className="flex-1">
                <h1 className="text-lg font-semibold md:text-xl font-headline">Innovate Inc.</h1>
              </div>
              <div className="hidden md:block">
                <UserNav />
              </div>
           </header>
          <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
