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
    ShoppingCart,
    Users,
    Bot,
    BarChart,
    Store,
    Settings,
    Zap,
    Truck,
    Bike,
    Landmark,
    GitFork,
} from "lucide-react";
import AppLogo from "./AppLogo";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarSeparator } from "@/components/ui/sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";


const primaryNavItems = [
    { href: "/dashboard", icon: Home, label: "कमांड सेंटर" },
    { href: "/billing", icon: Zap, label: "क्विक बिल" },
    { href: "/inventory", icon: Box, label: "इन्वेंटरी" },
    { href: "/orders", icon: ShoppingCart, label: "ऑर्डर मैनेज" },
];

const secondaryNavItems = [
    { href: "/analytics", icon: BarChart, label: "एनालिटिक्स" },
    { href: "/customers", icon: Users, label: "ग्राहक" },
    { href: "/marketplace", icon: Store, label: "मार्केटप्लेस" },
    { href: "/communication", icon: Bot, label: "कम्युनिकेशन" },
    { href: "/suppliers", icon: Truck, label: "सप्लायर्स"},
    { href: "/delivery", icon: Bike, label: "डिलीवरी"},
    { href: "/finance", icon: Landmark, label: "फाइनेंस"},
    { href: "/multi-store", icon: GitFork, label: "मल्टी-स्टोर"},
    { href: "/profile", icon: Settings, label: "सेटिंग्स" },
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
              {primaryNavItems.map((item, index) => (
                  <SidebarMenuItem key={item.href}>
                     <SidebarMenuButton
                       asChild
                       isActive={index === 0 ? pathname === item.href : pathname.startsWith(item.href)}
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
              <SidebarSeparator/>
              {secondaryNavItems.map((item) => (
                  <SidebarMenuItem key={item.href}>
                     <SidebarMenuButton
                       asChild
                       isActive={pathname.startsWith(item.href)}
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
