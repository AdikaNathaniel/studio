'use server';

import { z } from 'zod';
import { predictBirdActivity, PredictBirdActivityOutput } from '@/ai/flows/predict-bird-activity';

const WeatherSchema = z.object({
  temperature: z.coerce.number().min(-50, 'Too cold').max(100, 'Too hot'),
  humidity: z.coerce.number().min(0, 'Cannot be negative').max(100, 'Cannot exceed 100'),
  rainfall: z.coerce.number().min(0, 'Cannot be negative'),
});

type State = {
  message?: string | null;
  result?: PredictBirdActivityOutput | null;
};

export async function predictBirdActivityAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = WeatherSchema.safeParse({
    temperature: formData.get('temperature'),
    humidity: formData.get('humidity'),
    rainfall: formData.get('rainfall'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid input. Please check the values.',
    };
  }

  try {
    const result = await predictBirdActivity(validatedFields.data);
    return { result };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to get prediction. Please try again later.',
    };
  }
}
