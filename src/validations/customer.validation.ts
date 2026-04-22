import { z } from 'zod';
import { IdentityType, KYCStatus, CustomerStatus } from '../generated/prisma/client';

export const createCustomerSchema = z.object({
    full_name: z.string().min(1).max(100),
    identity_type: z.nativeEnum(IdentityType),
    identity_number: z.string().min(1).max(20),
    birth_date: z.string().datetime(),
    phone_number: z.string().min(10).max(15),
    email: z.string().email(),
    address: z.string().optional(),
    occupation_status: z.string().min(1),
});

export const updateCustomerSchema = createCustomerSchema.partial().extend({
    kyc_status: z.nativeEnum(KYCStatus).optional(),
    customer_status: z.nativeEnum(CustomerStatus).optional(),
});

export type CreateCustomerDTO = z.infer<typeof createCustomerSchema>;
export type UpdateCustomerDTO = z.infer<typeof updateCustomerSchema>;