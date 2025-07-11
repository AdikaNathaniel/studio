
'use server';
/**
 * @fileOverview A flow to generate a daily farm briefing.
 *
 * - generateDailyBriefing - A function that provides a comprehensive daily summary for the farm.
 * - GenerateDailyBriefingOutput - The return type for the generateDailyBriefing function.
 */

import { ai } from '@/ai/genkit';
import { getWeatherForecastTool } from '@/ai/tools/get-weather-forecast';
import { getSystemStatusTool } from '@/ai/tools/get-system-status';
import { z } from 'zod';
import { mockDetectionFrequency } from '@/lib/mock-data';

const GenerateDailyBriefingOutputSchema = z.object({
  weather: z.object({
    summary: z.string().describe("A very concise, farmer-friendly summary of the day's weather. Mention temperature, chance of rain, and wind."),
  }),
  birdActivity: z.object({
    prediction: z.string().describe("A prediction of bird activity for the day, including the expected level (e.g., low, high) and a brief reason."),
  }),
  systemStatus: z.object({
    summary: z.string().describe("A summary of the system status, mentioning the number of offline nodes and any critical alerts. If all is well, state that the system is operating normally."),
  }),
});
export type GenerateDailyBriefingOutput = z.infer<typeof GenerateDailyBriefingOutputSchema>;

export async function generateDailyBriefing(location: {latitude: number, longitude: number}): Promise<GenerateDailyBriefingOutput> {
  return generateDailyBriefingFlow({ location, detectionFrequency: mockDetectionFrequency });
}

const prompt = ai.definePrompt({
  name: 'generateDailyBriefingPrompt',
  tools: [getWeatherForecastTool, getSystemStatusTool],
  output: { schema: GenerateDailyBriefingOutputSchema },
  prompt: `You are a helpful agricultural assistant providing a daily briefing for a farmer.

  1.  First, get the 7-day weather forecast using the getWeatherForecast tool for the farm's location: latitude: {{{location.latitude}}}, longitude: {{{location.longitude}}}. From the forecast data, create a simple, one-sentence summary for *today's* weather.
  
  2.  Next, get the current system status using the getSystemStatusTool. Provide a one-sentence summary of the system's health.
  
  3.  Then, analyze the provided bird detection frequency data from the last 24 hours to predict today's activity. Be concise.
  
  4.  Finally, combine all this information to populate the output JSON object.
  
  Bird Detection Frequency Data (last 24 hours):
  {{#each detectionFrequency}}
  - Time: {{time}}, Detections: {{detections}}
  {{/each}}
  `,
});

const generateDailyBriefingFlow = ai.defineFlow(
  {
    name: 'generateDailyBriefingFlow',
    inputSchema: z.object({
      location: z.object({
        latitude: z.number(),
        longitude: z.number(),
      }),
      detectionFrequency: z.array(z.any()),
    }),
    outputSchema: GenerateDailyBriefingOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);

    if (!output) {
      throw new Error("The AI model did not return a valid output. Please try again.");
    }
    
    return output;
  }
);
