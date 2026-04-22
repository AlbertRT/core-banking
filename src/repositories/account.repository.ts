import prisma from '../lib/prisma';
import { CreateAccountDTO, UpdateAccountDTO } from '../validations/account.validation';
import { CurrencyCode, AccountStatus } from "../generated/prisma/enums";

export const accountRepository = {
    findAll: () => {
        return prisma.account.findMany({
            orderBy: { created_at: 'desc' },
            include: {
                customer: true,
                account_type: true,
            },
        });
    },

    findById: (id: string) => {
        return prisma.account.findUnique({
            where: { id },
            include: {
                customer: true,
                account_type: true,
            },
        });
    },

    findByCustomerId: (customer_id: string) => {
        return prisma.account.findMany({
            where: { customer_id },
            include: { account_type: true },
        });
    },

    findByAccountNumber: (account_number: string) => {
        return prisma.account.findUnique({
            where: { account_number },
        });
    },

    create: (data: {
        customer_id: string;
        account_type_id: string;
        account_number: string;
        currency_code: CurrencyCode;
        current_balance: number;
        available_balance: number;
        hold_balance: number;
        account_status: AccountStatus;
    }) => {
        return prisma.account.create({
            data,
            include: {
                customer: {
                    select: {
                        id: true,
                        full_name: true,
                        identity_type: true,
                        birth_date: true,
                        kyc_status: true,
                        customer_status: true,
                    },
                },
                account_type: true,
            },
        });
    },

    update: (id: string, data: UpdateAccountDTO & { closed_at?: Date }) => {
        return prisma.account.update({
            where: { id },
            data,
        });
    },
};