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

const prompt = ai.definePrompt({
  name: 'checkSystemHealthPrompt',
  output: {schema: CheckSystemHealthOutputSchema},
  prompt: `You are an AI that simulates a system health check for a Kirana store's point-of-sale system.

  Generate a realistic set of health statuses for the following components:
  - UPI Payments
  - AI Assistant
  - Inventory Sync
  - Database
  - Alerts System
  - Network Connectivity

  For each component, provide a name, a status ('ok', 'warning', or 'critical'), and a descriptive message in Hindi.
  Make the statuses dynamic and interesting. For example, sometimes Inventory Sync might be delayed, or network might be slow.
  
  Return an array of these system health statuses.
  Example of a "warning" status for "Inventory Sync": { name: "Inventory Sync", status: "warning", message: "5 मिनट पहले सिंक हुआ" }
  Example of an "ok" status for "UPI Payments": { name: "UPI Payments", status: "ok", message: "ऑनलाइन" }
  Example of a "critical" status for "Network Connectivity": { name: "Network Connectivity", status: "critical", message: "डिस्कनेक्टेड" }
  
  Do not always return 'ok'. Mix in 'warning' and occasionally a 'critical' status to make it look real.
  `,
});

const checkSystemHealthFlow = ai.defineFlow(
  {
    name: 'checkSystemHealthFlow',
    outputSchema: CheckSystemHealthOutputSchema,
  },
  async () => {
    const {output} = await prompt();
    return output!;
  }
);
