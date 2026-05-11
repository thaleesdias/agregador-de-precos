import { Request, Response } from 'express';
import prisma from '../prismaClient';
import { comparePasswords, hashPassword } from '../utils/hash';
import { signToken } from '../utils/jwt';

export async function registerUser(req: Request, res: Response) {
  const { email, password, name } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const exists = await prisma.user.findUnique({
    where: { email },
  });

  if (exists) {
    return res.status(409).json({ message: 'Email already in use' });
  }

  const hashedPassword = await hashPassword(password);

  const user = await prisma.user.create({
    data: {
      email,
      password: hashedPassword,
      name,
    },
  });

  const token = signToken({ userId: user.id });

  return res.status(201).json({
    message: 'User created successfully',
    user: { id: user.id, email: user.email, name: user.name },
    token,
  });
}

export async function loginUser(req: Request, res: Response) {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const validPassword = await comparePasswords(password, user.password);

  if (!validPassword) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = signToken({ userId: user.id });

  return res.json({
    message: 'Login successful',
    user: { id: user.id, email: user.email, name: user.name },
    token,
  });
}
