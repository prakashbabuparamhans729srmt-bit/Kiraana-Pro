'use client';

import React from 'react';
import {
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart as RechartsLineChart,
} from 'recharts';
import { useAppContext } from '@/lib/app-provider';

export default function RealTimeSalesChart() {
  const { orders } = useAppContext();

  const salesDataByHour = React.useMemo(() => {
    const dataTemplate = [
        { time: '8AM', sales: 0 }, { time: '9AM', sales: 0 }, { time: '10AM', sales: 0 },
        { time: '11AM', sales: 0 }, { time: '12PM', sales: 0 }, { time: '1PM', sales: 0 },
        { time: '2PM', sales: 0 }, { time: '3PM', sales: 0 }, { time: '4PM', sales: 0 },
        { time: '5PM', sales: 0 }, { time: '6PM', sales: 0 }, { time: '7PM', sales: 0 }, { time: '8PM', sales: 0 },
    ];
    
    const today = new Date();
    orders.forEach(order => {
        const orderDate = new Date(order.date);
        if (
            orderDate.getDate() === today.getDate() &&
            orderDate.getMonth() === today.getMonth() &&
            orderDate.getFullYear() === today.getFullYear()
        ) {
            const hour = orderDate.getHours(); // 0-23
            const index = hour - 8;
            if (index >= 0 && index < dataTemplate.length) {
                dataTemplate[index].sales += order.total;
            }
        }
    });

    return dataTemplate;
}, [orders]);

  return (
    <ResponsiveContainer width="100%" height={250}>
      <RechartsLineChart data={salesDataByHour}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip
          contentStyle={{
            backgroundColor: 'hsl(var(--background))',
            borderColor: 'hsl(var(--border))',
          }}
        />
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
      </RechartsLineChart>
    </ResponsiveContainer>
  );
}
