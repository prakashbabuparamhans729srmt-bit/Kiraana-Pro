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
    User,
    Bot,
    BarChart,
    Store,
    Users,
    Settings,
    Zap,
} from "lucide-react";
import AppLogo from "./AppLogo";
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuItem, SidebarMenuButton, SidebarSeparator } from "@/components/ui/sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";


const primaryNavItems = [
    { href: "/dashboard", icon: Home, label: "कमांड सेंटर" },
    { href: "/inventory", icon: Box, label: "इन्वेंटरी" },
    { href: "/billing", icon: Zap, label: "क्विक बिल" },
    { href: "/orders", icon: ShoppingCart, label: "ऑर्डर मैनेज" },
    { href: "/profile", icon: User, label: "प्रोफाइल" },
];

const secondaryNavItems = [
    { href: "/analytics", icon: BarChart, label: "एनालिटिक्स" },
    { href: "/customers", icon: Users, label: "ग्राहक" },
    { href: "/marketplace", icon: Store, label: "मार्केटप्लेस" },
    { href: "/communication", icon: Bot, label: "कम्युनिकेशन" },
    { href: "/suppliers", icon: User, label: "सप्लायर्स"},
    { href: "/delivery", icon: User, label: "डिलीवरी"},
    { href: "/finance", icon: User, label: "फाइनेंस"},
    { href: "/multi-store", icon: User, label: "मल्टी-स्टोर"},
    { href: "/settings", icon: Settings, label: "सेटिंग्स" },
];

const AppSidebar = () => {
  const pathname = usePathname();
  const userAvatar = PlaceHolderImages.find(img => img.id === 'sidebar-user-avatar');

  // A temporary solution to keep all pages accessible
  const allNavItems = [
    { href: "/dashboard", icon: Home, label: "कमांड सेंटर" },
    { href: "/billing", icon: Zap, label: "बिलिंग" },
    { href: "/orders", icon: ShoppingCart, label: "ऑर्डर" },
    { href: "/inventory", icon: Box, label: "इन्वेंटरी" },
    { href: "/customers", icon: Users, label: "ग्राहक" },
    { href: "/suppliers", icon: Users, label: "सप्लायर्स" },
    { href: "/delivery", icon: Users, label: "डिलीवरी" },
    { href: "/analytics", icon: BarChart, label: "एनालिटिक्स" },
    { href: "/finance", icon: BarChart, label: "फाइनेंस" },
    { href: "/communication", icon: Bot, label: "कम्युनिकेशन" },
    { href: "/marketplace", icon: Store, label: "मार्केटप्लेस" },
    { href: "/multi-store", icon: Store, label: "मल्टी-स्टोर" },
    { href: "/profile", icon: Settings, label: "सेटिंग्स" },
  ]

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
              {allNavItems.map((item) => (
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
