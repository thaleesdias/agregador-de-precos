import { Router } from 'express';
import { scrapeProducts, scrapeAndSaveProducts } from '../controllers/scrapingController';

const router = Router();

router.get('/scrape', scrapeProducts);
router.post('/scrape-and-save', scrapeAndSaveProducts);

export default router;