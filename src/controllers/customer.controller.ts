import {Request, Response, NextFunction} from 'express';
import {customerService} from '../services/customer.service';
import {createCustomerSchema, updateCustomerSchema} from '../validations/customer.validation';
import {id} from "zod/locales";

export const customerController = {
    getAll: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await customerService.getAll();
            res.status(200).json({message: 'Success', data});
        } catch (err) {
            next(err);
        }
    },

    getById: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = await customerService.getById(req.params.id as string);
            res.status(200).json({message: 'Success', data});
        } catch (err) {
            next(err);
        }
    },

    create: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = createCustomerSchema.safeParse(req.body);
            if (!parsed.success) {
                res.status(400).json({message: 'Validation error', errors: parsed.error.flatten()});
                return;
            }
            const data = await customerService.create(parsed.data);
            res.status(201).json(
                {
                    message: 'Customer created', data: {
                        id: data.id,
                        fullname: data.full_name,
                        identity_type: data.identity_type,
                        birth_date: data.birth_date,
                        kyc_status: data.kyc_status,
                        customer_status: data.customer_status
                    }
                }
            );
        } catch (err) {
            next(err);
        }
    },

    update: async (req: Request, res: Response, next: NextFunction) => {
        try {
            const parsed = updateCustomerSchema.safeParse(req.body);
            if (!parsed.success) {
                res.status(400).json({message: 'Validation error', errors: parsed.error.flatten()});
                return;
            }
            const data = await customerService.update(req.params.id as string, parsed.data);
            res.status(200).json({message: 'Customer updated', data});
        } catch (err) {
            next(err);
        }
    },
};