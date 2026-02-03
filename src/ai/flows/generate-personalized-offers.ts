'use server';

/**
 * @fileOverview A personalized offer generation AI agent.
 *
 * - generatePersonalizedOffers - A function that handles the generation of personalized offers.
 * - GeneratePersonalizedOffersInput - The input type for the generatePersonalizedOffers function.
 * - GeneratePersonalizedOffersOutput - The return type for the generatePersonalizedOffers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedOffersInputSchema = z.object({
  customerName: z.string().describe('The name of the customer.'),
  purchaseHistory: z.string().describe('The purchase history of the customer.'),
  customerPreferences: z.string().describe('The known preferences of the customer.'),
});

export type GeneratePersonalizedOffersInput = z.infer<
  typeof GeneratePersonalizedOffersInputSchema
>;

const GeneratePersonalizedOffersOutputSchema = z.object({
  offer: z.string().describe('The personalized offer for the customer.'),
  reasoning: z.string().describe('The reasoning behind the offer.'),
});

export type GeneratePersonalizedOffersOutput = z.infer<
  typeof GeneratePersonalizedOffersOutputSchema
>;

export async function generatePersonalizedOffers(
  input: GeneratePersonalizedOffersInput
): Promise<GeneratePersonalizedOffersOutput> {
  return generatePersonalizedOffersFlow(input);
}

const generatePersonalizedOffersPrompt = ai.definePrompt({
  name: 'generatePersonalizedOffersPrompt',
  input: {schema: GeneratePersonalizedOffersInputSchema},
  output: {schema: GeneratePersonalizedOffersOutputSchema},
  prompt: `You are an AI assistant that helps generate personalized offers for customers of a Kirana store.

  Analyze the purchase history and customer preferences to create a compelling offer.

  Customer Name: {{{customerName}}}
  Purchase History: {{{purchaseHistory}}}
  Customer Preferences: {{{customerPreferences}}}

  Generate a personalized offer and explain the reasoning behind it.
`,
});

const generatePersonalizedOffersFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedOffersFlow',
    inputSchema: GeneratePersonalizedOffersInputSchema,
    outputSchema: GeneratePersonalizedOffersOutputSchema,
  },
  async input => {
    const {output} = await generatePersonalizedOffersPrompt(input);
    return output!;
  }
);
