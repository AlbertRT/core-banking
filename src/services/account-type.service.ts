import { accountTypeRepository } from '../repositories/account-type.repository';
import { CreateAccountTypeDTO, UpdateAccountTypeDTO } from '../validations/account-type.validation';

export const accountTypeService = {
    getAll: async () => {
        return accountTypeRepository.findAll();
    },

    getById: async (id: string) => {
        const accountType = await accountTypeRepository.findById(id);
        if (!accountType) throw new Error('Account type not found');
        return accountType;
    },

    create: async (data: CreateAccountTypeDTO) => {
        const existing = await accountTypeRepository.findByCode(data.code);
        if (existing) throw new Error(`Code ${data.code} already exists`);
        return accountTypeRepository.create(data);
    },

    update: async (id: string, data: UpdateAccountTypeDTO) => {
        await accountTypeService.getById(id);

        if (data.code) {
            const existing = await accountTypeRepository.findByCode(data.code);
            if (existing && existing.id !== id) throw new Error(`Code ${data.code} already exists`);
        }

        return accountTypeRepository.update(id, data);
    },

    delete: async (id: string) => {
        await accountTypeService.getById(id);
        return accountTypeRepository.delete(id);
    },
};