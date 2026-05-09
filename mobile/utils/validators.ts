import { z } from 'zod';

export const otpDestinationSchema = z.object({
  email: z.string().email('Enter a valid email'),
});

export const otpCodeSchema = z.object({
  code: z.string().min(4, 'Enter the code').max(6, 'Code is too long'),
});

export type OtpDestinationFormValues = z.infer<typeof otpDestinationSchema>;
export type OtpCodeFormValues = z.infer<typeof otpCodeSchema>;
