'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { 
    inventoryItems as initialInventory, 
    customers as initialCustomers, 
    suppliers as initialSuppliers,
    deliveryBoys
} from '@/lib/data';
import { useToast } from '@/hooks/use-toast';

// Types
export type InventoryItem = typeof initialInventory[0];
export type Customer = typeof initialCustomers[0];
export type Supplier = typeof initialSuppliers[0];

export type OrderItem = {
    id: number;
    name: string;
    price: number;
    quantity: number;
    imageId: string;
};

export type Order = {
    id: string;
    customer: Customer;
    items: OrderItem[];
    subtotal: number;
    discount: number;
    total: number;
    date: Date;
    status: 'Completed' | 'Pending' | 'Cancelled';
};

export type Delivery = {
    orderId: string;
    customerName: string;
    customerPhone: string;
    address: string;
    status: 'Pending' | 'Out for Delivery' | 'Delivered';
    deliveryBoy: string | null;
};

// Context Type
interface AppContextType {
    inventory: InventoryItem[];
    customers: Customer[];
    suppliers: Supplier[];
    orders: Order[];
    deliveries: Delivery[];
    addProduct: (product: Omit<InventoryItem, 'id' | 'imageId'>) => void;
    addCustomer: (customer: Omit<Customer, 'id' | 'avatarId'>) => void;
    addSupplier: (supplier: Omit<Supplier, 'id' | 'lastOrder'>) => void;
    addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => void;
    updateInventoryStock: (productId: number, quantitySold: number) => void;
    getProductById: (id: number) => InventoryItem | undefined;
}

// Create Context
const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider Component
export const AppProvider = ({ children }: { children: ReactNode }) => {
    const { toast } = useToast();
    const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
    const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
    const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
    const [orders, setOrders] = useState<Order[]>([]);
    const [deliveries, setDeliveries] = useState<Delivery[]>([]);

    const addProduct = (product: Omit<InventoryItem, 'id' | 'imageId'>) => {
        const newProduct: InventoryItem = {
            id: inventory.reduce((maxId, item) => Math.max(item.id, maxId), 0) + 1,
            ...product,
            imageId: `product-${inventory.length + 1}-image`,
        };
        setInventory(prev => [...prev, newProduct]);
        toast({
            title: 'प्रोडक्ट जोड़ा गया!',
            description: `${newProduct.name} को आपकी इन्वेंटरी में जोड़ दिया गया है।`,
        });
    };

    const addCustomer = (customer: Omit<Customer, 'id' | 'avatarId'>) => {
        const newCustomer: Customer = {
            id: customers.reduce((maxId, item) => Math.max(item.id, maxId), 0) + 1,
            ...customer,
            avatarId: `customer-${customers.length}-avatar`,
        };
        setCustomers(prev => [...prev, newCustomer]);
        toast({
            title: 'ग्राहक जोड़ा गया!',
            description: `${newCustomer.name} को आपकी सूची में जोड़ दिया गया है।`,
        });
    };

    const addSupplier = (supplier: Omit<Supplier, 'id' | 'lastOrder'>) => {
        const newSupplier: Supplier = {
            id: suppliers.reduce((maxId, item) => Math.max(item.id, maxId), 0) + 1,
            ...supplier,
            lastOrder: new Date().toISOString().split('T')[0],
        };
        setSuppliers(prev => [...prev, newSupplier]);
        toast({
            title: 'सप्लायर जोड़ा गया!',
            description: `${newSupplier.name} को आपकी सूची में जोड़ दिया गया है।`,
        });
    };

    const addOrder = (order: Omit<Order, 'id' | 'date' | 'status'>) => {
        const newOrder: Order = {
            id: `ORD-${Date.now()}`,
            ...order,
            date: new Date(),
            status: 'Completed',
        };
        setOrders(prev => [newOrder, ...prev]);
        
        // If customer is not walk-in, create a delivery task
        if (order.customer.id !== 0) {
            const randomBoy = deliveryBoys[Math.floor(Math.random() * deliveryBoys.length)];
            const newDelivery: Delivery = {
                orderId: newOrder.id,
                customerName: order.customer.name,
                customerPhone: order.customer.phone,
                address: '123, मॉडल टाउन, दिल्ली', // Placeholder address
                status: 'Pending',
                deliveryBoy: randomBoy.name
            };
            setDeliveries(prev => [newDelivery, ...prev]);
            toast({
                title: 'नई डिलीवरी शेड्यूल हुई!',
                description: `${order.customer.name} के लिए एक नई डिलीवरी शेड्यूल की गई है।`,
            });
        }
    };
    
    const updateInventoryStock = (productId: number, quantitySold: number) => {
        setInventory(prevInventory => 
            prevInventory.map(item =>
                item.id === productId 
                    ? { ...item, stock: item.stock - quantitySold } 
                    : item
            )
        );
    };

    const getProductById = (id: number) => {
        return inventory.find(p => p.id === id);
    }

    return (
        <AppContext.Provider value={{ inventory, customers, suppliers, orders, deliveries, addProduct, addCustomer, addSupplier, addOrder, updateInventoryStock, getProductById }}>
            {children}
        </AppContext.Provider>
    );
};

// Hook to use AppContext
export const useAppContext = () => {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
