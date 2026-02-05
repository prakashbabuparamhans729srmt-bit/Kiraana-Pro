'use client';

import React, { useState } from 'react';
import { Users, Search, UserPlus } from 'lucide-react';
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
import { customers as initialCustomers } from '@/lib/data';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages, type ImagePlaceholder } from '@/lib/placeholder-images';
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

type Customer = typeof initialCustomers[0];

const getSegmentBadge = (segment: string) => {
  switch (segment) {
    case 'VIP':
      return (
        <Badge className="bg-accent text-accent-foreground border-accent">
          {segment}
        </Badge>
      );
    case 'Regular':
      return (
        <Badge
          variant="secondary"
          className="bg-green-500/10 text-green-400 border-green-500/20"
        >
          {segment}
        </Badge>
      );
    case 'Occasional':
      return (
        <Badge variant="outline" className="border-border/80">
          {segment}
        </Badge>
      );
    default:
      return <Badge>{segment}</Badge>;
  }
};

const getCustomerImage = (
  avatarId: string | undefined
): ImagePlaceholder | undefined => {
  if (!avatarId) return undefined;
  return PlaceHolderImages.find(img => img.id === avatarId);
};

export default function CustomersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers.filter(c => c.id !== 0));
  const [open, setOpen] = useState(false);
  const [newCustomer, setNewCustomer] = useState({
    name: '',
    phone: '',
    segment: 'Regular',
  });

  const handleAddCustomer = () => {
    if (!newCustomer.name || !newCustomer.phone) {
      toast({
        variant: 'destructive',
        title: 'अधूरी जानकारी',
        description: 'कृपया नाम और फ़ोन नंबर भरें।',
      });
      return;
    }
    const newCustomerData: Customer = {
      id: customers.length + 2, // +2 because walk-in is 0, first real is 1
      name: newCustomer.name,
      phone: newCustomer.phone,
      segment: newCustomer.segment,
      avatarId: `customer-${customers.length + 2}-avatar`,
    };
    setCustomers([...customers, newCustomerData]);
    setNewCustomer({ name: '', phone: '', segment: 'Regular' });
    setOpen(false);
    toast({
      title: 'ग्राहक जोड़ा गया!',
      description: `${newCustomer.name} को आपकी सूची में जोड़ दिया गया है।`,
    });
  };

  const filteredCustomers = customers.filter(
    customer =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm)
  );

  return (
    <div className="flex min-h-screen w-full flex-col bg-background text-foreground">
      <Card className="bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle className="flex items-center gap-4 text-2xl">
            <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
              <Users className="w-7 h-7 text-primary" />
            </div>
            ग्राहक मैनेजमेंट
          </CardTitle>
          <CardDescription>
            अपने ग्राहकों को देखें, सेगमेंट करें और मैनेज करें।
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-6">
            <div className="relative w-full sm:max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="ग्राहक का नाम या फ़ोन नंबर खोजें..."
                className="pl-10 bg-background/70"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="ml-auto bg-primary/90 hover:bg-primary">
                  <UserPlus className="mr-2 h-4 w-4" /> नया ग्राहक
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>नया ग्राहक जोड़ें</DialogTitle>
                  <DialogDescription>
                    नए ग्राहक की जानकारी यहाँ भरें।
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="name" className="text-right">
                      नाम
                    </Label>
                    <Input
                      id="name"
                      value={newCustomer.name}
                      onChange={e =>
                        setNewCustomer({ ...newCustomer, name: e.target.value })
                      }
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="phone" className="text-right">
                      फ़ोन
                    </Label>
                    <Input
                      id="phone"
                      value={newCustomer.phone}
                      onChange={e =>
                        setNewCustomer({ ...newCustomer, phone: e.target.value })
                      }
                      className="col-span-3"
                    />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="segment" className="text-right">
                      सेगमेंट
                    </Label>
                    <Select
                      value={newCustomer.segment}
                      onValueChange={(value: string) =>
                        setNewCustomer({ ...newCustomer, segment: value })
                      }
                    >
                      <SelectTrigger className="col-span-3">
                        <SelectValue placeholder="सेगमेंट चुनें" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Regular">Regular</SelectItem>
                        <SelectItem value="VIP">VIP</SelectItem>
                        <SelectItem value="Occasional">Occasional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button onClick={handleAddCustomer}>ग्राहक जोड़ें</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="border rounded-lg overflow-hidden border-border/50">
            <Table>
              <TableHeader className="bg-muted/50">
                <TableRow>
                  <TableHead>ग्राहक</TableHead>
                  <TableHead>फ़ोन नंबर</TableHead>
                  <TableHead>सेगमेंट</TableHead>
                  <TableHead className="text-right">एक्शन्स</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCustomers.map(customer => {
                  const customerImage = getCustomerImage(customer.avatarId);
                  return (
                    <TableRow key={customer.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-3">
                          <Avatar className="rounded-full">
                            <AvatarImage
                              src={customerImage?.imageUrl}
                              alt={customer.name}
                            />
                            <AvatarFallback>
                              {customer.name.substring(0, 2)}
                            </AvatarFallback>
                          </Avatar>
                          {customer.name}
                        </div>
                      </TableCell>
                      <TableCell>{customer.phone}</TableCell>
                      <TableCell>{getSegmentBadge(customer.segment)}</TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            toast({
                              title: 'प्रोफाइल देखें',
                              description: `${customer.name} की प्रोफ़ाइल देखी जा रही है।`,
                            })
                          }
                        >
                          प्रोफाइल देखें
                        </Button>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
          {filteredCustomers.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <p>कोई ग्राहक नहीं मिला।</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
