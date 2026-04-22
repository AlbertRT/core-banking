import { Router } from 'express';
import accountTypeRoute from './account-type.route';
import accountRoute from './account.route';
import customerRoute from './customer.route';

const router = Router();

router.use('/account-types', accountTypeRoute);
router.use('/accounts', accountRoute);
router.use('/customers', customerRoute);

export default router;