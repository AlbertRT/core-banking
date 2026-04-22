import prisma from '../lib/prisma';
import { CreateCustomerDTO, UpdateCustomerDTO } from '../validations/customer.validation';
import { CustomerStatus, KYCStatus } from '../generated/prisma/client';

export const customerRepository = {
    findAll: () => {
        return prisma.customers.findMany({
            orderBy: { created_at: 'desc' },
        });
    },

    findById: (id: string) => {
        return prisma.customers.findUnique({
            where: { id },
        });
    },

    findByCif: (cif_number: string) => {
        return prisma.customers.findUnique({
            where: { cif_number },
        });
    },

    findByIdentityNumber: (identity_number: string) => {
        return prisma.customers.findUnique({
            where: { identity_number },
        });
    },

    findByEmail: (email: string) => {
        return prisma.customers.findUnique({
            where: { email },
        });
    },

    findByPhoneNumber: (phone_number: string) => {
        return prisma.customers.findUnique({
            where: { phone_number },
        });
    },

    create: (data: CreateCustomerDTO & { cif_number: string; kyc_status: KYCStatus; customer_status: CustomerStatus }) => {
        return prisma.customers.create({ data: {
                ...data,
                birth_date: new Date(data.birth_date),
            }});
    },

    update: (id: string, data: UpdateCustomerDTO) => {
        return prisma.customers.update({
            where: { id },
            data: {
                ...data,
                ...(data.birth_date && { birth_date: new Date(data.birth_date) }),
            },
        });
    },
};