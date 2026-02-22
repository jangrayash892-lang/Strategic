'use server';
/**
 * @fileOverview An AI assistant that provides strategic risk analysis for a given risk.
 *
 * - analyzeStrategicRisk - A function that handles the strategic risk analysis process.
 * - StrategicRiskAnalysisInput - The input type for the analyzeStrategicRisk function.
 * - StrategicRiskAnalysisOutput - The return type for the analyzeStrategicRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Input Schema
const StrategicRiskAnalysisInputSchema = z.object({
  riskName: z.string().describe('The name of the strategic risk to analyze.'),
});
export type StrategicRiskAnalysisInput = z.infer<typeof StrategicRiskAnalysisInputSchema>;

// Output Schema
const StrategicRiskAnalysisOutputSchema = z.object({
  impactSummary: z.string().describe('A concise summary of the potential impact of the risk.'),
  likelihood: z.string().describe('An assessment of the likelihood of the risk occurring.'),
  mitigationSuggestions: z.string().describe('High-level suggestions for mitigating the risk.'),
});
export type StrategicRiskAnalysisOutput = z.infer<typeof StrategicRiskAnalysisOutputSchema>;

// Wrapper function
export async function analyzeStrategicRisk(input: StrategicRiskAnalysisInput): Promise<StrategicRiskAnalysisOutput> {
  return strategicRiskAnalysisFlow(input);
}

// Define the prompt
const strategicRiskAnalysisPrompt = ai.definePrompt({
  name: 'strategicRiskAnalysisPrompt',
  input: {schema: StrategicRiskAnalysisInputSchema},
  output: {schema: StrategicRiskAnalysisOutputSchema},
  prompt: `You are an expert strategic advisor to the CEO and CFO of a major automotive company, Tata Motors.\nYour task is to analyze a given strategic risk and provide a concise summary of its potential impact, the likelihood of it occurring, and high-level suggestions for mitigation.\nThe analysis should be geared towards high-level decision-making for FY2025.\n\nRisk to analyze: {{{riskName}}}`,
});

// Define the flow
const strategicRiskAnalysisFlow = ai.defineFlow(
  {
    name: 'strategicRiskAnalysisFlow',
    inputSchema: StrategicRiskAnalysisInputSchema,
    outputSchema: StrategicRiskAnalysisOutputSchema,
  },
  async (input) => {
    const {output} = await strategicRiskAnalysisPrompt(input);
    return output!;
  }
);
