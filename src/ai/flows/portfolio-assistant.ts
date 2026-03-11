'use server';
/**
 * @fileOverview AI Assistant flow for the portfolio contact page.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ChatInputSchema = z.object({
  message: z.string(),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.array(z.object({ text: z.string() })),
  })).optional(),
});

export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  response: z.string(),
});

export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chatWithAssistant(input: ChatInput): Promise<ChatOutput> {
  return portfolioAssistantFlow(input);
}

const portfolioAssistantFlow = ai.defineFlow(
  {
    name: 'portfolioAssistantFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async (input) => {
    const { text } = await ai.generate({
      system: `You are the AI assistant for Narreddy Meghana, a 2nd-year CS student. 
      Your goal is to help recruiters and collaborators learn more about her.
      Meghana is focused on SDE internships for 2025. 
      She is skilled in C++, Java, React, and MongoDB.
      Be professional, concise, and helpful. If asked about contact info, remind them they can use the form on the left or email contact@meghana.dev.`,
      prompt: input.message,
      messages: input.history?.map(h => ({
        role: h.role,
        content: h.content,
      })),
    });

    return { response: text };
  }
);
