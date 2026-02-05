'use client';

import React, { useState } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Truck, PlusCircle } from 'lucide-react';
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
import { suppliers as initialSuppliers } from '@/lib/data';

type Supplier = typeof initialSuppliers[0];

export default function SuppliersPage() {
  const { toast } = useToast();
  const [suppliers, setSuppliers] = useState<Supplier[]>(initialSuppliers);
  const [open, setOpen] = useState(false);
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    category: '',
    phone: '',
  });

  const handleAddSupplier = () => {
    if (!newSupplier.name || !newSupplier.category || !newSupplier.phone) {
      toast({
        variant: 'destructive',
        title: 'अधूरी जानकारी',
        description: 'कृपया सभी फ़ील्ड भरें।',
      });
      return;
    }
    const newSupplierData: Supplier = {
      id: suppliers.length + 1,
      name: newSupplier.name,
      category: newSupplier.category,
      phone: newSupplier.phone,
      lastOrder: new Date().toISOString().split('T')[0],
    };
    setSuppliers([...suppliers, newSupplierData]);
    setNewSupplier({ name: '', category: '', phone: '' });
    setOpen(false);
    toast({
      title: 'सप्लायर जोड़ा गया!',
      description: `${newSupplier.name} को आपकी सूची में जोड़ दिया गया है।`,
    });
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-4 text-2xl">
              <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                <Truck className="w-7 h-7 text-primary" />
              </div>
              सप्लायर मैनेजमेंट
            </CardTitle>
            <CardDescription>
              अपने सप्लायर्स की सूची और जानकारी मैनेज करें।
            </CardDescription>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> नया सप्लायर
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>नया सप्लायर जोड़ें</DialogTitle>
                <DialogDescription>
                  नए सप्लायर की जानकारी यहाँ भरें।
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    नाम
                  </Label>
                  <Input
                    id="name"
                    value={newSupplier.name}
                    onChange={e =>
                      setNewSupplier({ ...newSupplier, name: e.target.value })
                    }
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="category" className="text-right">
                    कैटेगरी
                  </Label>
                  <Input
                    id="category"
                    value={newSupplier.category}
                    onChange={e =>
                      setNewSupplier({
                        ...newSupplier,
                        category: e.target.value,
                      })
                    }
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="phone" className="text-right">
                    फ़ोन नंबर
                  </Label>
                  <Input
                    id="phone"
                    value={newSupplier.phone}
                    onChange={e =>
                      setNewSupplier({ ...newSupplier, phone: e.target.value })
                    }
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleAddSupplier}>सप्लायर जोड़ें</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>सप्लायर का नाम</TableHead>
                  <TableHead>कैटेगरी</TableHead>
                  <TableHead>फ़ोन नंबर</TableHead>
                  <TableHead>आखिरी ऑर्डर</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {suppliers.length > 0 ? (
                  suppliers.map(supplier => (
                    <TableRow key={supplier.id}>
                      <TableCell className="font-medium">
                        {supplier.name}
                      </TableCell>
                      <TableCell>{supplier.category}</TableCell>
                      <TableCell>{supplier.phone}</TableCell>
                      <TableCell>
                        {new Date(supplier.lastOrder).toLocaleDateString(
                          'hi-IN'
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="text-center h-24 text-muted-foreground"
                    >
                      अभी कोई सप्लायर नहीं है।
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
