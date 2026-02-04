"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import {
    Home,
    Box,
    Zap,
    ShoppingCart,
    User,
    Bot,
    BarChart,
    Truck,
    Bike,
    Landmark,
    Store,
    Users,
} from "lucide-react";
import AppLogo from "./AppLogo";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton } from "@/components/ui/sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const navItems = [
    { href: "/dashboard", icon: Home, label: "कमांड सेंटर" },
    { href: "/inventory", icon: Box, label: "इन्वेंटरी" },
    { href: "/billing", icon: Zap, label: "क्विक बिल" },
    { href: "/orders", icon: ShoppingCart, label: "ऑर्डर मैनेज" },
    { href: "/suppliers", icon: Truck, label: "सप्लायर" },
    { href: "/customers", icon: Users, label: "ग्राहक" },
    { href: "/delivery", icon: Bike, label: "डिलीवरी" },
    { href: "/finance", icon: Landmark, label: "फाइनेंस" },
    { href: "/analytics", icon: BarChart, label: "एनालिटिक्स & AI" },
    { href: "/multi-store", icon: Store, label: "मल्टी-स्टोर" },
    { href: "/ai-assistant", icon: Bot, label: "AI असिस्टेंट" },
    { href: "/profile", icon: User, label: "प्रोफाइल" },
];

const AppSidebar = () => {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find(img => img.id === 'sidebar-user-avatar');

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="group-data-[collapsible=icon]:justify-center">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <AppLogo />
            <span className="font-headline text-xl group-data-[collapsible=icon]:hidden">Kiraana Pro</span>
          </Link>
      </SidebarHeader>
      <SidebarContent>
          <SidebarMenu>
              {navItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                     <SidebarMenuButton
                       asChild
                       isActive={pathname === item.href}
                       tooltip={item.label}
                       className="justify-start"
                     >
                       <Link href={item.href}>
                         <item.icon />
                         <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                       </Link>
                     </SidebarMenuButton>
                  </SidebarMenuItem>
              ))}
          </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
           <div className="flex items-center gap-4">
              <Avatar className="h-10 w-10 border rounded-full">
                  <AvatarImage src={userAvatar?.imageUrl} alt="राजू जी" />
                  <AvatarFallback>RJ</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                  <span className="font-semibold">राजू जी</span>
                  <span className="text-sm text-muted-foreground">राजू किराना</span>
              </div>
          </div>
      </SidebarFooter>
    </Sidebar>
  );
}

export default React.memo(AppSidebar);
