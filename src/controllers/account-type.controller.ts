import { Request, Response, NextFunction } from 'express';
import { accountTypeService } from '../services/account-type.service';
import { createAccountTypeSchema, updateAccountTypeSchema } from '../validations/account-type.validation';

export const accountTypeController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await accountTypeService.getAll();
            res.status(200).json({ message: 'Success', data });
        } catch (err) {
            next(err);
        }
    },

    getById: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await accountTypeService.getById(req.params.id as string);
            res.status(200).json({ message: 'Success', data });
        } catch (err) {
            next(err);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = createAccountTypeSchema.safeParse(req.body);
            if (!parsed.success) {
                res.status(400).json({ message: 'Validation error', errors: parsed.error.flatten() });
                return;
            }
            const data = await accountTypeService.create(parsed.data);
            res.status(201).json({ message: 'Account type created', data });
        } catch (err) {
            next(err);
        }
    },

    update: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = updateAccountTypeSchema.safeParse(req.body);
            if (!parsed.success) {
                res.status(400).json({ message: 'Validation error', errors: parsed.error.flatten() });
                return;
            }
            const data = await accountTypeService.update(req.params.id as string, parsed.data);
            res.status(200).json({ message: 'Account type updated', data });
        } catch (err) {
            next(err);
        }
    },

    delete: async (req: Request, res: Response, next: NextFunction) => {
        try {
            await accountTypeService.delete(req.params.id as string);
            res.status(200).json({ message: 'Account type deleted' });
        } catch (err) {
            next(err);
        }
    },
};