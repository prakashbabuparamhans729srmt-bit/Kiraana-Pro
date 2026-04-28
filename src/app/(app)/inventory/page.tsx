'use client';

import React, { useState } from 'react';
import {
  Box,
  Search,
  PlusCircle,
  Upload,
  Download,
  CheckCircle,
  AlertTriangle,
  XCircle,
  Carrot,
  Egg,
  GlassWater,
  Cookie,
  Flame,
  Bot,
  Loader2,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { PersonalCareIcon } from '@/components/icons';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useAppContext, type InventoryItem } from '@/lib/app-provider';
import { automateRestocking } from '@/ai/flows/automate-restocking';

const getStatusBadge = (status: string) => {
  switch (status.toLowerCase()) {
    case 'in stock':
      return (
        <Badge
          variant="secondary"
          className="bg-blue-500/10 text-blue-500 border-blue-500/20"
        >
          <CheckCircle className="mr-1 h-3 w-3" />
          {status}
        </Badge>
      );
    case 'low stock':
      return (
        <Badge
          variant="outline"
          className="border-amber-500/80 text-amber-500 low-stock bg-amber-500/10"
        >
          <AlertTriangle className="mr-1 h-3 w-3" />
          {status}
        </Badge>
      );
    case 'out of stock':
      return (
        <Badge variant="destructive">
          <XCircle className="mr-1 h-3 w-3" />
          {status}
        </Badge>
      );
    default:
      return <Badge>{status}</Badge>;
  }
};

const getStockStatusText = (stock: number) => {
  if (stock === 0) return 'Out of Stock';
  if (stock < 10) return 'Low Stock';
  return 'In Stock';
};

const categoryIcons: { [key: string]: React.ElementType } = {
  Grocery: Carrot,
  Dairy: Egg,
  Beverages: GlassWater,
  Snacks: Cookie,
  'Personal Care': PersonalCareIcon,
  Spices: Flame,
};

