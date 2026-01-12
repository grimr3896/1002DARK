'use server';

/**
 * @fileOverview A Genkit flow to tailor document requirements based on the job role.
 *
 * - tailorDocumentRequirements - A function that tailors the document requirements for a specific job role.
 * - TailorDocumentRequirementsInput - The input type for the tailorDocumentRequirements function.
 * - TailorDocumentRequirementsOutput - The return type for the tailorDocumentRequirements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TailorDocumentRequirementsInputSchema = z.object({
  jobRole: z.string().describe('The job role for which to tailor document requirements.'),
});
export type TailorDocumentRequirementsInput = z.infer<typeof TailorDocumentRequirementsInputSchema>;

const TailorDocumentRequirementsOutputSchema = z.object({
  requiredDocuments: z
    .array(z.string())
    .describe('The list of required documents tailored for the job role.'),
});
export type TailorDocumentRequirementsOutput = z.infer<typeof TailorDocumentRequirementsOutputSchema>;

export async function tailorDocumentRequirements(
  input: TailorDocumentRequirementsInput
): Promise<TailorDocumentRequirementsOutput> {
  return tailorDocumentRequirementsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'tailorDocumentRequirementsPrompt',
  input: {schema: TailorDocumentRequirementsInputSchema},
  output: {schema: TailorDocumentRequirementsOutputSchema},
  prompt: `You are an expert HR assistant. Your task is to tailor the list of required documents for a job application based on the job role.

  Consider base documents (Passport, National ID, Birth certificate, CV, Passport photo, Police clearance, Medical report) and add role-specific documents.

  Return a list of documents that are required for the following job role: {{{jobRole}}}.`,
});

const tailorDocumentRequirementsFlow = ai.defineFlow(
  {
    name: 'tailorDocumentRequirementsFlow',
    inputSchema: TailorDocumentRequirementsInputSchema,
    outputSchema: TailorDocumentRequirementsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
