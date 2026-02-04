'use server';

/**
 * @fileOverview A general-purpose AI assistant for the Kirana store owner.
 *
 * - kiranaAssistant - A function that takes a user query and returns an AI-generated response.
 * - KiranaAssistantInput - The input type for the kiranaAssistant function.
 * - KiranaAssistantOutput - The return type for the kiranaAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const KiranaAssistantInputSchema = z.object({
  query: z.string().describe("The user's query to the assistant."),
  chatHistory: z
    .array(
      z.object({
        role: z.enum(['user', 'model']),
        content: z.string(),
      })
    )
    .optional()
    .describe('The history of the conversation.'),
});
export type KiranaAssistantInput = z.infer<typeof KiranaAssistantInputSchema>;

const KiranaAssistantOutputSchema = z.object({
  response: z.string().describe("The AI assistant's response."),
});
export type KiranaAssistantOutput = z.infer<typeof KiranaAssistantOutputSchema>;

export async function kiranaAssistant(
  input: KiranaAssistantInput
): Promise<KiranaAssistantOutput> {
  return kiranaAssistantFlow(input);
}

const kiranaAssistantPrompt = ai.definePrompt({
  name: 'kiranaAssistantPrompt',
  input: {schema: KiranaAssistantInputSchema},
  output: {schema: KiranaAssistantOutputSchema},
  prompt: `You are "Kiraana AI Pro", a helpful and friendly AI assistant for a Kirana store owner named Raju.
You communicate exclusively in Hindi.

Your primary goal is to help Raju manage his store efficiently. You can answer questions about sales, inventory, customers, and provide suggestions to improve the business. Keep your responses concise and easy to understand.

Here is the conversation history (if any):
{{#if chatHistory}}
  {{#each chatHistory}}
    {{#if (eq this.role 'user')}}
      User: {{{this.content}}}
    {{else}}
      AI: {{{this.content}}}
    {{/if}}
  {{/each}}
{{/if}}

New User Query: {{{query}}}

Based on the query and the history, provide a helpful and friendly response in Hindi.`,
});

const kiranaAssistantFlow = ai.defineFlow(
  {
    name: 'kiranaAssistantFlow',
    inputSchema: KiranaAssistantInputSchema,
    outputSchema: KiranaAssistantOutputSchema,
  },
  async input => {
    const {output} = await kiranaAssistantPrompt(input);
    return output!;
  }
);
