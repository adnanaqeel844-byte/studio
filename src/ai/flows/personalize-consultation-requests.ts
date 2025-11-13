'use server';

/**
 * @fileOverview This file defines a Genkit flow for personalizing consultation requests based on user input.
 *
 * The flow takes business needs as input and generates a personalized consultation request.
 * @interface PersonalizeConsultationInput - Represents the input schema for the personalization process.
 * @interface PersonalizeConsultationOutput - Represents the output schema, containing the personalized request.
 * @function personalizeConsultationRequest - The main function to trigger the flow.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeConsultationInputSchema = z.object({
  businessNeeds: z
    .string()
    .describe(
      'A detailed description of the enterprise business needs and requirements for cloud services.'
    ),
});
export type PersonalizeConsultationInput = z.infer<
  typeof PersonalizeConsultationInputSchema
>;

const PersonalizeConsultationOutputSchema = z.object({
  personalizedRequest: z
    .string()
    .describe(
      'A personalized consultation request tailored to the specific business needs, including key areas to address and potential solutions.'
    ),
});
export type PersonalizeConsultationOutput = z.infer<
  typeof PersonalizeConsultationOutputSchema
>;

export async function personalizeConsultationRequest(
  input: PersonalizeConsultationInput
): Promise<PersonalizeConsultationOutput> {
  return personalizeConsultationFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeConsultationPrompt',
  input: {schema: PersonalizeConsultationInputSchema},
  output: {schema: PersonalizeConsultationOutputSchema},
  prompt: `You are an AI assistant designed to generate personalized consultation requests for ApexCloud, a cloud service provider, based on the business needs of enterprise clients.

  Given the following description of business needs, create a personalized consultation request that outlines key areas ApexCloud should address and potential solutions they should propose.

  Business Needs: {{{businessNeeds}}}
  \n  Personalized Consultation Request:`,
});

const personalizeConsultationFlow = ai.defineFlow(
  {
    name: 'personalizeConsultationFlow',
    inputSchema: PersonalizeConsultationInputSchema,
    outputSchema: PersonalizeConsultationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
