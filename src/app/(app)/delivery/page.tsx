'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Bike, PlusCircle } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { useAppContext } from '@/lib/app-provider';

const getStatusBadge = (status: 'Pending' | 'Out for Delivery' | 'Delivered') => {
  switch (status) {
    case 'Pending':
      return (
        <Badge
          variant="outline"
          className="border-amber-500/80 text-amber-500 low-stock bg-amber-500/10"
        >
          {status}
        </Badge>
      );
    case 'Out for Delivery':
      return (
        <Badge variant="default" className="bg-secondary text-secondary-foreground">
          {status}
        </Badge>
      );
    case 'Delivered':
       return (
        <Badge
          variant="secondary"
          className="bg-blue-500/10 text-blue-500 border-blue-500/20"
        >
          {status}
        </Badge>
      );
    default:
      return <Badge>{status}</Badge>;
  }
};


export default function DeliveryPage() {
  const { deliveries } = useAppContext();
  
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
           <div>
            <CardTitle className="flex items-center gap-4 text-2xl">
              <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                <Bike className="w-7 h-7 text-primary" />
              </div>
              डिलीवरी मैनेजमेंट
            </CardTitle>
            <CardDescription>होम डिलीवरी को ट्रैक और मैनेज करें।</CardDescription>
          </div>
           <Button asChild>
            <Link href="/billing">
              <PlusCircle className="mr-2 h-4 w-4" /> नई डिलीवरी शेड्यूल करें
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
           <div className="border rounded-lg">
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ऑर्डर ID</TableHead>
                  <TableHead>ग्राहक</TableHead>
                  <TableHead>पता</TableHead>
                  <TableHead>स्टेटस</TableHead>
                  <TableHead>डिलीवरी बॉय</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                 {deliveries.length > 0 ? (
                    deliveries.map(delivery => (
                        <TableRow key={delivery.orderId}>
                            <TableCell className="font-mono">{delivery.orderId}</TableCell>
                            <TableCell>{delivery.customerName}</TableCell>
                            <TableCell>{delivery.address}</TableCell>
                            <TableCell>{getStatusBadge(delivery.status)}</TableCell>
                            <TableCell>{delivery.deliveryBoy}</TableCell>
                        </TableRow>
                    ))
                 ) : (
                    <TableRow>
                        <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                            आज कोई डिलीवरी नहीं है।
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
