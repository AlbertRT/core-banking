import { z } from 'zod';
import { AccountStatus, CurrencyCode } from '../generated/prisma/enums';

export const createAccountSchema = z.object({
    customer_id: z.string().uuid(),
    account_type_id: z.string().uuid(),
    currency_code: z.nativeEnum(CurrencyCode),
    initial_deposit: z.number().positive(),
});

export const updateAccountSchema = z.object({
    account_status: z.nativeEnum(AccountStatus).optional(),
    account_type_id: z.string().uuid().optional(),
});

export type CreateAccountDTO = z.infer<typeof createAccountSchema>;
export type UpdateAccountDTO = z.infer<typeof updateAccountSchema>;