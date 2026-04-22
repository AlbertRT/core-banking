import { Request, Response, NextFunction } from 'express';
import { accountService } from '../services/account.service';
import { createAccountSchema, updateAccountSchema } from '../validations/account.validation';

export const accountController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await accountService.getAll();
            res.status(200).json({ message: 'Success', data });
        } catch (err) {
            next(err);
        }
    },

    getById: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await accountService.getById(req.params.id as string);
            res.status(200).json({ message: 'Success', data });
        } catch (err) {
            next(err);
        }
    },

    getByCustomerId: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await accountService.getByCustomerId(req.params.customer_id as string);
            res.status(200).json({ message: 'Success', data });
        } catch (err) {
            next(err);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = createAccountSchema.safeParse(req.body);
            if (!parsed.success) {
                res.status(400).json({ message: 'Validation error', errors: parsed.error.flatten() });
                return;
            }
            const data = await accountService.create(parsed.data);
            res.status(201).json({ message: 'Account created', data });
        } catch (err) {
            next(err);
        }
    },

    update: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = updateAccountSchema.safeParse(req.body);
            if (!parsed.success) {
                res.status(400).json({ message: 'Validation error', errors: parsed.error.flatten() });
                return;
            }
            const data = await accountService.update(req.params.id as string, parsed.data);
            res.status(200).json({ message: 'Account updated', data });
        } catch (err) {
            next(err);
        }
    },

    delete: async (req: Request, res: Response, next: NextFunction) => {
        try {
            await accountService.delete(req.params.id as string);
            res.status(200).json({ message: 'Account closed' });
        } catch (err) {
            next(err);
        }
    },
};