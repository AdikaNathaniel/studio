'use server';

import { predictBirdActivity } from '@/ai/flows/predict-bird-activity';
import type { PredictBirdActivityOutput } from '@/ai/flows/predict-bird-activity';
import { mockDetectionFrequency } from '@/lib/mock-data';

type PredictBirdActivityState = {
  message?: string | null;
  result?: PredictBirdActivityOutput | null;
};

export async function predictBirdActivityAction(
  prevState: PredictBirdActivityState,
  formData: FormData
): Promise<PredictBirdActivityState> {
  try {
    // In a real app, you might fetch this data dynamically.
    const result = await predictBirdActivity({ detectionFrequency: mockDetectionFrequency });
    return { result };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to predict bird activity. Please try again later.',
    };
  }
}
