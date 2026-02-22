'use server';
/**
 * @fileOverview This file implements a Genkit flow to explain AI use cases for Tata Motors.
 *
 * - explainAiUseCase - A function that generates a detailed explanation of a given AI use case.
 * - AIUseCaseExplainerInput - The input type for the explainAiUseCase function.
 * - AIUseCaseExplainerOutput - The return type for the explainAiUseCase function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIUseCaseExplainerInputSchema = z.object({
  useCaseName: z.string().describe('The name of the AI use case to explain.'),
});
export type AIUseCaseExplainerInput = z.infer<typeof AIUseCaseExplainerInputSchema>;

const AIUseCaseExplainerOutputSchema = z.object({
  technologyExplanation: z
    .string()
    .describe('A detailed explanation of the AI technology involved.'),
  strategicBenefits: z
    .string()
    .describe('Strategic benefits of this AI use case for Tata Motors.'),
  implementationConsiderations: z
    .string()
    .describe('Key implementation considerations for this AI use case.'),
});
export type AIUseCaseExplainerOutput = z.infer<typeof AIUseCaseExplainerOutputSchema>;

const prompt = ai.definePrompt({
  name: 'aiUseCaseExplainerPrompt',
  input: {schema: AIUseCaseExplainerInputSchema},
  output: {schema: AIUseCaseExplainerOutputSchema},
  prompt: `You are an expert AI consultant specializing in enterprise strategy and implementation.

Your task is to provide a comprehensive explanation for an AI use case relevant to a large automotive company like Tata Motors. The explanation should be suitable for CEO/CFO-level decision-making, covering the technology, strategic benefits, and key implementation considerations.

AI Use Case: {{{useCaseName}}}

Provide your response in a structured JSON format with the following fields:
- technologyExplanation: A detailed explanation of the underlying AI technology, including common algorithms or approaches.
- strategicBenefits: Explain the strategic advantages and value proposition for Tata Motors, quantifying impact where possible.
- implementationConsiderations: Outline the key factors for successful implementation, including data requirements, integration challenges, talent needs, and potential risks.`,
});

const aiUseCaseExplainerFlow = ai.defineFlow(
  {
    name: 'aiUseCaseExplainerFlow',
    inputSchema: AIUseCaseExplainerInputSchema,
    outputSchema: AIUseCaseExplainerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

export async function explainAiUseCase(input: AIUseCaseExplainerInput): Promise<AIUseCaseExplainerOutput> {
  return aiUseCaseExplainerFlow(input);
}
