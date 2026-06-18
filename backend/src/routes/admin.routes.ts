import { Router } from 'express';
import { getDashboard, addUser, addStore, getStores, getUsers } from '../controllers/admin.controller';
import { authenticateToken } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';

const router = Router();

router.use(authenticateToken);
router.use(requireRole(['ADMIN']));

router.get('/dashboard', getDashboard);
router.post('/users', addUser);
router.post('/stores', addStore);
router.get('/stores', getStores);
router.get('/users', getUsers);

export default router;
