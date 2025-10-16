import { AppSidebar } from "@/app/dashboard/_components/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <Suspense fallback={<div>Loading...</div>}>
                <AppSidebar />
                <main className="flex-1">
                    {children}
                </main>
            </Suspense>
        </SidebarProvider>
    );
}