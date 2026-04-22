import { accountRepository } from '../repositories/account.repository';
import { accountTypeRepository } from '../repositories/account-type.repository';
import { CreateAccountDTO, UpdateAccountDTO } from '../validations/account.validation';
import { generateAccountNumber } from '../utils/generate-account-number';
import { AccountStatus, CurrencyCode } from '../generated/prisma/enums';

export const accountService = {
    getAll: async () => {
        return accountRepository.findAll();
    },

    getById: async (id: string) => {
        const account = await accountRepository.findById(id);
        if (!account) throw new Error('Account not found');
        return account;
    },

    getByCustomerId: async (customer_id: string) => {
        return accountRepository.findByCustomerId(customer_id);
    },

    create: async (data: CreateAccountDTO) => {
        // Validasi account type exists
        const accountType = await accountTypeRepository.findById(data.account_type_id);
        if (!accountType) throw new Error('Account type not found');

        // Generate unique account number
        let account_number = generateAccountNumber();
        let existing = await accountRepository.findByAccountNumber(account_number);
        while (existing) {
            account_number = generateAccountNumber();
            existing = await accountRepository.findByAccountNumber(account_number);
        }

        const minimum_balance = Number(accountType.minimum_balance);
        if (data.initial_deposit < minimum_balance) {
            throw new Error(`Initial deposit must be at least ${minimum_balance}`);
        }

        return accountRepository.create({
            customer_id: data.customer_id,
            account_type_id: data.account_type_id,
            account_number,
            currency_code: data.currency_code as CurrencyCode,
            current_balance: data.initial_deposit,
            available_balance: data.initial_deposit,
            hold_balance: 0,
            account_status: 'ACTIVE' as AccountStatus,
        });
    },

    update: async (id: string, data: UpdateAccountDTO) => {
        await accountService.getById(id);

        const updateData: UpdateAccountDTO & { closed_at?: Date } = { ...data };
        if (data.account_status === 'CLOSED') {
            updateData.closed_at = new Date();
        }

        return accountRepository.update(id, updateData);
    },

    delete: async (id: string) => {
        const account = await accountService.getById(id);
        if (account.account_status === 'CLOSED') {
            throw new Error('Account is already closed');
        }
        return accountRepository.update(id, {
            account_status: 'CLOSED',
            closed_at: new Date(),
        });
    },
};