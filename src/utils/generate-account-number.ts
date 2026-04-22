import { customAlphabet } from 'nanoid';

const nanoid = customAlphabet('0123456789', 16);

export const generateAccountNumber = (): string => {
    return nanoid();
};