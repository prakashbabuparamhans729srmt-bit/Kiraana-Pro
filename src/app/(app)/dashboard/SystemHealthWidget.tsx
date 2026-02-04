'use client';

import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  ShieldCheck,
  CheckCircle,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { checkSystemHealth, type SystemHealthStatus } from '@/ai/flows/check-system-health';
import { Skeleton } from '@/components/ui/skeleton';


const getStatusIcon = (status: string) => {
    switch (status) {
        case "ok":
            return <CheckCircle className="w-5 h-5 text-green-500" />;
        case "warning":
            return <AlertTriangle className="w-5 h-5 text-accent" />;
        case "critical":
            return <XCircle className="w-5 h-5 text-red-500" />;
        default:
            return <CheckCircle className="w-5 h-5 text-muted-foreground" />;
    }
};

const SystemHealthWidget = () => {
  const [systemHealth, setSystemHealth] = useState<SystemHealthStatus[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHealth = async () => {
    setLoading(true);
    const health = await checkSystemHealth();
    setSystemHealth(health);
    setLoading(false);
  };

  useEffect(() => {
    fetchHealth();
    const interval = setInterval(fetchHealth, 10000); // Refresh every 10 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6" />
          A-Z सिस्टम चेक
        </CardTitle>
        <CardDescription>सभी सिस्टम्स का रियल-टाइम स्टेटस</CardDescription>
      </CardHeader>
      <CardContent>
        {loading && systemHealth.length === 0 ? (
            <ul className="space-y-3">
                {[...Array(6)].map((_, index) => (
                    <li key={index} className="flex items-center justify-between gap-4 p-3 rounded-lg">
                        <div className="flex items-center gap-3 w-full">
                            <Skeleton className="h-5 w-5 rounded-full" />
                            <Skeleton className="h-5 w-1/3" />
                        </div>
                        <Skeleton className="h-5 w-1/4" />
                    </li>
                ))}
            </ul>
        ) : (
            <ul className="space-y-3">
            {systemHealth.map((item, index) => (
                <li key={index} className={`flex items-center justify-between gap-4 p-3 rounded-lg transition-all ${item.status === 'critical' ? 'bg-red-500/10' : item.status === 'warning' ? 'bg-accent/10' : ''}`}>
                <div className="flex items-center gap-3">
                    {getStatusIcon(item.status)}
                    <span className="font-medium">{item.name}</span>
                </div>
                <span className={`font-semibold transition-colors ${item.status === 'ok' ? 'text-green-500' : item.status === 'warning' ? 'text-accent' : 'text-red-500'}`}>
                    {item.message}
                </span>
                </li>
            ))}
            </ul>
        )}
      </CardContent>
    </Card>
  );
}

export default React.memo(SystemHealthWidget);
