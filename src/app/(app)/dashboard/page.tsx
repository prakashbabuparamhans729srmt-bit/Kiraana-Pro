'use client';
import React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  BarChart,
  DollarSign,
  Package,
  AlertTriangle,
  CheckCircle,
  Info,
  Users,
  Star,
  TrendingUp,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
} from 'recharts';
import { dashboardMetrics, todaysAlerts, realTimeSalesData } from '@/lib/data';
import ClientDate from './ClientDate';
import { cn } from '@/lib/utils';

const MetricCard = ({
  title,
  value,
  change,
  changeType,
  icon: Icon,
}: {
  title: string;
  value: string;
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: React.ElementType;
}) => (
  <Card className="flex-1">
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
      <p
        className={cn(
          'text-xs text-muted-foreground flex items-center',
          changeType === 'increase'
            ? 'text-green-500'
            : changeType === 'decrease'
            ? 'text-red-500'
            : ''
        )}
      >
        {changeType === 'increase' ? (
          <ArrowUp className="h-3 w-3 mr-1" />
        ) : changeType === 'decrease' ? (
          <ArrowDown className="h-3 w-3 mr-1" />
        ) : null}
        {change}
      </p>
    </CardContent>
  </Card>
);

const getAlertIcon = (type: string) => {
  switch (type) {
    case 'warning':
      return <AlertTriangle className="w-5 h-5 text-amber-500" />;
    case 'ok':
      return <CheckCircle className="w-5 h-5 text-green-500" />;
    case 'danger':
      return <AlertTriangle className="w-5 h-5 text-red-500" />;
    default:
      return <Info className="w-5 h-5 text-blue-500" />;
  }
};

export default function DashboardPage() {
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
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          नमस्ते, राजेश ग्रोसरी! 👋
        </h1>
        <div className="flex items-center text-muted-foreground text-sm gap-2">
          <ClientDate />•<span>{time || '...'}</span>•
          <span>स्टोर: राजेश सुपर मार्ट, दिल्ली</span>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>🎯 आज का लक्ष्य: ₹25,000</CardTitle>
          <CardDescription>प्रगति: 72%</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={72} />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricCard
          title="सेल्स"
          icon={DollarSign}
          {...dashboardMetrics.sales}
        />
        <MetricCard
          title="ट्रैफिक"
          icon={Users}
          {...dashboardMetrics.traffic}
        />
        <MetricCard title="रेटिंग" icon={Star} {...dashboardMetrics.rating} />
        <MetricCard
          title="ऑर्डर"
          icon={Package}
          {...dashboardMetrics.orders}
        />
        <MetricCard
          title="रेवेन्यू"
          icon={TrendingUp}
          {...dashboardMetrics.revenue}
        />
        <MetricCard
          title="प्रॉफिट"
          icon={BarChart}
          {...dashboardMetrics.profit}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>🚨 आज के अलर्ट्स:</CardTitle>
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

        <Card>
          <CardHeader>
            <CardTitle>📊 रियल-टाइम सेल्स ग्राफ (आज):</CardTitle>
            <CardDescription>पीक: 6-8 PM (₹3,200)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={realTimeSalesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="sales"
                  name="बिक्री (₹)"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                  dot={{ r: 4 }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