export default function InventoryPage() {
  const { inventory, addProduct, suppliers } = useAppContext();
  const { toast } = useToast();
  
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const [open, setOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Grocery',
    stock: 0,
    unit: 'kg',
    price: 0,
  });
  const [reorderingId, setReorderingId] = useState<number | null>(null);

  const categories = ['All', ...Array.from(new Set(inventory.map(item => item.category)))];

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.category || newProduct.price <= 0) {
      toast({
        variant: 'destructive',
        title: 'अधूरी जानकारी',
        description: 'कृपया सभी फ़ील्ड सही-सही भरें।',
      });
      return;
    }

    await addProduct(newProduct);

    setNewProduct({
      name: '',
      category: 'Grocery',
      stock: 0,
      unit: 'kg',
      price: 0,
    });
    setOpen(false);
  };
  
  const handleAiReorder = async (item: InventoryItem) => {
    setReorderingId(item.id);

    const supplier = suppliers.find(s => s.category.includes(item.category)) || suppliers[0];

    try {
        const result = await automateRestocking({
            productName: item.name,
            currentStock: item.stock,
            minStockLevel: 5,
            reorderPoint: 10,
            orderQuantity: 20, // Initial suggestion, AI will refine
            supplierName: supplier.name,
            deliveryTime: '2-3 दिन',
            averageDailyDemand: Math.floor(Math.random() * 5) + 1, // Simulate some demand
        });

        if (result.reorderNeeded) {
            toast({
                title: '🤖 AI री-ऑर्डर सुझाव',
                description: `${result.reorderQuantity} यूनिट्स का ऑर्डर ${result.orderDetails} के लिए दिया गया है।`,
            });
        } else {
             toast({
                title: '🤖 AI री-ऑर्डर सुझाव',
                description: `अभी ${item.name} के लिए री-ऑर्डर की आवश्यकता नहीं है।`,
            });
        }

    } catch (error) {
        console.error("AI reorder failed:", error);
        toast({
            variant: 'destructive',
            title: 'AI री-ऑर्डर विफल',
            description: 'AI से संपर्क करने में असमर्थ। कृपया बाद में प्रयास करें।',
        });
    } finally {
        setReorderingId(null);
    }
  };


  const filteredItems = inventory.filter(
    item =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (activeTab === 'All' || item.category === activeTab)
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-4 text-2xl">
            <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
              <Box className="w-7 h-7 text-primary" />
            </div>
            इन्वेंटरी मैनेजमेंट
          </CardTitle>
          <CardDescription>
            अपने स्टॉक को ट्रैक, मैनेज और ऑप्टिमाइज़ करें।
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-6">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="प्रोडक्ट खोजें..."
                className="pl-10 bg-background/70"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <Button
                variant="outline"
                className="bg-transparent hover:bg-accent hover:text-accent-foreground"
                onClick={() =>
                  toast({
                    title: 'इम्पोर्ट',
                    description: 'जल्द ही यह सुविधा उपलब्ध होगी।',
                  })
                }
              >
                <Upload className="mr-2 h-4 w-4" /> इम्पोर्ट
              </Button>
              <Button
                variant="outline"
                className="bg-transparent hover:bg-accent hover:text-accent-foreground"
                onClick={() =>
                  toast({
                    title: 'एक्सपोर्ट',
                    description: 'जल्द ही यह सुविधा उपलब्ध होगी।',
                  })
                }
              >
                <Download className="mr-2 h-4 w-4" /> एक्सपोर्ट
              </Button>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary/90 hover:bg-primary">
                    <PlusCircle className="mr-2 h-4 w-4" /> नया प्रोडक्ट
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>नया प्रोडक्ट जोड़ें</DialogTitle>
                    <DialogDescription>
                      नए प्रोडक्ट की जानकारी यहाँ भरें।
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="name" className="text-right">
                        नाम
                      </Label>
                      <Input
                        id="name"
                        value={newProduct.name}
                        onChange={e =>
                          setNewProduct({ ...newProduct, name: e.target.value })
                        }
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="category" className="text-right">
                        कैटेगरी
                      </Label>
                      <Select
                        value={newProduct.category}
                        onValueChange={(value: string) =>
                          setNewProduct({ ...newProduct, category: value })
                        }
                      >
                        <SelectTrigger className="col-span-3">
                          <SelectValue placeholder="कैटेगरी चुनें" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories
                            .filter(c => c !== 'All' && c !== 'Personal Care')
                            .map(c => (
                              <SelectItem key={c} value={c}>
                                {c}
                              </SelectItem>
                            ))}
                            <SelectItem value="Personal Care">Personal Care</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="stock" className="text-right">
                        स्टॉक
                      </Label>
                      <Input
                        id="stock"
                        type="number"
                        value={newProduct.stock}
                        onChange={e =>
                          setNewProduct({
                            ...newProduct,
                            stock: parseInt(e.target.value) || 0,
                          })
                        }
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="unit" className="text-right">
                        यूनिट
                      </Label>
                      <Input
                        id="unit"
                        value={newProduct.unit}
                        onChange={e =>
                          setNewProduct({ ...newProduct, unit: e.target.value })
                        }
                        className="col-span-3"
                      />
                    </div>
                    <div className="grid grid-cols-4 items-center gap-4">
                      <Label htmlFor="price" className="text-right">
                        कीमत
                      </Label>
                      <Input
                        id="price"
                        type="number"
                        value={newProduct.price}
                        onChange={e =>
                          setNewProduct({
                            ...newProduct,
                            price: parseFloat(e.target.value) || 0,
                          })
                        }
                        className="col-span-3"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button onClick={handleAddProduct}>प्रोडक्ट जोड़ें</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          <Tabs
            defaultValue="All"
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="mb-4 bg-card">
              {categories.map(category => {
                const Icon = categoryIcons[category];
                return (
                  <TabsTrigger
                    key={category}
                    value={category}
                    className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground"
                  >
                    {Icon && <Icon className="mr-2 h-4 w-4" />}
                    {category}
                  </TabsTrigger>
                );
              })}
            </TabsList>
            <TabsContent value={activeTab}>
              <div className="border rounded-lg overflow-hidden border-border/50">
                <Table>
                  <TableHeader className="bg-muted/50">
                    <TableRow>
                      <TableHead>प्रोडक्ट का नाम</TableHead>
                      <TableHead>कैटेगरी</TableHead>
                      <TableHead className="text-right">स्टॉक</TableHead>
                      <TableHead className="text-right">
                        कीमत (per unit)
                      </TableHead>
                      <TableHead className="text-center">स्टेटस</TableHead>
                      <TableHead className="text-right">एक्शन्स</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredItems.map(item => (
                      <TableRow key={item.id} className="hover:bg-muted/30">
                        <TableCell className="font-medium">
                          {item.name}
                        </TableCell>
                        <TableCell>{item.category}</TableCell>
                        <TableCell className="text-right">
                          {item.stock} {item.unit}
                        </TableCell>
                        <TableCell className="text-right">
                          ₹{item.price.toFixed(2)}
                        </TableCell>
                        <TableCell className="text-center">
                          {getStatusBadge(getStockStatusText(item.stock))}
                        </TableCell>
                        <TableCell className="text-right">
                          {(getStockStatusText(item.stock) === 'Low Stock' || getStockStatusText(item.stock) === 'Out of Stock') && (
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleAiReorder(item)}
                                disabled={reorderingId === item.id}
                            >
                                {reorderingId === item.id ? (
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                ) : (
                                    <Bot className="mr-2 h-4 w-4" />
                                )}
                                {reorderingId === item.id ? 'प्रोसेस हो रहा है...' : 'AI से री-ऑर्डर'}
                            </Button>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
              {filteredItems.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <p>कोई प्रोडक्ट नहीं मिला।</p>
                </div>
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
