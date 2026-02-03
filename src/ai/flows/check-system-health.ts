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

  Generate a set of health statuses for the following components:
  - UPI Payments
  - AI Assistant
  - Inventory Sync
  - Database
  - Alerts System
  - Network Connectivity

  For each component, you MUST provide a status of 'ok' and a descriptive message in Hindi indicating that it is online and working correctly.
  For example, for "UPI Payments", the message could be "ऑनलाइन". For other systems, it could be "चालू है" or "ठीक से काम कर रहा है".
  
  Return an array of these system health statuses, all with a status of 'ok'.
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
