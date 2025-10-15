import { AppSidebar } from "@/app/dashboard/_components/sidebar";
import { SidebarProvider } from "@/components/ui/sidebar";

export default function DashboardLayout({
  children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="flex-1">
                {children}
            </main>
        </SidebarProvider>
    );
}