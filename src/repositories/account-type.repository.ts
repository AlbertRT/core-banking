import prisma from "../lib/prisma";
import { CreateAccountTypeDTO, UpdateAccountTypeDTO } from '../validations/account-type.validation';

export const accountTypeRepository = {
    findAll: () => {
        return prisma.account_types.findMany({
            orderBy: { created_at: "desc" }
        })
    },

    findById: (id: string) => {
        return prisma.account_types.findUnique({
            where: { id },
        });
    },

    findByCode: (code: string) => {
        return prisma.account_types.findUnique({
            where: { code },
        });
    },

    create: (data: CreateAccountTypeDTO) => {
        return prisma.account_types.create({ data });
    },

    update: (id: string, data: UpdateAccountTypeDTO) => {
        return prisma.account_types.update({
            where: { id },
            data,
        });
    },

    delete: (id: string) => {
        return prisma.account_types.delete({
            where: { id },
        });
    },
};