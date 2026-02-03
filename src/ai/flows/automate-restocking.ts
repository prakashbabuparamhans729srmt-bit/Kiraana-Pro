'use server';

/**
 * @fileOverview Automates the restocking process using AI to forecast demand and automatically reorder inventory.
 *
 * - automateRestocking - A function that initiates the automated restocking process.
 * - AutomateRestockingInput - The input type for the automateRestocking function.
 * - AutomateRestockingOutput - The return type for the automateRestocking function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AutomateRestockingInputSchema = z.object({
  productName: z.string().describe('The name of the product to reorder.'),
  currentStock: z.number().describe('The current stock level of the product.'),
  minStockLevel: z.number().describe('The minimum acceptable stock level of the product.'),
  reorderPoint: z.number().describe('The stock level at which a reorder should be triggered.'),
  orderQuantity: z.number().describe('The quantity to reorder.'),
  supplierName: z.string().describe('The name of the supplier.'),
  deliveryTime: z.string().describe('The estimated delivery time from the supplier.'),
  averageDailyDemand: z.number().describe('The average daily demand for the product.'),
});
export type AutomateRestockingInput = z.infer<typeof AutomateRestockingInputSchema>;

const AutomateRestockingOutputSchema = z.object({
  reorderNeeded: z.boolean().describe('Whether a reorder is needed based on current stock levels and demand.'),
  reorderQuantity: z.number().describe('The quantity to reorder, adjusted for demand and delivery time.'),
  orderDetails: z.string().describe('Details of the reorder, including supplier and delivery information.'),
});
export type AutomateRestockingOutput = z.infer<typeof AutomateRestockingOutputSchema>;

export async function automateRestocking(input: AutomateRestockingInput): Promise<AutomateRestockingOutput> {
  return automateRestockingFlow(input);
}

const automateRestockingPrompt = ai.definePrompt({
  name: 'automateRestockingPrompt',
  input: {schema: AutomateRestockingInputSchema},
  output: {schema: AutomateRestockingOutputSchema},
  prompt: `You are an AI assistant that helps automate the restocking process for a kirana store.

  Based on the current stock level, minimum stock level, reorder point, order quantity, supplier, and delivery time, determine if a reorder is needed.
  Also factor in average daily demand when determining the reorder quantity.

  Product Name: {{{productName}}}
  Current Stock: {{{currentStock}}}
  Minimum Stock Level: {{{minStockLevel}}}
  Reorder Point: {{{reorderPoint}}}
  Order Quantity: {{{orderQuantity}}}
  Supplier Name: {{{supplierName}}}
  Delivery Time: {{{deliveryTime}}}
  Average Daily Demand: {{{averageDailyDemand}}}

  Consider the following:
  - A reorder is needed if the current stock is below the reorder point.
  - The reorder quantity should be sufficient to bring the stock level up to the desired level, considering the delivery time and average daily demand.
  - The output should include whether a reorder is needed, the reorder quantity, and details of the reorder including supplier and delivery information.

  Analyze the provided information and determine the values for reorderNeeded, reorderQuantity, and orderDetails. Be concise and accurate.
`,
});

const automateRestockingFlow = ai.defineFlow(
  {
    name: 'automateRestockingFlow',
    inputSchema: AutomateRestockingInputSchema,
    outputSchema: AutomateRestockingOutputSchema,
  },
  async input => {
    const {output} = await automateRestockingPrompt(input);
    return output!;
  }
);
