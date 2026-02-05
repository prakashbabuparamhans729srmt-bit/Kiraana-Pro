'use client';
import React from 'react';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  AlertTriangle,
  CheckCircle,
  CloudSun,
  PackageX,
  Timer,
  Users,
  Wallet,
  Zap,
  Bot,
  QrCode,
  BarChart,
  Info,
} from 'lucide-react';
import { todaysMission, realTimeMetrics, todaysAlerts, todaysTopSellers } from '@/lib/data';
import ClientDate from './ClientDate';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-accent" />;
    case 'ok':
      return <CheckCircle className="w-5 h-5 text-fresh" />;
    default:
      return <Info className="w-5 h-5 text-blue-500" />;
  }
};

const RealTimeMetricCard = ({
  value,
  label,
  icon: Icon,
  change,
}: {
  value: string | number;
  label: string;
  icon: React.ElementType;
  change?: 'increase' | 'decrease';
}) => (
    <div className="flex flex-col items-center justify-center gap-1 p-2 text-center bg-card/50 rounded-lg h-full">
        <Icon className={cn("w-7 h-7", change === 'decrease' ? 'text-spices' : 'text-primary' )} />
        <p className="text-xl font-bold">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
    </div>
)

export default function DashboardPage() {
  const { toast } = useToast();
  const [time, setTime] = React.useState('');

  React.useEffect(() => {
    const timer = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString('hi-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen w-full flex-col bg-background gap-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          नमस्ते, राजू जी! 🏪
        </h1>
        <div className="flex items-center text-muted-foreground text-sm gap-2 flex-wrap">
          <ClientDate />
          <span>•</span>
          <span>{time || '...'}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><CloudSun className="w-4 h-4 text-amber-400" /> धूप, ग्राहक आने का गोल्डन टाइम</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Today's Mission */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>🎯 टुडे'स मिशन:</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {todaysMission.map((mission, index) => (
                <li key={index} className="flex items-center gap-3 text-sm">
                  <span className="font-semibold text-primary w-20">{mission.time}</span>
                  <span className="text-muted-foreground">{mission.task}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
        
        {/* Real-time Metrics & Alerts */}
        <div className="lg:col-span-2 space-y-6">
            {/* Metrics */}
            <Card>
                <CardHeader>
                    <CardTitle>📊 रियल-टाइम स्टोर मेट्रिक्स:</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <RealTimeMetricCard icon={Users} value={realTimeMetrics.customers.value} label={realTimeMetrics.customers.label} />
                    <RealTimeMetricCard icon={Wallet} value={realTimeMetrics.sales.value} label={realTimeMetrics.sales.label} />
                    <RealTimeMetricCard icon={PackageX} value={realTimeMetrics.lowStock.value} label={realTimeMetrics.lowStock.label} change="decrease" />
                    <RealTimeMetricCard icon={Timer} value={realTimeMetrics.avgTime.value} label={realTimeMetrics.avgTime.label} />
                </CardContent>
            </Card>

            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>🚨 लाइव अलर्ट्स:</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {todaysAlerts.map((alert, index) => (
                    <li key={index} className="flex items-center gap-3">
                      {getAlertIcon(alert.type)}
                      <span className="font-medium">{alert.message}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Sellers */}
          <Card>
              <CardHeader>
                <CardTitle>🎪 टुडे'स टॉप सेलर्स:</CardTitle>
              </CardHeader>
              <CardContent>
                 <ul className="space-y-3">
                    {todaysTopSellers.map((item) => (
                        <li key={item.rank} className="flex items-center justify-between gap-4 text-sm">
                            <div className="flex items-center gap-3">
                                <span className="font-bold text-primary w-4">{item.rank}.</span>
                                <span className="font-semibold">{item.name}</span>
                            </div>
                            <span className="text-muted-foreground">{item.sales}</span>
                        </li>
                    ))}
                 </ul>
              </CardContent>
          </Card>

           {/* Quick Actions */}
           <Card>
              <CardHeader>
                <CardTitle>🚀 क्विक एक्शन्स</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <Button asChild variant="outline" className="flex-col h-20 gap-1"><Link href="/billing"><Zap className="w-6 h-6"/><span>क्विक बिल</span></Link></Button>
                  <Button variant="outline" className="flex-col h-20 gap-1" onClick={() => toast({ title: "UPI Payment"})}><QrCode className="w-6 h-6"/><span>UPI पेमेंट</span></Button>
                  <Button asChild variant="outline" className="flex-col h-20 gap-1"><Link href="/ai-assistant"><Bot className="w-6 h-6"/><span>AI असिस्टेंट</span></Link></Button>
                  <Button asChild variant="outline" className="flex-col h-20 gap-1"><Link href="/analytics"><BarChart className="w-6 h-6"/><span>रिपोर्ट</span></Link></Button>
              </CardContent>
          </Card>
      </div>

    </div>
  );
}
