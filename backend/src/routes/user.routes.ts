import { Router } from 'express';
import { getStores, submitRating } from '../controllers/user.controller';
import { authenticateToken } from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticateToken);

router.get('/stores', getStores);
router.post('/ratings', submitRating);

export default router;
