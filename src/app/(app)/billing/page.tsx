'use client';

import React, { useState } from 'react';
import { Zap, Search, Plus, Minus, X, UserPlus, Receipt, MessageSquare, CreditCard, Landmark, Wallet } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { inventoryItems, customers } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import Image from 'next/image';
import { UPIIcon, RiceIcon, MilkIcon, BreadIcon, BeverageIcon, SnacksIcon, PersonalCareIcon, SpicesIcon } from '@/components/icons';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
  imageId: string;
};

const getProductImage = (imageId: string | undefined): ImagePlaceholder | undefined => {
    if (!imageId) return undefined;
    return PlaceHolderImages.find(img => img.id === imageId);
};

const quickAddItems = [
  { name: 'चावल', icon: RiceIcon, productId: 1 },
  { name: 'दूध', icon: MilkIcon, productId: 3 },
  { name: 'ब्रेड', icon: BreadIcon, productId: 4 },
  { name: 'कोक', icon: BeverageIcon, productId: 6 },
  { name: 'चिप्स', icon: SnacksIcon, productId: 7 },
  { name: 'साबुन', icon: PersonalCareIcon, productId: 9 },
  { name: 'हल्दी', icon: SpicesIcon, productId: 10 },
];

export default function BillingPage() {
  const { toast } = useToast();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState(customers[0]);
  const selectedCustomerImage = PlaceHolderImages.find(img => img.id === selectedCustomer.avatarId);

  const addToCart = (product: (typeof inventoryItems)[0]) => {
    if (product.stock === 0) {
      toast({
        variant: 'destructive',
        title: 'आउट ऑफ स्टॉक',
        description: `${product.name} अभी उपलब्ध नहीं है।`,
      });
      return;
    }
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        if (existingItem.quantity >= product.stock) {
          toast({
            variant: 'destructive',
            title: 'अपर्याप्त स्टॉक',
            description: `${product.name} के केवल ${product.stock} यूनिट बचे हैं।`,
          });
          return prevCart;
        }
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prevCart,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          quantity: 1,
          imageId: product.imageId,
        },
      ];
    });
  };

  const updateQuantity = (id: number, delta: number) => {
    setCart(prevCart => {
      const cartWithUpdates = prevCart.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          
          if (delta > 0) {
            const productInInventory = inventoryItems.find(p => p.id === id);
            if (productInInventory && newQuantity > productInInventory.stock) {
              toast({
                variant: "destructive",
                title: "अपर्याप्त स्टॉक",
                description: `${productInInventory.name} के केवल ${productInInventory.stock} यूनिट बचे हैं।`,
              });
              return item; // Return original item
            }
          }
          
          return { ...item, quantity: newQuantity };
        }
        return item;
      });
      
      return cartWithUpdates.filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (id: number) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };
  
  const clearCart = () => {
      setCart([]);
  }

  const filteredProducts = inventoryItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = selectedCustomer.segment === 'VIP' ? subtotal * 0.05 : 0;
  const total = subtotal - discount;

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
        {/* Products Grid */}
        <div className="lg:col-span-2">
            <Card className="h-full flex flex-col bg-card/50 border-border/50">
                <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                                <Zap className="text-primary" />
                            </div>
                            प्रोडक्ट्स
                        </div>
                        <div className="relative w-full max-w-xs">
                          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input
                            placeholder="प्रोडक्ट खोजें या स्कैन करें..."
                            className="pl-10 bg-background/70"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                          />
                        </div>
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <ScrollArea className="h-[60vh] pr-4">
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                            {filteredProducts.map(product => {
                                const productImage = getProductImage(product.imageId);
                                return (
                                <button 
                                    key={product.id} 
                                    onClick={() => addToCart(product)} 
                                    disabled={product.stock === 0}
                                    className={cn(
                                        "billing-item group relative flex flex-col p-2 gap-2 text-center transition-all duration-200 bg-card hover:bg-accent/50 hover:shadow-md hover:border-primary/50 border border-border/50 rounded-lg",
                                        product.stock === 0 && "opacity-50 cursor-not-allowed"
                                    )}
                                >
                                    {product.stock === 0 && (
                                        <div className="absolute inset-0 bg-background/60 flex items-center justify-center rounded-lg z-10">
                                            <Badge variant="destructive">आउट ऑफ स्टॉक</Badge>
                                        </div>
                                    )}
                                    <Image 
                                        data-ai-hint={productImage?.imageHint || `${product.category} item`}
                                        src={productImage?.imageUrl || `https://placehold.co/60x60`}
                                        alt={product.name} 
                                        width={60} 
                                        height={60} 
                                        className="rounded-full mx-auto" />
                                    <p className="text-xs font-semibold leading-tight">{product.name}</p>
                                    <p className="text-xs font-bold text-primary">₹{product.price}</p>
                                </button>
                            )})}
                        </div>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>

        {/* Billing Section */}
        <div className="lg:col-span-1">
          <Card className="h-full flex flex-col bg-card/50 border-border/50 express-mode-border">
            <CardHeader className="express-mode text-background">
              <CardTitle className="flex items-center gap-2 text-2xl">
                ⚡ एक्सप्रेस बिलिंग
              </CardTitle>
              <CardDescription className="text-background/80">
                गोल: 30 सेकंड प्रति बिल
              </CardDescription>
            </CardHeader>
            <CardContent className="p-4 flex-grow">
                <div className="bg-accent/10 p-3 rounded-lg mb-4 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <Avatar className="rounded-full">
                            <AvatarImage src={selectedCustomerImage?.imageUrl} />
                            <AvatarFallback>{selectedCustomer.name.substring(0,2)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-bold">{selectedCustomer.name}</p>
                            <p className="text-xs text-muted-foreground">{selectedCustomer.phone}</p>
                        </div>
                        {selectedCustomer.segment === 'VIP' && <Badge className="bg-amber-500 text-white border-amber-500">VIP</Badge>}
                    </div>
                    <Button variant="ghost" size="icon" className="rounded-full" onClick={() => toast({ title: "ग्राहक खोजें", description: "जल्द ही यह सुविधा उपलब्ध होगी।" })}><UserPlus className="h-5 w-5"/></Button>
                </div>

                <div className="mb-4">
                  <h3 className="font-semibold text-sm mb-2">📦 आइटम्स (क्विक एड):</h3>
                  <div className="flex flex-wrap gap-2">
                    {quickAddItems.map(item => {
                        const product = inventoryItems.find(p => p.id === item.productId);
                        return (
                        <Button
                            key={item.productId}
                            variant="outline"
                            onClick={() => product && addToCart(product)}
                            disabled={!product || product.stock === 0}
                            className="h-auto flex flex-col p-2 gap-1 bg-card hover:bg-accent/50 rounded-lg border-border/50"
                        >
                            <item.icon className="w-7 h-7 text-primary" />
                            <span className="text-xs font-semibold">{item.name}</span>
                        </Button>
                    )})}
                  </div>
                </div>
                
                <Separator className="my-4 border-border/50"/>


              <ScrollArea className="h-[28vh] mb-4 pr-3">
                {cart.length > 0 ? (
                  <div className="space-y-3">
                    {cart.map(item => {
                      const cartItemImage = getProductImage(item.imageId);
                      return (
                      <div key={item.id} className="flex items-center justify-between gap-2 bg-card/80 p-2 rounded-lg">
                        <div className="flex items-center gap-3 flex-grow min-w-0">
                           <Image
                            src={cartItemImage?.imageUrl || 'https://placehold.co/40x40'}
                            alt={item.name}
                            width={40}
                            height={40}
                            className="rounded-md flex-shrink-0"
                            data-ai-hint={cartItemImage?.imageHint || ''}
                          />
                          <div className="min-w-0">
                            <p className="font-semibold text-sm truncate">{item.name}</p>
                            <p className="text-xs text-muted-foreground">₹{item.price.toFixed(2)}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button variant="outline" size="icon" className="h-6 w-6 rounded-full" onClick={() => updateQuantity(item.id, -1)}><Minus className="h-4 w-4"/></Button>
                          <span className="font-bold w-4 text-center">{item.quantity}</span>
                           <Button variant="outline" size="icon" className="h-6 w-6 rounded-full" onClick={() => updateQuantity(item.id, 1)}><Plus className="h-4 w-4"/></Button>
                        </div>
                        <p className="w-20 text-right font-bold shrink-0">₹{(item.price * item.quantity).toFixed(2)}</p>
                        <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive rounded-full shrink-0" onClick={() => removeFromCart(item.id)}><X className="h-4 w-4"/></Button>
                      </div>
                    )})}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    <p>कार्ट खाली है।</p>
                  </div>
                )}
              </ScrollArea>
              
                <Separator className="my-4 border-border/50"/>

                <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span>सब-टोटल</span>
                        <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    {discount > 0 && 
                        <div className="flex justify-between text-green-500">
                            <span>VIP डिस्काउंट (5%)</span>
                            <span>-₹{discount.toFixed(2)}</span>
                        </div>
                    }
                    <div className="flex justify-between text-lg font-bold">
                        <span>कुल</span>
                        <span>₹{total.toFixed(2)}</span>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="flex-col gap-2 p-4">
              <div className="grid grid-cols-4 gap-2 w-full">
                <Button variant="outline" className="flex-col h-16 bg-card hover:bg-accent/50 rounded-full" onClick={() => toast({ title: "UPI पेमेंट", description: "UPI पेमेंट प्रक्रिया शुरू की जा रही है..."})}><UPIIcon className="h-6 w-6 mb-1"/>UPI</Button>
                <Button variant="outline" className="flex-col h-16 bg-card hover:bg-accent/50 rounded-full" onClick={() => toast({ title: "कार्ड पेमेंट", description: "कार्ड पेमेंट प्रक्रिया शुरू की जा रही है..."})}><CreditCard className="h-6 w-6 mb-1"/>कार्ड</Button>
                <Button variant="outline" className="flex-col h-16 bg-card hover:bg-accent/50 rounded-full" onClick={() => toast({ title: "नेट बैंकिंग", description: "नेट बैंकिंग प्रक्रिया शुरू की जा रही है..."})}><Landmark className="h-6 w-6 mb-1"/>नेट</Button>
                <Button variant="outline" className="flex-col h-16 bg-card hover:bg-accent/50 rounded-full" onClick={() => toast({ title: "कैश पेमेंट", description: "कैश पेमेंट प्रक्रिया शुरू की जा रही है..."})}><Wallet className="h-6 w-6 mb-1"/>कैश</Button>
              </div>
              <div className="grid grid-cols-3 gap-2 w-full">
                  <Button className="bg-primary/90 hover:bg-primary" onClick={() => toast({ title: "बिल प्रिंट करें", description: "बिल प्रिंट किया जा रहा है..."})}><Receipt className="mr-2 h-4 w-4"/> प्रिंट बिल</Button>
                  <Button variant="secondary" className="bg-green-500/80 hover:bg-green-500/90 text-white" onClick={() => toast({ title: "WhatsApp पर भेजें", description: "बिल WhatsApp पर भेजा जा रहा है..."})}><MessageSquare className="mr-2 h-4 w-4"/>WhatsApp</Button>
                  <Button variant="destructive" onClick={clearCart}>नया बिल</Button>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
