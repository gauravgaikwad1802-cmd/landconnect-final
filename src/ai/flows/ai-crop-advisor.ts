'use server';
/**
 * @fileOverview AI-powered crop suitability and yield prediction flow.
 *
 * - predictCropSuitability - Suggests best crops and predicts profit based on soil/water data.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropAdvisorInputSchema = z.object({
  soilPH: z.number().describe('The pH level of the soil.'),
  soilFertility: z.number().describe('The fertility score (0-100).'),
  waterAvailability: z.enum(['Low', 'Moderate', 'High']).describe('Water availability index.'),
  location: z.string().describe('District and state for climatic context.'),
});
export type CropAdvisorInput = z.infer<typeof CropAdvisorInputSchema>;

const CropAdvisorOutputSchema = z.object({
  recommendedCrops: z.array(z.object({
    name: z.string().describe('Name of the crop.'),
    suitabilityScore: z.number().describe('0-100 score of how well it fits this land.'),
    expectedYield: z.string().describe('Yield estimate (e.g., 20 tons/acre).'),
    estimatedProfitPerAcre: z.number().describe('Expected profit in INR.'),
    reason: z.string().describe('Why this crop is suitable.'),
  })),
  environmentalWarnings: z.array(z.string()).describe('Potential risks like soil salinity or water scarcity.'),
});
export type CropAdvisorOutput = z.infer<typeof CropAdvisorOutputSchema>;

export async function predictCropSuitability(input: CropAdvisorInput): Promise<CropAdvisorOutput> {
  return cropAdvisorFlow(input);
}

const cropAdvisorPrompt = ai.definePrompt({
  name: 'cropAdvisorPrompt',
  input: {schema: CropAdvisorInputSchema},
  output: {schema: CropAdvisorOutputSchema},
  prompt: `You are an expert Indian agricultural scientist. Analyze the following land data and provide a detailed crop suitability report.

Location: {{{location}}}
Soil pH: {{{soilPH}}}
Soil Fertility Score: {{{soilFertility}}}/100
Water Availability: {{{waterAvailability}}}

Based on this, suggest the top 3-4 crops. Consider seasonal patterns in Maharashtra/India.
Provide yield estimates and potential profit per acre in INR.
Highlight any environmental warnings.

Output in valid JSON format only.`,
});

const cropAdvisorFlow = ai.defineFlow(
  {
    name: 'cropAdvisorFlow',
    inputSchema: CropAdvisorInputSchema,
    outputSchema: CropAdvisorOutputSchema,
  },
  async input => {
    const {output} = await cropAdvisorPrompt(input);
    return output!;
  }
);
