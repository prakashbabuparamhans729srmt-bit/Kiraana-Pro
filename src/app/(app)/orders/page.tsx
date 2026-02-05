'use client';

import React from 'react';
import Link from 'next/link';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { ShoppingCart, PlusCircle } from "lucide-react";
import { Badge } from '@/components/ui/badge';
import { useAppContext } from '@/lib/app-provider';

export default function OrdersPage() {
  const { orders } = useAppContext();

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-4 text-2xl">
              <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                <ShoppingCart className="w-7 h-7 text-primary" />
              </div>
              ऑर्डर मैनेज
            </CardTitle>
            <CardDescription>आने वाले और पूरे हो चुके ऑर्डर देखें।</CardDescription>
          </div>
          <Button asChild>
            <Link href="/billing">
              <PlusCircle className="mr-2 h-4 w-4" /> नया ऑर्डर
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
                  <TableHead>तारीख</TableHead>
                  <TableHead>स्टेटस</TableHead>
                  <TableHead className="text-right">कुल</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.length > 0 ? (
                  orders.map(order => (
                    <TableRow key={order.id}>
                      <TableCell className="font-mono">{order.id}</TableCell>
                      <TableCell>{order.customer.name}</TableCell>
                      <TableCell>{new Date(order.date).toLocaleDateString('hi-IN')}</TableCell>
                      <TableCell>
                        <Badge variant={order.status === 'Completed' ? 'secondary' : 'default'} className={order.status === 'Completed' ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}>{order.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right font-bold">₹{order.total.toFixed(2)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center h-24 text-muted-foreground">
                        अभी कोई ऑर्डर नहीं है।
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
