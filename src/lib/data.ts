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
  { label: "ग्राहक", value: "5", icon: "Users", change: "+2" },
  { label: "बिक्री", value: "₹1.2K", icon: "DollarSign", change: "+15%" },
  { label: "लो स्टॉक", value: "3", icon: "Box", change: "-1" },
  { label: "औसत टाइम", value: "2m", icon: "AlarmClock", change: "-10s" },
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
    icon: "CalendarOff",
  },
  {
    message: "UPI मशीन: ऑनलाइन",
    status: "ok",
    icon: "PackageCheck",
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

export const inventoryItems = [
  { id: 1, name: 'चावल (Basmati)', category: 'Grocery', stock: 50, unit: 'kg', price: 120, status: 'In Stock', imageId: 'product-1-image' },
  { id: 2, name: 'आटा (Chakki Fresh)', category: 'Grocery', stock: 100, unit: 'kg', price: 40, status: 'In Stock', imageId: 'product-2-image' },
  { id: 3, name: 'अमूल दूध (Toned)', category: 'Dairy', stock: 8, unit: 'L', price: 55, status: 'In Stock', imageId: 'product-3-image' },
  { id: 4, name: 'ब्रेड (White)', category: 'Dairy', stock: 25, unit: 'packs', price: 40, status: 'In Stock', imageId: 'product-4-image' },
  { id: 5, name: 'दाल (Toor)', category: 'Grocery', stock: 30, unit: 'kg', price: 150, status: 'In Stock', imageId: 'product-5-image' },
  { id: 6, name: 'Coca-Cola', category: 'Beverages', stock: 40, unit: 'bottles', price: 40, status: 'In Stock', imageId: 'product-6-image' },
  { id: 7, name: 'Lays Chips (Classic)', category: 'Snacks', stock: 50, unit: 'packs', price: 20, status: 'In Stock', imageId: 'product-7-image' },
  { id: 8, name: 'पार्ले-जी', category: 'Snacks', stock: 12, unit: 'packs', price: 5, status: 'In Stock', imageId: 'product-8-image' },
  { id: 9, name: 'लाइफबॉय साबुन', category: 'Personal Care', stock: 35, unit: 'pcs', price: 28, status: 'In Stock', imageId: 'product-9-image' },
  { id: 10, name: 'हल्दी पाउडर', category: 'Spices', stock: 15, unit: 'kg', price: 200, status: 'In Stock', imageId: 'product-10-image' },
  { id: 11, name: 'नमक (Tata Salt)', category: 'Grocery', stock: 0, unit: 'kg', price: 20, status: 'Out of Stock', imageId: 'product-11-image' },
];

export const customers = [
  { id: 1, name: 'अमित शर्मा', phone: '+91 98765 43210', segment: 'VIP', avatarId: 'customer-1-avatar' },
  { id: 2, name: 'राजेश कुमार', phone: '+91 91234 56789', segment: 'Regular', avatarId: 'customer-2-avatar' },
  { id: 3, name: 'सुनीता देवी', phone: '+91 99887 76655', segment: 'Regular', avatarId: 'customer-3-avatar' },
  { id: 4, name: 'विक्रम सिंह', phone: '+91 88776 65544', segment: 'Occasional', avatarId: 'customer-4-avatar' },
  { id: 5, name: 'पूजा मेहता', phone: '+91 77665 54433', segment: 'VIP', avatarId: 'customer-5-avatar' },
];
