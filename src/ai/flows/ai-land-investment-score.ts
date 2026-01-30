// This file implements the Genkit flow for predicting land investment scores, confidence ratings, and future price estimates.

'use server';

/**
 * @fileOverview AI-powered land investment score prediction flow.
 *
 * - predictLandInvestmentScore - Predicts the investment score, confidence, and future price of a land listing.
 * - PredictLandInvestmentScoreInput - The input type for the predictLandInvestmentScore function.
 * - PredictLandInvestmentScoreOutput - The return type for the predictLandInvestmentScore function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictLandInvestmentScoreInputSchema = z.object({
  location: z.string().describe('The location of the land.'),
  sizeAcres: z.number().describe('The size of the land in acres.'),
  currentPrice: z.number().describe('The current price of the land.'),
  soilFertilityScore: z.number().describe('The soil fertility score of the land (0-100).'),
  waterAvailabilityIndex: z.number().describe('The water availability index of the land (0-100).'),
  sustainabilityIndex: z.number().describe('The sustainability index of the land (0-100).'),
});
export type PredictLandInvestmentScoreInput = z.infer<typeof PredictLandInvestmentScoreInputSchema>;

const PredictLandInvestmentScoreOutputSchema = z.object({
  investmentScore: z.number().describe('The AI-predicted investment score for the land (0-100).'),
  confidenceRating: z.string().describe('The confidence rating of the prediction (Low, Medium, High).'),
  futurePriceEstimate: z.number().describe('The AI-predicted future price of the land in one year.'),
  explanation: z.string().describe('Explanation of why the land was recommended'),
});
export type PredictLandInvestmentScoreOutput = z.infer<typeof PredictLandInvestmentScoreOutputSchema>;

export async function predictLandInvestmentScore(
  input: PredictLandInvestmentScoreInput
): Promise<PredictLandInvestmentScoreOutput> {
  return predictLandInvestmentScoreFlow(input);
}

const predictLandInvestmentScorePrompt = ai.definePrompt({
  name: 'predictLandInvestmentScorePrompt',
  input: {schema: PredictLandInvestmentScoreInputSchema},
  output: {schema: PredictLandInvestmentScoreOutputSchema},
  prompt: `You are an AI real estate investment advisor. Analyze the land characteristics and provide an investment score, confidence rating, and future price estimate.\n\nLand Location: {{{location}}}\nLand Size (Acres): {{{sizeAcres}}}\nCurrent Price: {{{currentPrice}}}\nSoil Fertility Score: {{{soilFertilityScore}}}\nWater Availability Index: {{{waterAvailabilityIndex}}}\nSustainability Index: {{{sustainabilityIndex}}}\n\nConsider these factors when predicting the investment score, confidence, and future price. Provide a brief explanation of your recommendation.\n\nInvestment Score (0-100): A higher score indicates a better investment.\nConfidence Rating (Low, Medium, High): Indicates the certainty of the prediction.\nFuture Price Estimate: Predicted price in one year.\nExplanation: Justify the recommendation, referencing the provided factors.\n\nFollow the instructions carefully and provide output in JSON format.`,
});

const predictLandInvestmentScoreFlow = ai.defineFlow(
  {
    name: 'predictLandInvestmentScoreFlow',
    inputSchema: PredictLandInvestmentScoreInputSchema,
    outputSchema: PredictLandInvestmentScoreOutputSchema,
  },
  async input => {
    const {output} = await predictLandInvestmentScorePrompt(input);
    return output!;
  }
);
