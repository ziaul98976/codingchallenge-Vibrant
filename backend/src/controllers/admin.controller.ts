import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../index';
import { z } from 'zod';

const userSchema = z.object({
  name: z.string().min(20).max(60),
  email: z.string().email(),
  password: z.string().min(8).max(16).regex(/^(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).*$/),
  address: z.string().max(400),
  role: z.enum(['ADMIN', 'USER', 'STORE_OWNER']).optional()
});

const storeSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  address: z.string()
});

export const getDashboard = async (req: Request, res: Response) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching dashboard data' });
  }
};

export const addUser = async (req: Request, res: Response) => {
  try {
    const data = userSchema.parse(req.body);
    const existing = await prisma.user.findUnique({ where: { email: data.email } });
    if (existing) return res.status(400).json({ message: 'Email already exists' });
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({ data: { ...data, password: hashedPassword } });
    res.json({ message: 'User added', user });
  } catch (error) {
    res.status(400).json({ error });
  }
};

export const addStore = async (req: Request, res: Response) => {
  try {
    const data = storeSchema.parse(req.body);
    const store = await prisma.store.create({ data });
    res.json({ message: 'Store added', store });
  } catch (error) {
    res.status(400).json({ error });
  }
};

export const getStores = async (req: Request, res: Response) => {
  try {
    // Add logic to calculate avg rating or pull from store if cached
    const stores = await prisma.store.findMany({
      include: { ratings: true }
    });
    
    const storesWithRating = stores.map(store => {
      const sum = store.ratings.reduce((acc, r) => acc + r.score, 0);
      const avg = store.ratings.length ? sum / store.ratings.length : 0;
      return { ...store, averageRating: avg };
    });
    
    res.json(storesWithRating);
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: { id: true, name: true, email: true, address: true, role: true, storeId: true }
    });
    res.json(users);
  } catch (error) {
    res.status(500).json({ error });
  }
};
