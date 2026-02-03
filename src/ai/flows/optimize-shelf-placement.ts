'use server';

/**
 * @fileOverview This file defines a Genkit flow for optimizing shelf placement in a Kirana store.
 *
 * The flow takes sales data as input and suggests optimal shelf placements to maximize sales and improve customer experience.
 * It exports the OptimizeShelfPlacementInput and OptimizeShelfPlacementOutput types, and the optimizeShelfPlacement function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define the input schema for the flow
const OptimizeShelfPlacementInputSchema = z.object({
  salesData: z
    .string()
    .describe(
      'Sales data for the store, including product names, sales quantities, and shelf locations.'
    ),
  storeLayout: z
    .string()
    .describe(
      'Description of the store layout, including shelf positions and aisle arrangements.'
    ),
  customerMovementPatterns: z
    .string()
    .optional()
    .describe(
      'Optional data on customer movement patterns within the store, such as popular routes.'
    ),
});

export type OptimizeShelfPlacementInput = z.infer<typeof OptimizeShelfPlacementInputSchema>;

// Define the output schema for the flow
const OptimizeShelfPlacementOutputSchema = z.object({
  shelfPlacementRecommendations: z.string().describe('Recommendations for shelf placement.'),
  reasoning: z.string().describe('The reasoning behind the recommendations.'),
});

export type OptimizeShelfPlacementOutput = z.infer<typeof OptimizeShelfPlacementOutputSchema>;

// Define the Genkit prompt
const optimizeShelfPlacementPrompt = ai.definePrompt({
  name: 'optimizeShelfPlacementPrompt',
  input: {schema: OptimizeShelfPlacementInputSchema},
  output: {schema: OptimizeShelfPlacementOutputSchema},
  prompt: `You are an expert retail consultant specializing in optimizing shelf placement for Kirana stores.

  Based on the following information, provide specific recommendations for shelf placement to maximize sales and improve customer experience.

  Sales Data:
  {{salesData}}

  Store Layout:
  {{storeLayout}}

  Customer Movement Patterns (if available):
  {{#if customerMovementPatterns}}
  {{customerMovementPatterns}}
  {{else}}
  Not available.
  {{/if}}

  Provide clear and actionable shelf placement recommendations, along with the reasoning behind each recommendation.`,
});

// Define the Genkit flow
const optimizeShelfPlacementFlow = ai.defineFlow(
  {
    name: 'optimizeShelfPlacementFlow',
    inputSchema: OptimizeShelfPlacementInputSchema,
    outputSchema: OptimizeShelfPlacementOutputSchema,
  },
  async input => {
    const {output} = await optimizeShelfPlacementPrompt(input);
    return output!;
  }
);

/**
 * Analyzes sales data and suggests optimal shelf placements for products.
 * @param input - The input data for shelf placement optimization.
 * @returns The shelf placement recommendations and reasoning.
 */
export async function optimizeShelfPlacement(input: OptimizeShelfPlacementInput): Promise<OptimizeShelfPlacementOutput> {
  return optimizeShelfPlacementFlow(input);
}
