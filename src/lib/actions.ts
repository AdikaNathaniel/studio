'use server';

import { getWeatherSummary } from '@/ai/flows/weather-summary-flow';
import type { WeatherSummaryOutput } from '@/ai/types';

type State = {
  message?: string | null;
  result?: WeatherSummaryOutput | null;
};

// Default coordinates for the farm. In a real app, you would get these from user settings.
const FARM_LATITUDE = 36.7783;
const FARM_LONGITUDE = -119.4179;

export async function getWeatherForecastAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const result = await getWeatherSummary({ latitude: FARM_LATITUDE, longitude: FARM_LONGITUDE });
    return { result };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to get weather forecast. Please try again later.',
    };
  }
}
