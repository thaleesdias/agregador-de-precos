import { Router } from 'express';
import { createProduct, getProductById, getProductHistory, getProducts, addProductPrice } from '../controllers/productController';

const router = Router();

router.get('/', getProducts);
router.post('/', createProduct);
router.get('/:id/history', getProductHistory);
router.get('/:id', getProductById);
router.post('/:id/prices', addProductPrice);

export default router;
