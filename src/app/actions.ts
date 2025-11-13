// @/app/actions.ts
'use server';

import { personalizeConsultationRequest } from '@/ai/flows/personalize-consultation-requests';
import { z } from 'zod';

const consultationSchema = z.object({
  businessNeeds: z
    .string()
    .min(50, 'Please describe your business needs in at least 50 characters.'),
});

export type FormState = {
  message: string;
  personalizedRequest?: string;
  isError: boolean;
  timestamp?: number;
};

export async function handleConsultationRequest(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = consultationSchema.safeParse({
    businessNeeds: formData.get('businessNeeds'),
  });

  if (!validatedFields.success) {
    return {
      message: validatedFields.error.errors.map((e) => e.message).join(', '),
      isError: true,
    };
  }

  try {
    const result = await personalizeConsultationRequest(validatedFields.data);
    return {
      message:
        'Success! Your personalized consultation request has been generated.',
      personalizedRequest: result.personalizedRequest,
      isError: false,
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error(error);
    return {
      message:
        'An error occurred while generating your request. Please try again later.',
      isError: true,
    };
  }
}
