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
import { useUser, useFirestore, useAuth } from '@/firebase';
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { GoogleAuthProvider, signInWithPopup, signInAnonymously as firebaseSignInAnonymously } from 'firebase/auth';


// Types
export type InventoryItem = typeof initialInventory[0];

export interface AppUser {
    uid: string;
    name: string;
    phone: string | null;
    state: string;
}

export type Customer = Omit<typeof initialCustomers[0], 'id'> & { id: string | number };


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
    currentUser: AppUser | null;
    isAuthLoading: boolean;
    createUserProfile: (uid: string, data: Partial<AppUser>) => Promise<void>;
    signInWithGoogle: () => Promise<void>;
    signInAnonymously: () => Promise<void>;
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
    
    const { user: firebaseUser, isUserLoading: isAuthLoading } = useUser();
    const db = useFirestore();
    const auth = useAuth();

    const [currentUser, setCurrentUser] = useState<AppUser | null>(null);

    const getUserProfile = async (uid: string) => {
        if (!db) return null;
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as Omit<AppUser, 'uid'>;
        } else {
            return null;
        }
    };
    
    const createUserProfile = async (uid: string, data: Partial<AppUser>) => {
        if (!db) return;
        const userRef = doc(db, 'users', uid);
        // Use getDoc to check if the document exists
        const userSnap = await getDoc(userRef);
        if (!userSnap.exists()) {
            const userProfile = {
                name: data.name || 'नया उपयोगकर्ता',
                phone: data.phone || null,
                state: data.state || 'अज्ञात',
                createdAt: serverTimestamp()
            };
            await setDoc(userRef, userProfile);
            setCurrentUser({ uid, ...userProfile });
        }
    };

    useEffect(() => {
        const fetchUserProfile = async () => {
            if (firebaseUser) {
                const userProfile = await getUserProfile(firebaseUser.uid);
                if(userProfile) {
                     setCurrentUser({
                        uid: firebaseUser.uid,
                        name: userProfile.name,
                        phone: userProfile.phone,
                        state: userProfile.state,
                    });
                } else {
                    // If profile doesn't exist, create it from Firebase Auth info
                    await createUserProfile(firebaseUser.uid, {
                        name: firebaseUser.isAnonymous ? 'अतिथि' : firebaseUser.displayName || 'नया उपयोगकर्ता',
                        phone: firebaseUser.phoneNumber || null,
                    });
                }
            } else {
                setCurrentUser(null);
            }
        };

        if (!isAuthLoading) {
            fetchUserProfile();
        }
    }, [firebaseUser, isAuthLoading, db]);

     const signInWithGoogle = async () => {
        if (!auth) throw new Error("Firebase Auth not initialized");
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            // Check if user profile exists, if not, create it
            const userProfile = await getUserProfile(user.uid);
            if (!userProfile) {
                 await createUserProfile(user.uid, {
                    name: user.displayName || 'नया उपयोगकर्ता',
                    phone: user.phoneNumber,
                });
            }
        } catch (error) {
            console.error("Error during Google sign-in:", error);
            throw error; // Re-throw to be caught by the UI
        }
    };
    
    const signInAnonymously = async () => {
        if (!auth) throw new Error("Firebase Auth not initialized");
        try {
            const result = await firebaseSignInAnonymously(auth);
            const user = result.user;
            const userProfile = await getUserProfile(user.uid);
            if (!userProfile) {
                 await createUserProfile(user.uid, {
                    name: 'अतिथि',
                    state: 'अज्ञात',
                });
            }
        } catch (error) {
            console.error("Error during anonymous sign-in:", error);
            throw error;
        }
    };


    const addProduct = (product: Omit<InventoryItem, 'id' | 'imageId'>) => {
        if (firebaseUser?.isAnonymous) {
            toast({
                variant: 'destructive',
                title: 'लॉगिन आवश्यक है',
                description: 'प्रोडक्ट जोड़ने के लिए कृपया साइन-अप करें।',
            });
            return;
        }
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
        if (firebaseUser?.isAnonymous) {
            toast({
                variant: 'destructive',
                title: 'लॉगिन आवश्यक है',
                description: 'ग्राहक जोड़ने के लिए कृपया साइन-अप करें।',
            });
            return;
        }
        const newCustomer: Customer = {
            id: customers.reduce((maxId, item) => Math.max(Number(item.id), maxId), 0) + 1,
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
        if (firebaseUser?.isAnonymous) {
            toast({
                variant: 'destructive',
                title: 'लॉगिन आवश्यक है',
                description: 'सप्लायर जोड़ने के लिए कृपया साइन-अप करें।',
            });
            return;
        }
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
        if (firebaseUser?.isAnonymous) {
            toast({
                variant: 'destructive',
                title: 'लॉगिन आवश्यक है',
                description: 'ऑर्डर बनाने के लिए कृपया साइन-अप करें। अतिथि उपयोगकर्ता ऑर्डर नहीं बना सकते।',
            });
            return;
        }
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
            currentUser, isAuthLoading, createUserProfile, signInWithGoogle, signInAnonymously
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
