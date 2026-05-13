import { Request, Response } from 'express';
import prisma from '../prismaClient';

export async function getProducts(req: Request, res: Response) {
  const minPrice = req.query.minPrice ? Number(req.query.minPrice) : undefined;
  const maxPrice = req.query.maxPrice ? Number(req.query.maxPrice) : undefined;
  const sort = req.query.sort === 'price_desc' ? 'price_desc' : 'price_asc';

  const where: any = {};

  if (minPrice !== undefined || maxPrice !== undefined) {
    where.prices = {
      some: {
        price: {
          ...(minPrice !== undefined ? { gte: minPrice } : {}),
          ...(maxPrice !== undefined ? { lte: maxPrice } : {}),
        },
      },
    };
  }

  const products = await prisma.product.findMany({
    where,
    include: {
      prices: {
        include: {
          store: true,
        },
      },
    },
  });

  const sortedProducts = products.sort((a, b) => {
    const getMinPrice = (product: typeof products[number]) => {
      const values = product.prices.map((price) => price.price);
      return values.length ? Math.min(...values) : Number.POSITIVE_INFINITY;
    };

    const aPrice = getMinPrice(a);
    const bPrice = getMinPrice(b);

    if (sort === 'price_desc') {
      return bPrice - aPrice;
    }

    return aPrice - bPrice;
  });

  return res.json(sortedProducts);
}

export async function createProduct(req: Request, res: Response) {
  const { name, description } = req.body;

  if (!name) {
    return res.status(400).json({ message: 'Nome do produto é obrigatório' });
  }

  const existingProduct = await prisma.product.findUnique({
    where: { name },
  });

  if (existingProduct) {
    return res.status(409).json({ message: 'Produto com este nome já existe' });
  }

  const product = await prisma.product.create({
    data: {
      name,
      description,
    },
  });

  return res.status(201).json({ message: 'Produto criado com sucesso', product });
}

export async function addProductPrice(req: Request, res: Response) {
  const { id } = req.params;
  const { storeId, price, url, image } = req.body;

  if (!storeId || !price) {
    return res.status(400).json({ message: 'storeId e price são obrigatórios' });
  }

  const product = await prisma.product.findUnique({
    where: { id },
  });

  if (!product) {
    return res.status(404).json({ message: 'Produto não encontrado' });
  }

  const store = await prisma.store.findUnique({
    where: { id: storeId },
  });

  if (!store) {
    return res.status(404).json({ message: 'Loja não encontrada' });
  }

  const productPrice = await prisma.productPrice.create({
    data: {
      productId: id,
      storeId,
      price: Number(price),
      url,
      image,
    },
    include: {
      store: true,
    },
  });

  return res.status(201).json({ message: 'Preço adicionado com sucesso', productPrice });
}

export async function getProductById(req: Request, res: Response) {
  const { id } = req.params;

  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      prices: {
        include: {
          store: true,
        },
      },
      favorites: true,
      alerts: true,
    },
  });

  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  return res.json(product);
}

export async function getProductHistory(req: Request, res: Response) {
  const { id } = req.params;

  const history = await prisma.productPrice.findMany({
    where: { productId: id },
    include: {
      store: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
    take: 20,
  });

  return res.json(history);
}
