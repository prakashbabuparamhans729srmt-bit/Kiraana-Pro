'use server';

/**
 * @fileOverview A system health check AI agent.
 *
 * - checkSystemHealth - A function that performs a simulated system health check.
 * - SystemHealthStatus - The type for a single system health status.
 * - CheckSystemHealthOutput - The return type for the checkSystemHealth function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SystemHealthStatusSchema = z.object({
  name: z.string().describe('The name of the system component.'),
  status: z.enum(['ok', 'warning', 'critical']).describe('The status of the component.'),
  message: z.string().describe('A message describing the status.'),
});
export type SystemHealthStatus = z.infer<typeof SystemHealthStatusSchema>;

const CheckSystemHealthOutputSchema = z.array(SystemHealthStatusSchema);
export type CheckSystemHealthOutput = z.infer<typeof CheckSystemHealthOutputSchema>;

export async function checkSystemHealth(): Promise<CheckSystemHealthOutput> {
  return checkSystemHealthFlow();
}

const checkSystemHealthFlow = ai.defineFlow(
  {
    name: 'checkSystemHealthFlow',
    outputSchema: CheckSystemHealthOutputSchema,
  },
  async () => {
    // Always return 'ok' status for all systems to keep them in "chalu mode".
    return [
      { name: 'UPI Payments', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'AI Assistant', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Inventory Sync', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Database', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Alerts System', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Network Connectivity', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Billing Counter', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Entrance Camera', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Order Processing', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Customer Management', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Marketplace Sync', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'WhatsApp Chat', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Supplier API', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Delivery Tracking', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Financial Ledger', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Multi-Store Connect', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Restocking AI Flow', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Shelf Optimizer AI Flow', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Personalized Offers AI Flow', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
      { name: 'Kirana Assistant AI Flow', status: 'ok', message: 'एकदम मस्त चल रहा है! ✅' },
    ];
  }
);
