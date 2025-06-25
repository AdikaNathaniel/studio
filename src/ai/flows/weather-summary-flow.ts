'use server';
/**
 * @fileOverview A flow to get and summarize the weather forecast.
 *
 * - getWeatherSummary - A function that gets the weather and provides a summary.
 * - WeatherSummaryInput - The input type for the getWeatherSummary function.
 * - WeatherSummaryOutput - The return type for the getWeatherSummary function.
 */

import { ai } from '@/ai/genkit';
import { getWeatherForecastTool } from '@/ai/tools/get-weather-forecast';
import { z } from 'genkit';

export const WeatherSummaryInputSchema = z.object({
  latitude: z.number().describe('The latitude for the weather forecast.'),
  longitude: z.number().describe('The longitude for the weather forecast.'),
});
export type WeatherSummaryInput = z.infer<typeof WeatherSummaryInputSchema>;

const ForecastDataSchema = z.object({
  date: z.string().describe('The date of the forecast in ISO format.'),
  tempHigh: z.number().describe('The high temperature in Celsius.'),
  tempLow: z.number().describe('The low temperature in Celsius.'),
  precipitation: z.number().describe('The precipitation amount in mm.'),
  condition: z.string().describe('A brief description of the weather condition.'),
});

export const WeatherSummaryOutputSchema = z.object({
  summary: z.string().describe('A farmer-friendly summary of the upcoming week\'s weather, highlighting key events like rain, high winds, or significant temperature changes.'),
  forecast: z.array(ForecastDataSchema).describe('The structured 7-day forecast data.'),
});
export type WeatherSummaryOutput = z.infer<typeof WeatherSummaryOutputSchema>;

export async function getWeatherSummary(input: WeatherSummaryInput): Promise<WeatherSummaryOutput> {
  return weatherSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'weatherSummaryPrompt',
  tools: [getWeatherForecastTool],
  input: { schema: WeatherSummaryInputSchema },
  output: { schema: WeatherSummaryOutputSchema },
  prompt: `You are a helpful agricultural assistant. The user wants to know the weather forecast for their farm at latitude: {{{latitude}}}, longitude: {{{longitude}}}.
  
  1. Use the getWeatherForecast tool to get the 7-day forecast for the provided coordinates.
  2. Analyze the forecast data you receive from the tool.
  3. Based on the data, generate a concise, farmer-friendly summary. Highlight important events like upcoming rain, frost risks (if temperatures are low), high wind speeds, or drastic temperature shifts.
  4. Also, return the structured forecast data you received from the tool.
  
  Do not make up weather data. Only use the data returned by the tool. Address the user in a helpful and direct tone.`,
});


const weatherSummaryFlow = ai.defineFlow(
  {
    name: 'weatherSummaryFlow',
    inputSchema: WeatherSummaryInputSchema,
    outputSchema: WeatherSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    if (!output) {
      throw new Error("The AI model did not return a valid output.");
    }
    return output;
  }
);
