import { Response } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middlewares/auth.middleware';

export const getOwnerDashboard = async (req: AuthRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    
    // Find the store owned by the user
    const owner = await prisma.user.findUnique({
      where: { id: userId },
      include: { store: true }
    });

    if (!owner || !owner.storeId) {
      return res.status(404).json({ message: 'No store associated with this owner' });
    }

    const ratings = await prisma.rating.findMany({
      where: { storeId: owner.storeId },
      include: { user: { select: { id: true, name: true, email: true } } }
    });

    const sum = ratings.reduce((acc, r) => acc + r.score, 0);
    const averageRating = ratings.length ? sum / ratings.length : 0;

    res.json({
      store: owner.store,
      averageRating,
      ratings: ratings.map(r => ({
        user: r.user,
        score: r.score,
        date: r.createdAt
      }))
    });
  } catch (error) {
    res.status(500).json({ error });
  }
};
