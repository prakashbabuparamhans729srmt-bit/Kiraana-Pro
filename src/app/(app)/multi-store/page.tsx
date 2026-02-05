'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Store, PlusCircle, Wifi, WifiOff } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const initialStores = [
    { id: 1, name: "राजू किराना (मुख्य)", location: "मुंबई, महाराष्ट्र", status: "Online" },
    { id: 2, name: "राजू किराना (शाखा)", location: "पुणे, महाराष्ट्र", status: "Offline" },
    { id: 3, name: "अपना मार्ट", location: "दिल्ली", status: "Online" },
];

export default function MultiStorePage() {
  const { toast } = useToast();
  const [stores, setStores] = useState(initialStores);
  const [open, setOpen] = useState(false);
  const [newStore, setNewStore] = useState({ name: '', location: '' });

  const handleAddStore = () => {
    if (!newStore.name || !newStore.location) {
      toast({
        variant: 'destructive',
        title: 'अधूरी जानकारी',
        description: 'कृपया दुकान का नाम और लोकेशन भरें।',
      });
      return;
    }
    setStores(prev => [...prev, { ...newStore, id: Date.now(), status: 'Offline' }]);
    setNewStore({ name: '', location: '' });
    setOpen(false);
    toast({
        title: 'नई दुकान जोड़ी गई!',
        description: `${newStore.name} को सफलतापूर्वक जोड़ दिया गया है।`,
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-4 text-2xl">
                <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                    <Store className="w-7 h-7 text-primary" />
                </div>
              मल्टी-स्टोर मैनेजमेंट
            </CardTitle>
            <CardDescription>अपनी सभी दुकानों को एक ही जगह से मैनेज करें।</CardDescription>
          </div>
           <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> नई दुकान जोड़ें
                </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>नई दुकान जोड़ें</DialogTitle>
                <DialogDescription>
                  नई दुकान की जानकारी यहाँ भरें।
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    नाम
                  </Label>
                  <Input
                    id="name"
                    value={newStore.name}
                    onChange={e =>
                      setNewStore({ ...newStore, name: e.target.value })
                    }
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="location" className="text-right">
                    लोकेशन
                  </Label>
                  <Input
                    id="location"
                    value={newStore.location}
                    onChange={e =>
                      setNewStore({ ...newStore, location: e.target.value })
                    }
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleAddStore}>दुकान जोड़ें</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
           <div className="border rounded-lg">
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>दुकान का नाम</TableHead>
                  <TableHead>लोकेशन</TableHead>
                  <TableHead>स्टेटस</TableHead>
                  <TableHead className="text-right">एक्शन्स</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 {stores.map((store) => (
                    <TableRow key={store.id}>
                        <TableCell className="font-medium">{store.name}</TableCell>
                        <TableCell>{store.location}</TableCell>
                        <TableCell>
                            <Badge variant={store.status === "Online" ? "secondary" : "destructive"} className={store.status === "Online" ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>
                                {store.status === "Online" ? <Wifi className="mr-2 h-4 w-4"/> : <WifiOff className="mr-2 h-4 w-4"/>}
                                {store.status}
                            </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                           <Button variant="ghost">मैनेज करें</Button>
                        </TableCell>
                    </TableRow>
                 ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
