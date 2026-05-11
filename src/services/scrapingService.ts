import axios from 'axios';
import * as cheerio from 'cheerio';

export interface ScrapedProduct {
  name: string;
  price: number;
  url: string;
  image?: string;
  store: string;
}

export class ScrapingService {
  private userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36';

  async scrapeAmazon(searchTerm: string): Promise<ScrapedProduct[]> {
    try {
      const searchUrl = `https://www.amazon.com.br/s?k=${encodeURIComponent(searchTerm)}`;
      const response = await axios.get(searchUrl, {
        headers: {
          'User-Agent': this.userAgent,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'pt-BR,pt;q=0.8,en-US;q=0.5,en;q=0.3',
          'Accept-Encoding': 'gzip, deflate, br',
          'DNT': '1',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);
      const products: ScrapedProduct[] = [];

      // Amazon Brazil selectors (may change over time)
      $('.s-result-item').each((index, element) => {
        if (index >= 5) return; // Limit to first 5 results

        const $el = $(element);

        // Extract product name
        const name = $el.find('h2 a span').text().trim() ||
                    $el.find('.a-text-normal').first().text().trim();

        // Extract price
        const priceText = $el.find('.a-price-whole').first().text().replace('.', '').replace(',', '.') +
                         ($el.find('.a-price-fraction').first().text() || '00');
        const price = parseFloat(priceText) || 0;

        // Extract URL
        const url = $el.find('h2 a').attr('href');
        const fullUrl = url ? `https://www.amazon.com.br${url}` : '';

        // Extract image
        const image = $el.find('.s-image').attr('src');

        if (name && price > 0) {
          products.push({
            name,
            price,
            url: fullUrl,
            image,
            store: 'Amazon',
          });
        }
      });

      return products;
    } catch (error) {
      console.error('Error scraping Amazon:', error);
      return [];
    }
  }

  async scrapeMercadoLivre(searchTerm: string): Promise<ScrapedProduct[]> {
    try {
      const searchUrl = `https://lista.mercadolivre.com.br/${encodeURIComponent(searchTerm)}`;
      const response = await axios.get(searchUrl, {
        headers: {
          'User-Agent': this.userAgent,
          'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
          'Accept-Language': 'pt-BR,pt;q=0.8,en-US;q=0.5,en;q=0.3',
          'Accept-Encoding': 'gzip, deflate, br',
          'DNT': '1',
          'Connection': 'keep-alive',
          'Upgrade-Insecure-Requests': '1',
        },
        timeout: 10000,
      });

      const $ = cheerio.load(response.data);
      const products: ScrapedProduct[] = [];

      // Mercado Livre selectors (may change over time)
      $('.ui-search-layout__item').each((index, element) => {
        if (index >= 5) return; // Limit to first 5 results

        const $el = $(element);

        // Extract product name
        const name = $el.find('.ui-search-item__title').text().trim();

        // Extract price
        const priceText = $el.find('.andes-money-amount__fraction').first().text().replace('.', '').replace(',', '.');
        const price = parseFloat(priceText) || 0;

        // Extract URL
        const url = $el.find('.ui-search-link').attr('href') || '';

        // Extract image
        const image = $el.find('.ui-search-result-image__element').attr('data-src') ||
                     $el.find('.ui-search-result-image__element img').attr('src');

        if (name && price > 0) {
          products.push({
            name,
            price,
            url,
            image,
            store: 'Mercado Livre',
          });
        }
      });

      return products;
    } catch (error) {
      console.error('Error scraping Mercado Livre:', error);
      return [];
    }
  }

  async scrapeAllStores(searchTerm: string): Promise<ScrapedProduct[]> {
    const [amazonProducts, mercadoLivreProducts] = await Promise.allSettled([
      this.scrapeAmazon(searchTerm),
      this.scrapeMercadoLivre(searchTerm),
    ]);

    const allProducts: ScrapedProduct[] = [];

    if (amazonProducts.status === 'fulfilled') {
      allProducts.push(...amazonProducts.value);
    }

    if (mercadoLivreProducts.status === 'fulfilled') {
      allProducts.push(...mercadoLivreProducts.value);
    }

    return allProducts;
  }
}

export const scrapingService = new ScrapingService();