'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { 
    inventoryItems as initialInventory, 
    customers as initialCustomers, 
    suppliers as initialSuppliers,
    deliveryBoys
} from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { kiranaAssistant } from '@/ai/flows/kirana-assistant';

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

export type Message = {
  id: number;
  sender: 'bot' | 'user';
  text: string;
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
    messages: Message[];
    inputValue: string;
    loading: boolean;
    setInputValue: React.Dispatch<React.SetStateAction<string>>;
    sendMessage: (text: string) => Promise<void>;
    currentUser: Customer | null;
    isAuthLoading: boolean;
    login: (details: { name: string; phone: string; state: string; }) => void;
    logout: () => void;
}

// Create Context
const AppContext = createContext<AppContextType | undefined>(undefined);

const initialMessages: Message[] = [
  {
    id: 1,
    sender: 'bot',
    text: 'नमस्ते! मैं आपका AI असिस्टेंट हूँ। मैं आपकी क्या मदद कर सकता हूँ?',
  },
];


// Provider Component
export const AppProvider = ({ children }: { children: ReactNode }) => {
    const { toast } = useToast();
    const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
    const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
    const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
    const [orders, setOrders] = useState<Order[]>([]);
    const [deliveries, setDeliveries] = useState<Delivery[]>([]);
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [inputValue, setInputValue] = useState('');
    const [loading, setLoading] = useState(false);
    const [currentUser, setCurrentUser] = useState<Customer | null>(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    useEffect(() => {
        try {
            const storedUser = localStorage.getItem('kiraana-user');
            if (storedUser) {
                setCurrentUser(JSON.parse(storedUser));
            }
        } catch (error) {
            console.error("Failed to parse user from localStorage", error);
            localStorage.removeItem('kiraana-user');
        } finally {
            setIsAuthLoading(false);
        }
    }, []);

    const login = (details: { name: string; phone: string; state: string; }) => {
        let existingCustomer = customers.find(c => c.phone === details.phone);
        let userToLogin: Customer;

        if (existingCustomer) {
            userToLogin = existingCustomer;
            toast({
                title: `वापसी पर स्वागत है, ${userToLogin.name}!`,
            });
        } else {
            const newCustomer: Customer = {
                id: customers.length > 0 ? Math.max(...customers.map(c => c.id)) + 1 : 1,
                name: details.name,
                phone: details.phone,
                segment: 'Regular',
                avatarId: `customer-${customers.length + 1}-avatar`,
            };
            setCustomers(prev => [...prev, newCustomer]);
            userToLogin = newCustomer;
            toast({
                title: 'नया ग्राहक पंजीकृत!',
                description: `स्वागत है, ${userToLogin.name}!`,
            });
        }
        
        localStorage.setItem('kiraana-user', JSON.stringify(userToLogin));
        setCurrentUser(userToLogin);
    };

    const logout = () => {
        localStorage.removeItem('kiraana-user');
        setCurrentUser(null);
    };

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
                    ? { ...item, stock: Math.max(0, item.stock - quantitySold) } 
                    : item
            )
        );
    };

    const getProductById = (id: number) => {
        return inventory.find(p => p.id === id);
    }
    
    const sendMessage = async (text: string) => {
        if (!text.trim() || loading) return;

        const userMessage: Message = {
        id: Date.now(),
        sender: 'user',
        text: text,
        };
        
        const updatedMessages = [...messages, userMessage];
        setMessages(updatedMessages);
        setInputValue('');
        setLoading(true);

        try {
        const chatHistory = updatedMessages.slice(1).map(msg => ({
            role: msg.sender === 'bot' ? ('model' as const) : ('user' as const),
            content: msg.text,
        }));

        const result = await kiranaAssistant({
            query: userMessage.text,
            chatHistory: chatHistory,
        });

        if (result.response) {
            const botMessage: Message = {
            id: Date.now() + 1,
            sender: 'bot',
            text: result.response,
            };
            setMessages(prev => [...prev, botMessage]);
        } else {
            throw new Error('AI ने कोई जवाब नहीं दिया।');
        }
        } catch (error) {
        console.error(error);
        const errorMessage: Message = {
            id: Date.now() + 1,
            sender: 'bot',
            text: 'माफ़ कीजिए, कुछ गड़बड़ हो गई। कृपया बाद में प्रयास करें।',
        };
        setMessages(prev => [...prev, errorMessage]);
        } finally {
        setLoading(false);
        }
    };


    return (
        <AppContext.Provider value={{ 
            inventory, customers, suppliers, orders, deliveries, addProduct, addCustomer, addSupplier, addOrder, updateInventoryStock, getProductById, messages, inputValue, loading, setInputValue, sendMessage,
            currentUser, isAuthLoading, login, logout
        }}>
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
