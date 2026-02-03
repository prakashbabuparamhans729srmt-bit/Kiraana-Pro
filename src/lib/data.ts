import type { LucideIcon } from "lucide-react";
import { Activity, AlarmClock, Box, CalendarOff, PackageCheck, Truck, Users } from "lucide-react";

export const todaysMissions = [
  { time: "8 बजे तक", task: "दूध डिलीवरी", completed: true },
  { time: "10 AM", task: "नया स्टॉक आना", completed: true },
  { time: "12 PM", task: "लंच टाइम रश", completed: false },
  { time: "6 PM", task: "इवनिंग पीक", completed: false },
  { time: "8 PM", task: "डेली क्लोजिंग", completed: false },
];

export const storeMetrics = [
  { label: "ग्राहक", value: "5", icon: Users, change: "+2" },
  { label: "बिक्री", value: "₹1.2K", icon: "DollarSign", change: "+15%" },
  { label: "लो स्टॉक", value: "3", icon: Box, change: "-1" },
  { label: "औसत टाइम", value: "2m", icon: AlarmClock, change: "-10s" },
];

export const liveAlerts = [
  {
    message: "दूध स्टॉक: 5L बचा",
    status: "warning",
    icon: "Milk",
  },
  {
    message: "ब्रेड एक्सपायरी: कल",
    status: "critical",
    icon: CalendarOff,
  },
  {
    message: "UPI मशीन: ऑनलाइन",
    status: "ok",
    icon: PackageCheck,
  },
  {
    message: "AC टेम्प: 24°C (हाई)",
    status: "warning",
    icon: "Thermometer",
  },
];

export const topSellers = [
    { name: 'चावल', sold: '15kg', revenue: '₹1200', icon: 'Rice' },
    { name: 'दूध', sold: '20L', revenue: '₹1000', icon: 'Milk' },
    { name: 'ब्रेड', sold: '10 पैक', revenue: '₹300', icon: 'Bread' },
    { name: 'बिस्कुट', sold: '25 पैक', revenue: '₹500', icon: 'Snacks' },
];

export const navItems = [
    { href: "/dashboard", icon: "Home", label: "कमांड सेंटर" },
    { href: "/inventory", icon: "Box", label: "इन्वेंटरी" },
    { href: "/billing", icon: "Zap", label: "क्विक बिल" },
    { href: "/orders", icon: "ShoppingCart", label: "ऑर्डर मैनेज" },
    { href: "/profile", icon: "User", label: "प्रोफाइल" },
];

export const systemHealth = [
    { name: "UPI Payments", status: "ok", message: "ऑनलाइन" },
    { name: "AI Assistant", status: "ok", message: "तैयार" },
    { name: "Inventory Sync", status: "warning", message: "5 मिनट पहले" },
    { name: "Database", status: "ok", message: "कनेक्टेड" },
    { name: "Alerts System", status: "ok", message: "एक्टिव" },
  ];
