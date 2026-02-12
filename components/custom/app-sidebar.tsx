"use client"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";
import Link from "next/link";
import { NotebookPen, Plus, Settings } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function AppSidebar() {
  const pathname = usePathname();
  const NAV_LINKS=[
    {
      title: "المدونات",
      href: "/dashboard",
      icon: NotebookPen,
    },
    {
      title: "إضافة مدونة",
      href: "/dashboard/add-blog",
      icon: Plus,
    },
    {
      title: "إعدادات المدونة",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ]
  return (
    <Sidebar className="bg-main">
      <SidebarHeader className="bg-main py-4">
        <Link
          href="/dashboard"
          className="flex items-center justify-center bg-white p-4 rounded-lg"
        >
          <Image src="/logo.svg" alt="Logo" width={100} height={100} />
        </Link>
      </SidebarHeader>
      <SidebarContent className="bg-main px-2">
        {NAV_LINKS.map((link) => (
          <SidebarMenuItem key={link.href} >
            <SidebarMenuButton asChild className="py-6! hover:text-main font-bold">
              <Link href={link.href} className={cn("flex items-center gap-2 text-white text-lg!", pathname === link.href && "bg-white text-main")}>
                <link.icon className="size-5!" />
                <span>{link.title}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}

      </SidebarContent>
      <SidebarFooter className="bg-main">
        <SidebarMenuButton asChild className="py-6! hover:text-main font-bold">
          <Link href="/login" className={cn("flex items-center justify-center gap-2 bg-white text-main ")}>

            <span>تسجيل الخروج</span>
          </Link>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}

export default AppSidebar;
