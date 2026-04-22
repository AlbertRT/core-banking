import { Router } from 'express';
import { accountTypeController } from '../controllers/account-type.controller';

const router = Router();

router.get('/', accountTypeController.getAll);
router.get('/:id', accountTypeController.getById);
router.post('/', accountTypeController.create);
router.put('/:id', accountTypeController.update);
router.delete('/:id', accountTypeController.delete);

export default router;