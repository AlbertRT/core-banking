import { customerRepository } from '../repositories/customer.repository';
import { CreateCustomerDTO, UpdateCustomerDTO } from '../validations/customer.validation';
import { generateCIF } from '../utils/generate-cif';
import { CustomerStatus, KYCStatus } from '../generated/prisma/client';

export const customerService = {
    getAll: async () => {
        return customerRepository.findAll();
    },

    getById: async (id: string) => {
        const customer = await customerRepository.findById(id);
        if (!customer) throw new Error('Customer not found');
        return customer;
    },

    create: async (data: CreateCustomerDTO) => {
        //Cek duplikat
        const [existingIdentity, existingEmail, existingPhone] = await Promise.all([
            customerRepository.findByIdentityNumber(data.identity_number),
            customerRepository.findByEmail(data.email),
            customerRepository.findByPhoneNumber(data.phone_number),
        ]);

        if (existingIdentity) throw new Error('Identity number already registered');
        if (existingEmail) throw new Error('Email already registered');
        if (existingPhone) throw new Error('Phone number already registered');

        // Generate unique CIF
        let cif_number = generateCIF();
        let existing = await customerRepository.findByCif(cif_number);
        while (existing) {
            cif_number = generateCIF();
            existing = await customerRepository.findByCif(cif_number);
        }

        return customerRepository.create({
            ...data,
            cif_number,
            kyc_status: KYCStatus.PENDING,
            customer_status: CustomerStatus.ACTIVE
        })
    },

    update: async (id: string, data: UpdateCustomerDTO) => {
        await customerService.getById(id);
        return customerRepository.update(id, data);
    },
};