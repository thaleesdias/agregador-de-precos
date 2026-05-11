import { Request, Response } from 'express';
import { scrapingService, ScrapedProduct } from '../services/scrapingService';
import prisma from '../prismaClient';

export async function scrapeProducts(req: Request, res: Response) {
  const { searchTerm } = req.query;

  if (!searchTerm || typeof searchTerm !== 'string') {
    return res.status(400).json({ message: 'searchTerm é obrigatório' });
  }

  try {
    const scrapedProducts = await scrapingService.scrapeAllStores(searchTerm);

    return res.json({
      message: 'Produtos encontrados',
      searchTerm,
      products: scrapedProducts,
      count: scrapedProducts.length,
    });
  } catch (error) {
    console.error('Error scraping products:', error);
    return res.status(500).json({ message: 'Erro ao buscar produtos' });
  }
}

export async function scrapeAndSaveProducts(req: Request, res: Response) {
  const { searchTerm, productId } = req.body;

  if (!searchTerm) {
    return res.status(400).json({ message: 'searchTerm é obrigatório' });
  }

  if (!productId) {
    return res.status(400).json({ message: 'productId é obrigatório' });
  }

  try {
    // Verificar se o produto existe
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return res.status(404).json({ message: 'Produto não encontrado' });
    }

    // Buscar produtos nas lojas
    const scrapedProducts = await scrapingService.scrapeAllStores(searchTerm);

    // Salvar preços encontrados
    const savedPrices = [];

    for (const scrapedProduct of scrapedProducts) {
      try {
        // Verificar se a loja existe, se não, criar
        let store = await prisma.store.findFirst({
          where: { name: scrapedProduct.store },
        });

        if (!store) {
          store = await prisma.store.create({
            data: {
              name: scrapedProduct.store,
              url: scrapedProduct.store === 'Amazon' ? 'https://www.amazon.com.br' : 'https://www.mercadolivre.com.br',
            },
          });
        }

        // Criar o preço
        const price = await prisma.productPrice.create({
          data: {
            productId,
            storeId: store.id,
            price: scrapedProduct.price,
            url: scrapedProduct.url,
            image: scrapedProduct.image,
          },
          include: {
            store: true,
          },
        });

        savedPrices.push(price);
      } catch (error) {
        console.error(`Error saving price for ${scrapedProduct.name}:`, error);
        // Continue with next product
      }
    }

    return res.json({
      message: 'Preços salvos com sucesso',
      searchTerm,
      product: product.name,
      savedPrices: savedPrices.length,
      prices: savedPrices,
    });
  } catch (error) {
    console.error('Error scraping and saving products:', error);
    return res.status(500).json({ message: 'Erro ao buscar e salvar produtos' });
  }
}