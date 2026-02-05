export const dashboardMetrics = {
  sales: {
    value: '₹18,250',
    change: '+15% कल से',
    changeType: 'increase' as 'increase' | 'decrease' | 'neutral',
  },
  traffic: {
    value: '142',
    change: '+8% कल से',
    changeType: 'increase' as 'increase' | 'decrease' | 'neutral',
  },
  rating: {
    value: '4.8/5',
    change: '95% पॉजिटिव',
    changeType: 'neutral' as 'increase' | 'decrease' | 'neutral',
  },
  orders: {
    value: '45',
    change: '+12% पिछले सप्ताह',
    changeType: 'increase' as 'increase' | 'decrease' | 'neutral',
  },
  revenue: {
    value: '₹1,24,500',
    change: '+18% पिछले माह',
    changeType: 'increase' as 'increase' | 'decrease' | 'neutral',
  },
  profit: {
    value: '24.5%',
    change: '+2.3% कल से',
    changeType: 'increase' as 'increase' | 'decrease' | 'neutral',
  },
};

export const todaysAlerts = [
  { type: 'warning', message: 'दूध स्टॉक: 5L बचा' },
  { type: 'warning', message: 'ब्रेड एक्सपायरी: कल' },
  { type: 'ok', message: 'UPI मशीन: ऑनलाइन' },
  { type: 'warning', message: 'AC टेम्प: 24°C (हाई)' },
];

export const realTimeSalesData = [
  { time: '8AM', sales: 2000 },
  { time: '9AM', sales: 1800 },
  { time: '10AM', sales: 2800 },
  { time: '11AM', sales: 2200 },
  { time: '12PM', sales: 3000 },
  { time: '1PM', sales: 2400 },
  { time: '2PM', sales: 2600 },
  { time: '3PM', sales: 2100 },
  { time: '4PM', sales: 2900 },
  { time: '5PM', sales: 2500 },
  { time: '6PM', sales: 3200 },
  { time: '7PM', sales: 3100 },
  { time: '8PM', sales: 2850 },
];


export const inventoryItems = [
  { id: 1, name: 'चावल (Basmati)', category: 'Grocery', stock: 50, unit: 'kg', price: 120, imageId: 'product-1-image' },
  { id: 2, name: 'आटा (Chakki Fresh)', category: 'Grocery', stock: 100, unit: 'kg', price: 40, imageId: 'product-2-image' },
  { id: 3, name: 'अमूल दूध (Toned)', category: 'Dairy', stock: 8, unit: 'L', price: 55, imageId: 'product-3-image' },
  { id: 4, name: 'ब्रेड (White)', category: 'Dairy', stock: 25, unit: 'packs', price: 40, imageId: 'product-4-image' },
  { id: 5, name: 'दाल (Toor)', category: 'Grocery', stock: 30, unit: 'kg', price: 150, imageId: 'product-5-image' },
  { id: 6, name: 'Coca-Cola', category: 'Beverages', stock: 40, unit: 'bottles', price: 40, imageId: 'product-6-image' },
  { id: 7, name: 'Lays Chips (Classic)', category: 'Snacks', stock: 50, unit: 'packs', price: 20, imageId: 'product-7-image' },
  { id: 8, name: 'पार्ले-जी', category: 'Snacks', stock: 12, unit: 'packs', price: 5, imageId: 'product-8-image' },
  { id: 9, name: 'लाइफबॉय साबुन', category: 'Personal Care', stock: 35, unit: 'pcs', price: 28, imageId: 'product-9-image' },
  { id: 10, name: 'हल्दी पाउडर', category: 'Spices', stock: 15, unit: 'kg', price: 200, imageId: 'product-10-image' },
  { id: 11, name: 'नमक (Tata Salt)', category: 'Grocery', stock: 0, unit: 'kg', price: 20, imageId: 'product-11-image' },
];

export const customers = [
  { id: 0, name: 'वॉक-इन ग्राहक', phone: '', segment: 'Regular', avatarId: ''},
  { id: 1, name: 'अमित शर्मा', phone: '+91 98765 43210', segment: 'VIP', avatarId: 'customer-1-avatar' },
  { id: 2, name: 'राजेश कुमार', phone: '+91 91234 56789', segment: 'Regular', avatarId: 'customer-2-avatar' },
  { id: 3, name: 'सुनीता देवी', phone: '+91 99887 76655', segment: 'Regular', avatarId: 'customer-3-avatar' },
  { id: 4, name: 'विक्रम सिंह', phone: '+91 88776 65544', segment: 'Occasional', avatarId: 'customer-4-avatar' },
  { id: 5, name: 'पूजा मेहता', phone: '+91 77665 54433', segment: 'VIP', avatarId: 'customer-5-avatar' },
];

export const topSellers = [
    { name: 'चावल', sold: '15kg', revenue: '₹1200', icon: 'Rice' },
    { name: 'दूध', sold: '20L', revenue: '₹1000', icon: 'Milk' },
    { name: 'ब्रेड', sold: '10 पैक', revenue: '₹300', icon: 'Bread' },
    { name: 'बिस्कुट', sold: '25 पैक', revenue: '₹500', icon: 'Snacks' },
];

export const todaysMission = [
    { time: '8 बजे तक', task: 'दूध डिलीवरी' },
    { time: '10 AM', task: 'नया स्टॉक आना' },
    { time: '12 PM', task: 'लंच टाइम रश' },
    { time: '6 PM', task: 'इवनिंग पीक' },
    { time: '8 PM', task: 'डेली क्लोजिंग' },
];

export const realTimeMetrics = {
    customers: { value: 5, label: 'ग्राहक' },
    sales: { value: '₹1.2K', label: 'बिक्री' },
    lowStock: { value: 3, label: 'लो स्टॉक', change: 'decrease' },
    avgTime: { value: '2m', label: 'औसत टाइम' }
};

export const todaysTopSellers = [
    { rank: 1, name: 'चावल', sales: '15kg (₹1200)' },
    { rank: 2, name: 'दूध', sales: '20L (₹1000)' },
    { rank: 3, name: 'ब्रेड', sales: '10 पैक (₹300)' },
    { rank: 4, name: 'बिस्कुट', sales: '25 पैक (₹500)' },
];
