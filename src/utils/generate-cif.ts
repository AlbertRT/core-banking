import { customAlphabet } from 'nanoid';

const nanoid = customAlphabet('0123456789', 11);

export const generateCIF = (): string => {
    return nanoid();
};