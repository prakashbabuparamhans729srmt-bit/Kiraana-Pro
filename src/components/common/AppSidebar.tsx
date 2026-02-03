"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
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
    Menu,
    Bot,
    BarChart,
    Truck,
    Bike,
    Landmark,
    Store,
    Users,
} from "lucide-react";

import { cn } from "@/lib/utils";
import AppLogo from "./AppLogo";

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

const NavLink = ({ item }: { item: typeof navItems[0] }) => {
  const pathname = usePathname();
  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      className={cn(
        "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
        isActive && "bg-primary/10 text-primary font-semibold"
      )}
    >
      <item.icon className="h-4 w-4" />
      {item.label}
    </Link>
  );
};

const SidebarContent = () => (
    <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <Link href="/" className="flex items-center gap-2 font-semibold">
            <AppLogo />
            <span className="font-headline text-xl">Kiraana Pro</span>
            </Link>
        </div>
        <div className="flex-1">
            <nav className="grid items-start px-2 text-sm font-medium lg:px-4 gap-2">
            {navItems.map((item) => (
                <NavLink key={item.href} item={item} />
            ))}
            </nav>
        </div>
        <div className="mt-auto p-4">
             <div className="flex items-center gap-4">
                <Avatar className="h-10 w-10 border">
                    <AvatarImage src="https://picsum.photos/seed/100/100/100" alt="@shadcn" />
                    <AvatarFallback>RJ</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                    <span className="font-semibold">राजू जी</span>
                    <span className="text-sm text-muted-foreground">राजू किराना</span>
                </div>
            </div>
        </div>
    </div>
);


export default function AppSidebar() {
  return (
    <>
        <div className="hidden border-r bg-card lg:block lg:fixed lg:inset-y-0 lg:z-50 lg:w-72">
            <SidebarContent />
        </div>
        <div className="lg:hidden sticky top-0 bg-background z-40">
             <header className="flex h-14 items-center gap-4 border-b bg-card px-4 lg:h-[60px] lg:px-6">
                <Sheet>
                    <SheetTrigger asChild>
                    <Button
                        variant="outline"
                        size="icon"
                        className="shrink-0 md:hidden"
                    >
                        <Menu className="h-5 w-5" />
                        <span className="sr-only">Toggle navigation menu</span>
                    </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="flex flex-col p-0">
                        <SidebarContent />
                    </SheetContent>
                </Sheet>
                <div className="w-full flex-1">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                        <AppLogo />
                        <span className="font-headline text-lg">Kiraana Pro</span>
                    </Link>
                </div>
            </header>
        </div>
    </>
  );
}
