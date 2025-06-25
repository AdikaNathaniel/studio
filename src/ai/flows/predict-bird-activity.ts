// predict-bird-activity.ts
'use server';

/**
 * @fileOverview Predicts potential bird activity based on weather sensor data.
 *
 * - predictBirdActivity - A function that predicts bird activity.
 * - PredictBirdActivityInput - The input type for the predictBirdActivity function.
 * - PredictBirdActivityOutput - The return type for the predictBirdActivity function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictBirdActivityInputSchema = z.object({
  temperature: z.number().describe('The current temperature in Celsius.'),
  humidity: z.number().describe('The current humidity as a percentage.'),
  rainfall: z.number().describe('The rainfall in millimeters.'),
});

export type PredictBirdActivityInput = z.infer<typeof PredictBirdActivityInputSchema>;

const PredictBirdActivityOutputSchema = z.object({
  activityLevel: z
    .enum(['low', 'medium', 'high'])
    .describe('The predicted bird activity level.'),
  reasoning: z.string().describe('The reasoning behind the prediction.'),
});

export type PredictBirdActivityOutput = z.infer<typeof PredictBirdActivityOutputSchema>;

export async function predictBirdActivity(input: PredictBirdActivityInput): Promise<PredictBirdActivityOutput> {
  return predictBirdActivityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictBirdActivityPrompt',
  input: {schema: PredictBirdActivityInputSchema},
  output: {schema: PredictBirdActivityOutputSchema},
  prompt: `You are an expert in predicting bird activity based on weather data.

  Given the following weather conditions, predict the bird activity level (low, medium, or high) and explain your reasoning.

  Temperature: {{temperature}} Celsius
  Humidity: {{humidity}}%
  Rainfall: {{rainfall}} mm

  Respond with the activity level and reasoning in the following JSON format:
  { "activityLevel": "<low|medium|high>", "reasoning": "explanation" }`,
});

const predictBirdActivityFlow = ai.defineFlow(
  {
    name: 'predictBirdActivityFlow',
    inputSchema: PredictBirdActivityInputSchema,
    outputSchema: PredictBirdActivityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
