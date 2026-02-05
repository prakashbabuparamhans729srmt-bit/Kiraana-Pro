'use client';
import React from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardDescription,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { BarChart, Bot, Droplets, LineChart, Sparkles } from 'lucide-react';
import {
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart as RechartsBarChart,
  LineChart as RechartsLineChart,
} from 'recharts';
import {
  generatePersonalizedOffers,
  type GeneratePersonalizedOffersInput,
} from '@/ai/flows/generate-personalized-offers';
import {
  optimizeShelfPlacement,
  type OptimizeShelfPlacementInput,
} from '@/ai/flows/optimize-shelf-placement';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useAppContext } from '@/lib/app-provider';

export default function AnalyticsPage() {
  const { toast } = useToast();
  const { orders } = useAppContext();
  const [offerResult, setOfferResult] = React.useState<{
    offer: string;
    reasoning: string;
  } | null>(null);
  const [shelfResult, setShelfResult] = React.useState<{
    shelfPlacementRecommendations: string;
    reasoning: string;
  } | null>(null);
  const [loading, setLoading] = React.useState<'' | 'offer' | 'shelf'>('');

  const weeklySalesData = React.useMemo(() => {
    const days = [
      'रविवार',
      'सोमवार',
      'मंगलवार',
      'बुधवार',
      'गुरुवार',
      'शुक्रवार',
      'शनिवार',
    ];
    const salesByDay = days.map(day => ({ name: day, sales: 0 }));

    const today = new Date();
    
    orders.forEach(order => {
      const orderDate = new Date(order.date);
      // Simple check if order is within the last 7 days for simplicity
      const timeDiff = today.getTime() - orderDate.getTime();
      const dayDiff = timeDiff / (1000 * 3600 * 24);

      if (dayDiff <= 7) {
        const dayIndex = orderDate.getDay();
        salesByDay[dayIndex].sales += order.total;
      }
    });

    // Reorder to start with Monday for a typical business week view
    const reorderedSales = [...salesByDay.slice(1), salesByDay[0]];

    return reorderedSales;
  }, [orders]);

  const topSellersData = React.useMemo(() => {
    const productSales = new Map<number, { name: string; sold: number }>();

    orders.forEach(order => {
      order.items.forEach(item => {
        const existing = productSales.get(item.id);
        if (existing) {
          existing.sold += item.quantity;
        } else {
          productSales.set(item.id, {
            name: item.name,
            sold: item.quantity,
          });
        }
      });
    });

    return Array.from(productSales.values())
      .sort((a, b) => b.sold - a.sold)
      .slice(0, 5); // top 5
  }, [orders]);

  const handleGenerateOffers = async () => {
    setLoading('offer');
    setOfferResult(null);
    try {
      const input: GeneratePersonalizedOffersInput = {
        customerName: 'अमित शर्मा',
        purchaseHistory: 'दूध, ब्रेड, अंडे, दाल (पिछले 30 दिन)',
        customerPreferences:
          'सुबह जल्दी खरीदारी करते हैं, ऑर्गेनिक प्रोडक्ट्स पसंद करते हैं',
      };
      const result = await generatePersonalizedOffers(input);
      setOfferResult(result);
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'ऑफर बनाने में त्रुटि!',
        description: 'AI से संपर्क नहीं हो सका।',
      });
    } finally {
      setLoading('');
    }
  };

  const handleOptimizeShelves = async () => {
    setLoading('shelf');
    setShelfResult(null);
    try {
      const input: OptimizeShelfPlacementInput = {
        salesData:
          'चिप्स: 100 यूनिट/हफ्ता (काउंटर के पास), कोल्ड ड्रिंक्स: 80 यूनिट/हफ्ता (पीछे), दाल: 50 यूनिट/हफ्ता (बीच में)',
        storeLayout:
          'प्रवेश द्वार सामने, कैश काउंटर दाईं ओर, फ्रिज पीछे की दीवार पर।',
        customerMovementPatterns: 'ज्यादातर ग्राहक प्रवेश करके दाईं ओर जाते हैं।',
      };
      const result = await optimizeShelfPlacement(input);
      setShelfResult(result);
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'शेल्फ ऑप्टिमाइज़ करने में त्रुटि!',
        description: 'AI से संपर्क नहीं हो सका।',
      });
    } finally {
      setLoading('');
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-background gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-4 text-2xl">
            <div className="p-3 bg-primary/10 rounded-full flex items-center justify-center">
              <BarChart className="w-7 h-7 text-primary" />
            </div>
            एनालिटिक्स & AI
          </CardTitle>
          <CardDescription>
            अपनी दुकान की परफॉरमेंस देखें और AI की मदद से इसे बेहतर बनाएं।
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LineChart className="text-primary w-6 h-6" /> साप्ताहिक बिक्री
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsLineChart data={weeklySalesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  name="बिक्री (₹)"
                  stroke="hsl(var(--primary))"
                />
              </RechartsLineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart className="text-primary w-6 h-6" /> टॉप सेलिंग प्रोडक्ट्स
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <RechartsBarChart data={topSellersData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar
                  dataKey="sold"
                  name="यूनिट बिकीं"
                  fill="hsl(var(--primary))"
                />
              </RechartsBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bot className="w-7 h-7" /> AI इनसाइट्स
          </CardTitle>
          <CardDescription>
            AI की शक्ति से अपनी दुकान को नई ऊंचाइयों पर ले जाएं।
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Sparkles className="text-accent" /> व्यक्तिगत ऑफर बनाएं
            </h3>
            <p className="text-sm text-muted-foreground">
              एक नियमित ग्राहक (अमित शर्मा) के लिए AI से एक विशेष ऑफर बनवाएं।
            </p>
            <Button onClick={handleGenerateOffers} disabled={loading === 'offer'}>
              {loading === 'offer' ? 'बना रहा है...' : 'ऑफर बनाएं'}
            </Button>
            {offerResult && (
              <Alert className="mt-4">
                <AlertTitle className="flex items-center gap-2">
                  <Sparkles /> AI का सुझाव
                </AlertTitle>
                <AlertDescription>
                  <p className="font-bold">{offerResult.offer}</p>
                  <p className="text-xs">{offerResult.reasoning}</p>
                </AlertDescription>
              </Alert>
            )}
          </div>
          <div className="space-y-4">
            <h3 className="font-semibold flex items-center gap-2">
              <Droplets className="text-accent" /> शेल्फ प्लेसमेंट ऑप्टिमाइज़
              करें
            </h3>
            <p className="text-sm text-muted-foreground">
              बिक्री बढ़ाने के लिए प्रोडक्ट्स को सही जगह रखने के लिए AI से सलाह
              लें।
            </p>
            <Button
              onClick={handleOptimizeShelves}
              disabled={loading === 'shelf'}
            >
              {loading === 'shelf'
                ? 'विश्लेषण कर रहा है...'
                : 'शेल्फ सुझाव पाएं'}
            </Button>
            {shelfResult && (
              <Alert className="mt-4">
                <AlertTitle className="flex items-center gap-2">
                  <Droplets /> AI का सुझाव
                </AlertTitle>
                <AlertDescription>
                  <p className="font-bold">
                    {shelfResult.shelfPlacementRecommendations}
                  </p>
                  <p className="text-xs">{shelfResult.reasoning}</p>
                </AlertDescription>
              </Alert>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
