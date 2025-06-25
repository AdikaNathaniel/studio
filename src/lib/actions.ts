'use server';

import { predictBirdActivity, PredictBirdActivityOutput } from '@/ai/flows/predict-bird-activity';
import { mockDetectionFrequency } from './mock-data';

type State = {
  message?: string | null;
  result?: PredictBirdActivityOutput | null;
};

export async function predictBirdActivityAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  // We use the mock detection frequency data directly.
  try {
    const result = await predictBirdActivity({ detectionFrequency: mockDetectionFrequency });
    return { result };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to get prediction. Please try again later.',
    };
  }
}
