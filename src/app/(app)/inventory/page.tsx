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
} from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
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
import { inventoryItems } from '@/lib/data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useToast } from '@/hooks/use-toast';
import { PersonalCareIcon } from '@/components/icons';

const getStatusBadge = (status: string) => {
  switch (status.toLowerCase()) {
    case 'in stock':
      return <Badge variant="secondary" className="bg-green-500/10 text-green-500 border-green-500/20"><CheckCircle className="mr-1 h-3 w-3" />{status}</Badge>;
    case 'low stock':
      return <Badge variant="outline" className="border-amber-500/80 text-amber-500 low-stock bg-amber-500/10"><AlertTriangle className="mr-1 h-3 w-3" />{status}</Badge>;
    case 'out of stock':
      return <Badge variant="destructive"><XCircle className="mr-1 h-3 w-3" />{status}</Badge>;
    default:
      return <Badge>{status}</Badge>;
  }
};

const getStockStatusText = (stock: number) => {
  if (stock === 0) return 'Out of Stock';
  if (stock < 10) return 'Low Stock';
  return 'In Stock';
};

const categories = ["All", ...Array.from(new Set(inventoryItems.map(item => item.category)))];

const categoryIcons: { [key: string]: React.ElementType } = {
  "Grocery": Carrot,
  "Dairy": Egg,
  "Beverages": GlassWater,
  "Snacks": Cookie,
  "Personal Care": PersonalCareIcon,
  "Spices": Flame,
};


export default function InventoryPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All');
  const { toast } = useToast();

  const filteredItems = inventoryItems.filter(item =>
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
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex items-center gap-2 ml-auto">
                <Button variant="outline" className="bg-transparent hover:bg-accent hover:text-accent-foreground" onClick={() => toast({ title: "इम्पोर्ट", description: "जल्द ही यह सुविधा उपलब्ध होगी।" })}>
                    <Upload className="mr-2 h-4 w-4" /> इम्पोर्ट
                </Button>
                <Button variant="outline" className="bg-transparent hover:bg-accent hover:text-accent-foreground" onClick={() => toast({ title: "एक्सपोर्ट", description: "जल्द ही यह सुविधा उपलब्ध होगी।" })}>
                    <Download className="mr-2 h-4 w-4" /> एक्सपोर्ट
                </Button>
                <Button className="bg-primary/90 hover:bg-primary" onClick={() => toast({ title: "नया प्रोडक्ट", description: "जल्द ही यह सुविधा उपलब्ध होगी।" })}>
                    <PlusCircle className="mr-2 h-4 w-4" /> नया प्रोडक्ट
                </Button>
            </div>
          </div>

          <Tabs defaultValue="All" onValueChange={setActiveTab} className="w-full">
            <TabsList className="mb-4 bg-card">
              {categories.map(category => {
                const Icon = categoryIcons[category];
                return (
                  <TabsTrigger key={category} value={category} className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground">
                    {Icon && <Icon className="mr-2 h-4 w-4" />}
                    {category}
                  </TabsTrigger>
                )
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
                        <TableHead className="text-right">कीमत (per unit)</TableHead>
                        <TableHead className="text-center">स्टेटस</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredItems.map((item) => (
                        <TableRow key={item.id} className="hover:bg-muted/30">
                            <TableCell className="font-medium">{item.name}</TableCell>
                            <TableCell>{item.category}</TableCell>
                            <TableCell className="text-right">{item.stock} {item.unit}</TableCell>
                            <TableCell className="text-right">₹{item.price.toFixed(2)}</TableCell>
                            <TableCell className="text-center">
                              {getStatusBadge(getStockStatusText(item.stock))}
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
