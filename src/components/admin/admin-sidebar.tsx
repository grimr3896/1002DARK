'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Briefcase, LayoutDashboard, PanelLeft } from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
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
    return pathname.startsWith(path);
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
      </Sidebar>
    </>
  );
}
