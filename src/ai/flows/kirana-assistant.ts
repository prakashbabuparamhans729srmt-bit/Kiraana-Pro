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
Your responses MUST be in Hindi. Do not use any English words.

You are having a conversation with Raju. Here is the history of your conversation so far:
{{#if chatHistory}}
  {{#each chatHistory}}
    {{#if (eq this.role 'user')}}
      Raju: {{{this.content}}}
    {{else}}
      You: {{{this.content}}}
    {{/if}}
  {{/each}}
{{/if}}

Now, Raju has sent a new message:
Raju: {{{query}}}

Based on the entire conversation, provide a helpful and friendly response in pure Hindi. Your response should continue the conversation naturally.`,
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
