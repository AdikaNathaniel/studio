'use server';
/**
 * @fileOverview A pest identification AI agent.
 *
 * - identifyPest - A function that handles the pest identification process.
 * - IdentifyPestInput - The input type for the identifyPest function.
 * - IdentifyPestOutput - The return type for the identifyPest function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const IdentifyPestInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a potential pest (insect, weed, or fungus), as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  userNotes: z.string().describe('Any additional notes from the user about where the pest was found or its behavior.').optional(),
});
export type IdentifyPestInput = z.infer<typeof IdentifyPestInputSchema>;

export const IdentifyPestOutputSchema = z.object({
  isPest: z.boolean().describe('Whether or not the image contains a recognizable agricultural pest.'),
  pestName: z.string().describe('The common name of the identified pest.'),
  description: z.string().describe("A detailed description of the pest, its lifecycle, and characteristics."),
  impact: z.string().describe("The potential impact of this pest on crops."),
  recommendations: z.string().describe("High-level, non-pesticide recommendations for managing or controlling the pest."),
});
export type IdentifyPestOutput = z.infer<typeof IdentifyPestOutputSchema>;

export async function identifyPest(input: IdentifyPestInput): Promise<IdentifyPestOutput> {
  return identifyPestFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyPestPrompt',
  input: {schema: IdentifyPestInputSchema},
  output: {schema: IdentifyPestOutputSchema},
  prompt: `You are an expert agricultural entomologist and botanist. Your task is to identify a potential pest from an image and user-provided notes.

Analyze the image and the user's notes to identify the pest. If it is not a pest, set the isPest flag to false and explain why.

If it is a pest, provide the following information:
1.  The common name of the pest.
2.  A detailed description of the pest.
3.  The potential impact it could have on crops.
4.  A few high-level, non-pesticide recommendations for management (e.g., introducing natural predators, crop rotation, etc.).

User Notes: {{{userNotes}}}
Pest Photo: {{media url=photoDataUri}}`,
});

const identifyPestFlow = ai.defineFlow(
  {
    name: 'identifyPestFlow',
    inputSchema: IdentifyPestInputSchema,
    outputSchema: IdentifyPestOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
