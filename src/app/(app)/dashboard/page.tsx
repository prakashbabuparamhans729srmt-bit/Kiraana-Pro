import React from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import {
  Bell,
  Bot,
  BarChart,
  User,
  Users,
  Box,
  AlarmClock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Sun,
  DollarSign,
  PackageCheck,
  CalendarOff,
  Zap,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { todaysMissions, storeMetrics, liveAlerts, topSellers } from "@/lib/data";
import {
    RiceIcon,
    MilkIcon,
    BreadIcon,
    SnacksIcon
} from '@/components/icons';
import ClientTime from "./ClientTime";
import { checkSystemHealth, type SystemHealthStatus } from "@/ai/flows/check-system-health";


const iconMap = {
    Users: Users,
    DollarSign: DollarSign,
    Box: Box,
    AlarmClock: AlarmClock,
    Milk: MilkIcon,
    CalendarOff: CalendarOff,
    PackageCheck: PackageCheck,
    Thermometer: AlertTriangle,
    Rice: RiceIcon,
    Bread: BreadIcon,
    Snacks: SnacksIcon,
};

const getIcon = (name: string) => {
    const Icon = iconMap[name as keyof typeof iconMap];
    return Icon ? <Icon className="w-5 h-5" /> : <Box className="w-5 h-5"/>;
};


const TodaysMissionWidget = () => (
  <Card>
    <CardHeader>
      <CardTitle className="flex items-center gap-2">🎯 टुडे'स मिशन</CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="space-y-4">
        {todaysMissions.map((mission, index) => (
          <li key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {mission.completed ? (
                <CheckCircle className="w-5 h-5 text-primary" />
              ) : (
                <XCircle className="w-5 h-5 text-muted-foreground" />
              )}
              <div>
                <p className={`font-medium ${mission.completed ? "line-through text-muted-foreground" : ""}`}>{mission.task}</p>
                <p className="text-sm text-muted-foreground">{mission.time}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

const RealTimeMetricsWidget = () => (
    <Card>
        <CardHeader>
            <CardTitle>📊 रियल-टाइम स्टोर मेट्रिक्स</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {storeMetrics.map((metric, index) => (
            <div key={index} className="flex flex-col items-center p-4 bg-muted/50 rounded-lg">
                <div className="text-primary">{getIcon(metric.icon)}</div>
                <p className="text-2xl font-bold mt-2">{metric.value}</p>
                <p className="text-sm text-muted-foreground">{metric.label}</p>
            </div>
            ))}
        </CardContent>
    </Card>
);

const getAlertIcon = (status: string, iconName: string) => {
    const baseClasses = "w-6 h-6";
    const Icon = getIcon(iconName);
    switch (status) {
        case "warning":
            return React.cloneElement(Icon, { className: `${baseClasses} text-amber-500`});
        case "critical":
            return React.cloneElement(Icon, { className: `${baseClasses} text-red-500`});
        case "ok":
            return React.cloneElement(Icon, { className: `${baseClasses} text-green-500`});
        default:
            return React.cloneElement(Icon, { className: baseClasses });
    }
};

const LiveAlertsWidget = () => (
  <Card>
    <CardHeader>
      <CardTitle>🚨 लाइव अलर्ट्स</CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="space-y-3">
        {liveAlerts.map((alert, index) => (
          <li key={index} className={`flex items-center gap-4 p-3 rounded-lg ${alert.status === 'critical' ? 'bg-red-500/10' : alert.status === 'warning' ? 'bg-amber-500/10' : ''}`}>
             {getAlertIcon(alert.status, alert.icon)}
            <p className="font-medium">{alert.message}</p>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

const TopSellersWidget = () => (
  <Card>
    <CardHeader>
      <CardTitle>🎪 टुडे'स टॉप सेलर्स</CardTitle>
    </CardHeader>
    <CardContent>
      <ul className="space-y-4">
        {topSellers.map((item, index) => (
          <li key={index} className="flex items-center justify-between">
            <div className="flex items-center gap-4">
               <div className="p-2 bg-secondary rounded-lg text-primary">{getIcon(item.icon)}</div>
               <div>
                <p className="font-semibold">{item.name}</p>
                <p className="text-sm text-muted-foreground">बिका: {item.sold}</p>
              </div>
            </div>
            <p className="font-semibold text-primary">{item.revenue}</p>
          </li>
        ))}
      </ul>
    </CardContent>
  </Card>
);

const getStatusIcon = (status: string) => {
    switch (status) {
        case "ok":
            return <CheckCircle className="w-5 h-5 text-green-500" />;
        case "warning":
            return <AlertTriangle className="w-5 h-5 text-amber-500" />;
        case "critical":
            return <XCircle className="w-5 h-5 text-red-500" />;
        default:
            return <CheckCircle className="w-5 h-5 text-muted-foreground" />;
    }
};

const SystemHealthWidget = ({ systemHealth }: { systemHealth: SystemHealthStatus[] }) => (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6" />
          A-Z सिस्टम चेक
        </CardTitle>
        <CardDescription>सभी सिस्टम्स का रियल-टाइम स्टेटस</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {systemHealth.map((item, index) => (
            <li key={index} className={`flex items-center justify-between gap-4 p-3 rounded-lg ${item.status === 'critical' ? 'bg-red-500/10' : item.status === 'warning' ? 'bg-amber-500/10' : ''}`}>
               <div className="flex items-center gap-3">
                  {getStatusIcon(item.status)}
                  <span className="font-medium">{item.name}</span>
               </div>
              <span className={`font-semibold ${item.status === 'ok' ? 'text-green-500' : item.status === 'warning' ? 'text-amber-500' : 'text-red-500'}`}>
                  {item.message}
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );

export default async function DashboardPage() {
  const systemHealth = await checkSystemHealth();
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 z-30">
        <div className="flex-1">
            <h1 className="font-semibold text-xl">नमस्ते राजू जी! 🏪</h1>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5" />
            <span className="sr-only">Toggle notifications</span>
          </Button>
          <Button variant="ghost" size="icon">
            <Bot className="h-5 w-5" />
            <span className="sr-only">AI Assistant</span>
          </Button>
          <Button variant="ghost" size="icon">
            <BarChart className="h-5 w-5" />
            <span className="sr-only">Reports</span>
          </Button>
          <Button variant="ghost" size="icon">
            <User className="h-5 w-5" />
            <span className="sr-only">Profile</span>
          </Button>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="bg-card border rounded-lg p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
                <ClientTime />
                <p className="text-muted-foreground">शनिवार, 15 अक्टूबर 2023</p>
            </div>
            <div className="flex items-center gap-2 text-amber-600 font-semibold bg-amber-500/10 px-3 py-2 rounded-full">
                <Sun className="h-5 w-5" />
                <span>धूप, ग्राहक आने का गोल्डन टाइम</span>
            </div>
        </div>

        <div className="grid gap-4 md:gap-8 lg:grid-cols-2">
            <div className="space-y-4">
                <TodaysMissionWidget />
                <LiveAlertsWidget />
                <SystemHealthWidget systemHealth={systemHealth} />
            </div>
            <div className="space-y-4">
                <RealTimeMetricsWidget />
                <TopSellersWidget />
            </div>
        </div>

        <Card>
            <CardContent className="p-4 grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                 <Button variant="ghost" className="flex flex-col h-auto gap-1">
                    <Zap className="w-6 h-6 text-primary"/>
                    <span className="text-xs">क्विक बिल</span>
                 </Button>
                 <Button variant="ghost" className="flex flex-col h-auto gap-1">
                    <Users className="w-6 h-6 text-primary"/>
                    <span className="text-xs">UPI पेमेंट</span>
                 </Button>
                 <Button variant="ghost" className="flex flex-col h-auto gap-1">
                    <Bot className="w-6 h-6 text-primary"/>
                    <span className="text-xs">AI असिस्टेंट</span>
                 </Button>
                 <Button variant="ghost" className="flex flex-col h-auto gap-1">
                    <BarChart className="w-6 h-6 text-primary"/>
                    <span className="text-xs">रिपोर्ट</span>
                 </Button>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
