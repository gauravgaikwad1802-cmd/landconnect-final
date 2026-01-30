'use server';
/**
 * @fileOverview AI-powered land recommendation flow.
 * 
 * This file defines a Genkit flow that recommends the top 3 best land listings based on user input.
 * - recommendLands - A function that takes user preferences and returns recommended land listings.
 * - LandRecommendationInput - The input type for the recommendLands function.
 * - LandRecommendationOutput - The return type for the recommendLands function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LandRecommendationInputSchema = z.object({
  budget: z.number().describe('The user\u2019s budget for the land.'),
  location: z.string().describe('The user\u2019s preferred location for the land.'),
  purpose: z
    .enum(['Agriculture', 'Housing', 'Industry'])
    .describe('The intended use of the land.'),
});
export type LandRecommendationInput = z.infer<typeof LandRecommendationInputSchema>;

const LandRecommendationOutputSchema = z.object({
  recommendations: z.array(
    z.object({
      landId: z.string().describe('The ID of the recommended land listing.'),
      matchScore: z.number().describe('A score indicating how well the land matches the user\u2019s criteria.'),
      explanation: z.string().describe('An explanation of why this land was recommended.'),
    })
  ).describe('The top 3 land recommendations.'),
});
export type LandRecommendationOutput = z.infer<typeof LandRecommendationOutputSchema>;

export async function recommendLands(input: LandRecommendationInput): Promise<LandRecommendationOutput> {
  return recommendLandsFlow(input);
}

const recommendLandsPrompt = ai.definePrompt({
  name: 'recommendLandsPrompt',
  input: {schema: LandRecommendationInputSchema},
  output: {schema: LandRecommendationOutputSchema},
  prompt: `Based on the user's budget of {{budget}}, preferred location of {{location}}, and intended use for {{purpose}}, recommend the top 3 best land listings.\n\nReturn the recommendations in the following JSON format:\n\n\`\`\`
{
  "recommendations": [
    {
      "landId": "<land_id_1>",
      "matchScore": <match_score_1>,
      "explanation": "<explanation_1>"
    },
    {
      "landId": "<land_id_2>",
      "matchScore": <match_score_2>,
      "explanation": "<explanation_2>"
    },
    {
      "landId": "<land_id_3>",
      "matchScore": <match_score_3>,
      "explanation": "<explanation_3>"
    }
  ]
}
\`\`\`\n
Ensure that the land IDs are valid and that the match scores and explanations are relevant to the user's criteria.  Do not include any additional text.  The JSON MUST validate against the LandRecommendationOutputSchema.  Double quote all strings in the JSON.  Return only valid JSON.\n`,
});

const recommendLandsFlow = ai.defineFlow(
  {
    name: 'recommendLandsFlow',
    inputSchema: LandRecommendationInputSchema,
    outputSchema: LandRecommendationOutputSchema,
  },
  async input => {
    const {output} = await recommendLandsPrompt(input);
    return output!;
  }
);
