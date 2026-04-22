import { z } from 'zod';

export const createAccountTypeSchema = z.object({
    code: z.string().min(1).max(10),
    name: z.string().min(1).max(100),
    minimum_balance: z.number().min(0),
    admin_fee: z.number().min(0),
    interest_rate: z.number().min(0).max(100),
});

export const updateAccountTypeSchema = createAccountTypeSchema.partial();

export type CreateAccountTypeDTO = z.infer<typeof createAccountTypeSchema>;
export type UpdateAccountTypeDTO = z.infer<typeof updateAccountTypeSchema>;