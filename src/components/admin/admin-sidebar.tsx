'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, LayoutDashboard, LogOut, PanelLeft } from 'lucide-react';
import { logout } from '@/lib/actions';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
} from '@/components/ui/sidebar';
import { Button } from '../ui/button';

function MobileHeader() {
  const { toggleSidebar } = useSidebar();
  return (
    <div className="md:hidden flex items-center justify-between border-b p-2">
       <div className="flex items-center gap-2">
         <Briefcase className="w-6 h-6" />
         <h1 className="font-semibold text-lg font-headline">Admin Panel</h1>
       </div>
       <Button variant="ghost" size="icon" onClick={toggleSidebar}>
         <PanelLeft />
       </Button>
    </div>
  )
}

export function AdminSidebar() {
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <>
      <MobileHeader />
      <Sidebar>
        <SidebarHeader className="border-b">
          <div className="flex items-center gap-2 p-2">
              <Briefcase className="w-6 h-6" />
              <h1 className="font-semibold text-lg font-headline">Admin Panel</h1>
          </div>
        </SidebarHeader>
        <SidebarContent className="flex-grow">
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                isActive={isActive('/admin/dashboard')}
              >
                <Link href="/admin/dashboard">
                  <LayoutDashboard />
                  Dashboard
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="p-2 border-t">
           <form action={logout}>
              <button className="flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50">
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
              </button>
          </form>
        </SidebarFooter>
      </Sidebar>
    </>
  );
}
