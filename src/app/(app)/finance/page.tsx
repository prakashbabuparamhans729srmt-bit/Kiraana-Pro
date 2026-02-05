'use client';

import React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
  TableFooter as TableFoot,
} from '@/components/ui/table';
import {
  Landmark,
  Wallet,
  QrCode,
  CreditCard,
  Server,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Target,
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import {
  dailyCashFlow as staticCashFlow,
  paymentMethodBreakdown,
  collectionTarget as staticCollectionTarget,
  cashCrunchAlert,
} from '@/lib/data';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useAppContext } from '@/lib/app-provider';

const paymentIcons: { [key: string]: React.ElementType } = {
  Wallet,
  QrCode,
  CreditCard,
  Server,
};

export default function FinancePage() {
  const { orders } = useAppContext();

  const {
    dailyCashFlow,
    collectionTarget,
    todaysTransactions,
  } = React.useMemo(() => {
    const today = new Date();
    const todaysOrders = orders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate.getDate() === today.getDate() &&
               orderDate.getMonth() === today.getMonth() &&
               orderDate.getFullYear() === today.getFullYear();
    });

    const todaysTotalIncome = todaysOrders.reduce((sum, order) => sum + order.total, 0);

    const dynamicCashFlow = {
      ...staticCashFlow,
      totalIncome: todaysTotalIncome,
      net: todaysTotalIncome - staticCashFlow.totalExpense,
    };
    
    const dynamicCollectionTarget = {
        ...staticCollectionTarget,
        achieved: todaysTotalIncome,
        percentage: Math.min((todaysTotalIncome / staticCollectionTarget.target) * 100, 100),
        shortfall: Math.max(0, staticCollectionTarget.target - todaysTotalIncome),
    };


    return {
      dailyCashFlow: dynamicCashFlow,
      collectionTarget: dynamicCollectionTarget,
      todaysTransactions: todaysOrders,
    };
  }, [orders]);


  return (
    <div className="flex min-h-screen w-full flex-col bg-background gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-4 text-2xl">
            <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
                <Landmark className="w-7 h-7 text-primary" />
            </div>
            डेली कैश मैनेजमेंट
          </CardTitle>
          <CardDescription>
            अपने दैनिक कैश फ्लो, कलेक्शन और पेमेंट्स को ट्रैक करें।
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {/* Daily Cash Flow */}
        <Card className="xl:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wallet /> आज का कैश फ्लो
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>अवधि</TableHead>
                  <TableHead className="text-right text-green-500">
                    आय
                  </TableHead>
                  <TableHead className="text-right text-red-500">
                    खर्च
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {staticCashFlow.periods.map(period => (
                  <TableRow key={period.name}>
                    <TableCell className="font-medium">{period.name}</TableCell>
                    <TableCell className="text-right font-mono">
                      +₹{period.income.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right font-mono">
                      -₹{period.expense.toLocaleString()}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
              <TableFoot className="bg-muted/50">
                <TableRow>
                  <TableHead>कुल</TableHead>
                  <TableHead className="text-right font-bold font-mono text-green-500">
                    +₹{dailyCashFlow.totalIncome.toLocaleString()}
                  </TableHead>
                  <TableHead className="text-right font-bold font-mono text-red-500">
                    -₹{dailyCashFlow.totalExpense.toLocaleString()}
                  </TableHead>
                </TableRow>
                <TableRow>
                  <TableHead colSpan={2}>नेट कैश फ्लो</TableHead>
                  <TableHead className="text-right text-xl font-bold font-mono">
                    ₹{dailyCashFlow.net.toLocaleString()}
                  </TableHead>
                </TableRow>
              </TableFoot>
            </Table>
          </CardContent>
        </Card>

        {/* Payment Method Breakdown */}
        <Card className="xl:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <QrCode /> पेमेंट मेथड ब्रेकडाउन
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {paymentMethodBreakdown.map(method => {
              const Icon = paymentIcons[method.icon];
              return (
                <div key={method.name} className="flex items-center">
                  <div className="flex items-center gap-3 flex-1">
                    {Icon && (
                      <Icon className="w-6 h-6 text-muted-foreground" />
                    )}
                    <div>
                      <p className="font-semibold">{method.name}</p>
                      <p className="text-sm text-muted-foreground">
                        ₹{method.value.toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">{method.percentage}%</p>
                    {method.trend && (
                      <span
                        className={cn(
                          'text-xs flex items-center justify-end',
                          method.trendDirection === 'up'
                            ? 'text-green-500'
                            : 'text-red-500'
                        )}
                      >
                        {method.trendDirection === 'up' ? (
                          <TrendingUp className="h-3 w-3 mr-1" />
                        ) : (
                          <TrendingDown className="h-3 w-3 mr-1" />
                        )}
                        {method.trend}%
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <div className="space-y-8 xl:col-span-1">
          {/* Daily Collection Target */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target /> डेली कलेक्शन टार्गेट
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-muted-foreground">हासिल</span>
                  <span className="font-bold">
                    ₹{collectionTarget.achieved.toLocaleString()} / ₹
                    {collectionTarget.target.toLocaleString()}
                  </span>
                </div>
                <Progress
                  value={collectionTarget.percentage}
                  className="h-3"
                />
                <p className="text-right text-sm font-bold mt-1">
                  {collectionTarget.percentage.toFixed(0)}%
                </p>
              </div>
              <Alert variant="default" className="bg-muted/50">
                <AlertTitle className="font-semibold">
                  शॉर्टफॉल: ₹{collectionTarget.shortfall.toLocaleString()}
                </AlertTitle>
                <AlertDescription>
                  कारण: {collectionTarget.reason} <br />
                  सुझाव:{' '}
                  <span className="font-semibold text-primary">
                    {collectionTarget.action}
                  </span>
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>

          {/* Cash Crunch Alert */}
          {cashCrunchAlert.show && (
            <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>कैश क्रंच अलर्ट!</AlertTitle>
              <AlertDescription>
                <p>{cashCrunchAlert.message}</p>
                <p className="font-semibold mt-2">
                  सुझाव: {cashCrunchAlert.recommendation}
                </p>
              </AlertDescription>
            </Alert>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>हाल के लेनदेन</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>समय</TableHead>
                  <TableHead>विवरण</TableHead>
                  <TableHead>कैटेगरी</TableHead>
                  <TableHead className="text-right">राशि</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {todaysTransactions.length > 0 ? (
                  todaysTransactions.map(tx => (
                     <TableRow key={tx.id}>
                        <TableCell>{new Date(tx.date).toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit'})}</TableCell>
                        <TableCell>ग्राहक: {tx.customer.name} (ID: ...{tx.id.slice(-4)})</TableCell>
                        <TableCell>बिक्री</TableCell>
                        <TableCell className="text-right font-mono text-green-500">+₹{tx.total.toLocaleString()}</TableCell>
                    </TableRow>
                  ))
                ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="text-center h-24 text-muted-foreground"
                  >
                    आज कोई लेनदेन नहीं हुआ है।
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
