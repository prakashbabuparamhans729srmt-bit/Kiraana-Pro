'use client';

import React, { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { 
    inventoryItems as initialInventory, 
    customers as initialCustomers, 
    suppliers as initialSuppliers,
    deliveryBoys
} from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { kiranaAssistant } from '@/ai/flows/kirana-assistant';
import { useUser, useFirestore, useAuth, useCollection, useMemoFirebase } from '@/firebase';
import { doc, setDoc, getDoc, serverTimestamp, collection, writeBatch, runTransaction, addDoc } from 'firebase/firestore';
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
    addProduct: (product: Omit<InventoryItem, 'id' | 'imageId'>) => Promise<void>;
    addCustomer: (customer: Omit<Customer, 'id' | 'avatarId'>) => Promise<void>;
    addSupplier: (supplier: Omit<Supplier, 'id' | 'lastOrder'>) => Promise<void>;
    addOrder: (order: Omit<Order, 'id' | 'date' | 'status'>) => Promise<boolean>;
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
    const { user: firebaseUser, isUserLoading: isAuthLoading } = useUser();
    const db = useFirestore();
    const auth = useAuth();
    
    const [currentUser, setCurrentUser] = useState<AppUser | null>(null);

    // Firestore Collections
    const inventoryColRef = useMemoFirebase(() => firebaseUser ? collection(db, 'users', firebaseUser.uid, 'inventory') : null, [db, firebaseUser]);
    const customersColRef = useMemoFirebase(() => firebaseUser ? collection(db, 'users', firebaseUser.uid, 'customers') : null, [db, firebaseUser]);
    const suppliersColRef = useMemoFirebase(() => firebaseUser ? collection(db, 'users', firebaseUser.uid, 'suppliers') : null, [db, firebaseUser]);
    const ordersColRef = useMemoFirebase(() => firebaseUser ? collection(db, 'users', firebaseUser.uid, 'orders') : null, [db, firebaseUser]);
    const deliveriesColRef = useMemoFirebase(() => firebaseUser ? collection(db, 'users', firebaseUser.uid, 'deliveries') : null, [db, firebaseUser]);

    const { data: inventoryData } = useCollection<InventoryItem>(inventoryColRef);
    const { data: customersData } = useCollection<Customer>(customersColRef);
    const { data: suppliersData } = useCollection<Supplier>(suppliersColRef);
    const { data: ordersData } = useCollection<Order>(ordersColRef);
    const { data: deliveriesData } = useCollection<Delivery>(deliveriesColRef);
    
    const inventory = inventoryData ?? [];
    const customers = customersData ?? [];
    const suppliers = suppliersData ?? [];
    const orders = (ordersData ?? []).map(o => ({...o, date: (o.date as any)?.toDate ? (o.date as any).toDate() : new Date(o.date) })).sort((a, b) => b.date.getTime() - a.date.getTime());
    const deliveries = deliveriesData ?? [];
    
    const [messages, setMessages] = useState<Message[]>(initialMessages);
    const [inputValue, setInputValue] = useState('');
    const [loading, setLoading] = useState(false);


    const getUserProfile = useCallback(async (uid: string) => {
        if (!db) return null;
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data() as Omit<AppUser, 'uid'>;
        } else {
            return null;
        }
    }, [db]);
    
    const createUserProfile = useCallback(async (uid: string, data: Partial<AppUser>) => {
        if (!db) return;
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);
        
        const profileData = {
            name: data.name || 'नया उपयोगकर्ता',
            phone: data.phone || null,
            state: data.state || 'अज्ञात',
        };
        
        if (!userSnap.exists()) {
            console.log(`Creating new user profile for ${uid} and seeding data...`);
            const batch = writeBatch(db);
            
            // 1. Create user profile
            batch.set(userRef, { ...profileData, createdAt: serverTimestamp() });

            // 2. Seed initial data
            const inventoryCollection = collection(db, 'users', uid, 'inventory');
            initialInventory.forEach(item => {
                const itemRef = doc(inventoryCollection, item.id.toString());
                batch.set(itemRef, item);
            });

            const customerCollection = collection(db, 'users', uid, 'customers');
            initialCustomers.forEach(customer => {
                const customerRef = doc(customerCollection, customer.id.toString());
                batch.set(customerRef, customer);
            });
            
            const supplierCollection = collection(db, 'users', uid, 'suppliers');
            initialSuppliers.forEach(supplier => {
                const supplierRef = doc(supplierCollection, supplier.id.toString());
                batch.set(supplierRef, supplier);
            });

            await batch.commit();
            setCurrentUser({ uid, ...profileData });
            console.log("New user profile and initial data created.");

        } else {
             if (!currentUser) {
                 const existingData = userSnap.data() as AppUser;
                 setCurrentUser({ uid, ...existingData });
             }
        }
    }, [db, currentUser]);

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

        if (!isAuthLoading && db) {
            fetchUserProfile();
        }
    }, [firebaseUser, isAuthLoading, db, getUserProfile, createUserProfile]);

     const signInWithGoogle = async () => {
        if (!auth) throw new Error("Firebase Auth not initialized");
        const provider = new GoogleAuthProvider();
        try {
            const result = await signInWithPopup(auth, provider);
            const user = result.user;
            await createUserProfile(user.uid, {
                name: user.displayName || 'नया उपयोगकर्ता',
                phone: user.phoneNumber,
            });
        } catch (error) {
            console.error("Error during Google sign-in:", error);
            throw error;
        }
    };
    
    const signInAnonymously = async () => {
        if (!auth) throw new Error("Firebase Auth not initialized");
        try {
            const result = await firebaseSignInAnonymously(auth);
            const user = result.user;
            await createUserProfile(user.uid, {
                name: 'अतिथि',
                state: 'अज्ञात',
            });
        } catch (error) {
            console.error("Error during anonymous sign-in:", error);
            throw error;
        }
    };

    const addProduct = async (product: Omit<InventoryItem, 'id' | 'imageId'>) => {
        if (!firebaseUser || !inventoryColRef) {
            toast({ variant: 'destructive', title: 'त्रुटि', description: 'पहले लॉग इन करें।' });
            return;
        }
        if (firebaseUser.isAnonymous) {
            toast({ variant: 'destructive', title: 'लॉगिन आवश्यक है', description: 'प्रोडक्ट जोड़ने के लिए कृपया साइन-अप करें।' });
            return;
        }
        
        const newId = (inventory.reduce((maxId, item) => Math.max(item.id, maxId), 0) || 0) + 1;
        const newProductDoc = doc(inventoryColRef, newId.toString());

        const newProduct: InventoryItem = {
            id: newId,
            ...product,
            imageId: `product-${newId}-image`,
        };
        
        await setDoc(newProductDoc, newProduct);
        
        toast({
            title: 'प्रोडक्ट जोड़ा गया!',
            description: `${newProduct.name} को आपकी इन्वेंटरी में जोड़ दिया गया है।`,
        });
    };

    const addCustomer = async (customer: Omit<Customer, 'id' | 'avatarId'>) => {
        if (!firebaseUser || !customersColRef) {
            toast({ variant: 'destructive', title: 'त्रुटि', description: 'पहले लॉग इन करें।' });
            return;
        }
        if (firebaseUser.isAnonymous) {
            toast({ variant: 'destructive', title: 'लॉगिन आवश्यक है', description: 'ग्राहक जोड़ने के लिए कृपया साइन-अप करें।' });
            return;
        }
        const newId = (customers.reduce((maxId, item) => Math.max(Number(item.id), maxId), 0) || 0) + 1;
        const newCustomerDoc = doc(customersColRef, newId.toString());

        const newCustomer: Customer = {
            id: newId,
            ...customer,
            avatarId: `customer-${newId}-avatar`,
        };
        await setDoc(newCustomerDoc, newCustomer);
        toast({
            title: 'ग्राहक जोड़ा गया!',
            description: `${newCustomer.name} को आपकी सूची में जोड़ दिया गया है।`,
        });
    };

    const addSupplier = async (supplier: Omit<Supplier, 'id' | 'lastOrder'>) => {
        if (!firebaseUser || !suppliersColRef) {
            toast({ variant: 'destructive', title: 'त्रुटि', description: 'पहले लॉग इन करें।' });
            return;
        }
        if (firebaseUser.isAnonymous) {
            toast({ variant: 'destructive', title: 'लॉगिन आवश्यक है', description: 'सप्लायर जोड़ने के लिए कृपया साइन-अप करें।' });
            return;
        }
        const newId = (suppliers.reduce((maxId, item) => Math.max(item.id, maxId), 0) || 0) + 1;
        const newSupplierDoc = doc(suppliersColRef, newId.toString());
        const newSupplier: Supplier = {
            id: newId,
            ...supplier,
            lastOrder: new Date().toISOString().split('T')[0],
        };
        await setDoc(newSupplierDoc, newSupplier);
        toast({
            title: 'सप्लायर जोड़ा गया!',
            description: `${newSupplier.name} को आपकी सूची में जोड़ दिया गया है।`,
        });
    };

    const addOrder = async (order: Omit<Order, 'id' | 'date' | 'status'>): Promise<boolean> => {
        if (!currentUser || !db || !ordersColRef || !inventoryColRef || !deliveriesColRef) {
            toast({ variant: 'destructive', title: 'त्रुटि', description: 'सिस्टम अभी तैयार नहीं है।' });
            return false;
        };

        if (currentUser.name.includes('अतिथि')) {
            toast({
                variant: 'destructive',
                title: 'लॉगिन आवश्यक है',
                description: 'ऑर्डर बनाने के लिए कृपया साइन-अप करें। अतिथि उपयोगकर्ता ऑर्डर नहीं बना सकते।',
            });
            return false;
        }

        try {
            await runTransaction(db, async (transaction) => {
                const inventoryRefs = order.items.map(item => 
                    doc(db, 'users', currentUser.uid, 'inventory', item.id.toString())
                );
                
                const inventoryDocs = await Promise.all(inventoryRefs.map(ref => transaction.get(ref)));

                for (let i = 0; i < order.items.length; i++) {
                    const doc = inventoryDocs[i];
                    const item = order.items[i];
                    if (!doc.exists()) {
                        throw new Error(`प्रोडक्ट ${item.name} इन्वेंटरी में नहीं मिला।`);
                    }
                    const currentStock = doc.data().stock;
                    if (currentStock < item.quantity) {
                        throw new Error(`${item.name} के लिए पर्याप्त स्टॉक नहीं है।`);
                    }
                }

                // All checks passed, perform writes
                for (let i = 0; i < order.items.length; i++) {
                    const ref = inventoryRefs[i];
                    const item = order.items[i];
                    const newStock = inventoryDocs[i].data()!.stock - item.quantity;
                    transaction.update(ref, { stock: newStock });
                }

                const newOrderRef = doc(ordersColRef);
                const newOrderData = {
                    ...order,
                    id: newOrderRef.id,
                    date: serverTimestamp(),
                    status: 'Completed',
                };
                transaction.set(newOrderRef, newOrderData);
                
                if (order.customer.id !== 0) {
                    const randomBoy = deliveryBoys[Math.floor(Math.random() * deliveryBoys.length)];
                    const newDelivery = {
                        orderId: newOrderRef.id,
                        customerName: order.customer.name,
                        customerPhone: order.customer.phone,
                        address: '123, मॉडल टाउन, दिल्ली', // Placeholder
                        status: 'Pending',
                        deliveryBoy: randomBoy.name
                    };
                    const newDeliveryRef = doc(deliveriesColRef);
                    transaction.set(newDeliveryRef, newDelivery);
                }
            });

            toast({
              title: 'बिल बन गया!',
              description: 'ऑर्डर सफलतापूर्वक बन गया है और इन्वेंटरी अपडेट हो गई है।',
            });
            if (order.customer.id !== 0) {
                toast({
                    title: 'नई डिलीवरी शेड्यूल हुई!',
                    description: `${order.customer.name} के लिए एक नई डिलीवरी शेड्यूल की गई है।`,
                });
            }
            return true;
            
        } catch (e) {
            console.error("Transaction failed: ", e);
            toast({
                variant: 'destructive',
                title: 'ऑर्डर विफल',
                description: (e as Error).message || 'लेन-देन में कोई समस्या हुई।',
            });
            return false;
        }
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
            inventory, customers, suppliers, orders, deliveries, addProduct, addCustomer, addSupplier, addOrder, getProductById, messages, inputValue, loading, setInputValue, sendMessage,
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
