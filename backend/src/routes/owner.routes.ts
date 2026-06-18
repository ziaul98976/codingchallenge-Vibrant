import { Router } from 'express';
import { getOwnerDashboard } from '../controllers/owner.controller';
import { authenticateToken } from '../middlewares/auth.middleware';
import { requireRole } from '../middlewares/role.middleware';

const router = Router();

router.use(authenticateToken);
router.use(requireRole(['STORE_OWNER']));

router.get('/dashboard', getOwnerDashboard);

export default router;
