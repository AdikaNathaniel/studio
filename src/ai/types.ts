import { z } from 'zod';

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
