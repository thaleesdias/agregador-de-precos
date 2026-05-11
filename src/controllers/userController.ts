import { Response } from 'express';
import prisma from '../prismaClient';
import { AuthenticatedRequest } from '../middleware/authMiddleware';

export async function favoriteProduct(req: AuthenticatedRequest, res: Response) {
  const userId = req.userId;
  const { productId } = req.body;

  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (!productId) {
    return res.status(400).json({ message: 'Product ID is required' });
  }

  const favorite = await prisma.favorite.upsert({
    where: {
      userId_productId: {
        userId,
        productId,
      },
    },
    update: {},
    create: {
      userId,
      productId,
    },
  });

  return res.status(201).json({ message: 'Produto favoritado', favorite });
}

export async function createAlert(req: AuthenticatedRequest, res: Response) {
  const userId = req.userId;
  const { productId, targetPrice } = req.body;

  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  if (!productId || typeof targetPrice !== 'number') {
    return res.status(400).json({ message: 'Product ID and targetPrice are required' });
  }

  const alert = await prisma.alert.create({
    data: {
      userId,
      productId,
      targetPrice,
      active: true,
    },
  });

  return res.status(201).json({ message: 'Alerta criado', alert });
}

export async function removeAlert(req: AuthenticatedRequest, res: Response) {
  const userId = req.userId;
  const { id } = req.params;

  if (!userId) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const alert = await prisma.alert.findUnique({
    where: { id },
  });

  if (!alert || alert.userId !== userId) {
    return res.status(404).json({ message: 'Alert not found' });
  }

  await prisma.alert.update({
    where: { id },
    data: { active: false },
  });

  return res.json({ message: 'Alerta removido' });
}
