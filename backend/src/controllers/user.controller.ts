import { Request, Response } from 'express';
import { prisma } from '../index';
import { AuthRequest } from '../middlewares/auth.middleware';
import { z } from 'zod';

const ratingSchema = z.object({
  score: z.number().min(1).max(5),
  storeId: z.string().uuid()
});

export const getStores = async (req: AuthRequest, res: Response) => {
  try {
    const stores = await prisma.store.findMany({
      include: { ratings: true }
    });
    
    const userId = req.user?.userId;

    const formattedStores = stores.map(store => {
      const sum = store.ratings.reduce((acc, r) => acc + r.score, 0);
      const avg = store.ratings.length ? sum / store.ratings.length : 0;
      const userRating = store.ratings.find(r => r.userId === userId);
      return {
        id: store.id,
        name: store.name,
        address: store.address,
        averageRating: avg,
        userRating: userRating ? userRating.score : null
      };
    });
    
    res.json(formattedStores);
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const submitRating = async (req: AuthRequest, res: Response) => {
  try {
    const data = ratingSchema.parse(req.body);
    const userId = req.user!.userId;

    const existingRating = await prisma.rating.findUnique({
      where: { userId_storeId: { userId, storeId: data.storeId } }
    });

    if (existingRating) {
      // Update
      const updated = await prisma.rating.update({
        where: { id: existingRating.id },
        data: { score: data.score }
      });
      return res.json({ message: 'Rating updated', rating: updated });
    } else {
      // Create
      const newRating = await prisma.rating.create({
        data: {
          score: data.score,
          userId,
          storeId: data.storeId
        }
      });
      return res.json({ message: 'Rating submitted', rating: newRating });
    }
  } catch (error) {
    res.status(400).json({ error });
  }
};
