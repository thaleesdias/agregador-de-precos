const baseUrl = 'http://localhost:4000';
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const nameInput = document.getElementById('name');
const authStatus = document.getElementById('authStatus');
const tokenValue = document.getElementById('tokenValue');
const createProductBtn = document.getElementById('createProductBtn');
const productNameInput = document.getElementById('productName');
const productDescriptionInput = document.getElementById('productDescription');
const createProductStatus = document.getElementById('createProductStatus');
const addPriceBtn = document.getElementById('addPriceBtn');
const priceProductIdInput = document.getElementById('priceProductId');
const priceStoreIdInput = document.getElementById('priceStoreId');
const priceValueInput = document.getElementById('priceValue');
const priceUrlInput = document.getElementById('priceUrl');
const priceImageInput = document.getElementById('priceImage');
const addPriceStatus = document.getElementById('addPriceStatus');
const scrapeBtn = document.getElementById('scrapeBtn');
const scrapeAndSaveBtn = document.getElementById('scrapeAndSaveBtn');
const scrapeSearchTermInput = document.getElementById('scrapeSearchTerm');
const scrapeProductIdInput = document.getElementById('scrapeProductId');
const scrapeStatus = document.getElementById('scrapeStatus');
const scrapedResults = document.getElementById('scrapedResults');
const loadProductsBtn = document.getElementById('loadProductsBtn');
const productsStatus = document.getElementById('productsStatus');
const productsList = document.getElementById('productsList');
const minPriceInput = document.getElementById('minPrice');
const maxPriceInput = document.getElementById('maxPrice');
const sortOrder = document.getElementById('sortOrder');
const applyFilterBtn = document.getElementById('applyFilterBtn');
const productDetail = document.getElementById('productDetail');
const favoriteBtn = document.getElementById('favoriteBtn');
const createAlertBtn = document.getElementById('createAlertBtn');
const alertPriceInput = document.getElementById('alertPrice');
const detailStatus = document.getElementById('detailStatus');

let currentToken = '';
let selectedProductId = null;

function updateAuthState(token) {
  currentToken = token;
  tokenValue.value = token || '';
  favoriteBtn.disabled = !token || !selectedProductId;
  createAlertBtn.disabled = !token || !selectedProductId;
}

async function request(path, options = {}) {
  if (!options.headers) options.headers = {};
  options.headers['Content-Type'] = 'application/json';
  if (currentToken) {
    options.headers.Authorization = `Bearer ${currentToken}`;
  }

  const response = await fetch(`${baseUrl}${path}`, options);
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new Error(data?.message || 'Erro na requisição');
  }
  return data;
}

async function registerUser() {
  authStatus.textContent = 'Registrando...';
  try {
    const data = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        email: emailInput.value,
        password: passwordInput.value,
        name: nameInput.value,
      }),
    });
    authStatus.textContent = 'Registrado com sucesso.';
    updateAuthState(data.token);
  } catch (error) {
    authStatus.textContent = error.message;
  }
}

async function loginUser() {
  authStatus.textContent = 'Autenticando...';
  try {
    const data = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        email: emailInput.value,
        password: passwordInput.value,
      }),
    });
    authStatus.textContent = 'Login realizado.';
    updateAuthState(data.token);
  } catch (error) {
    authStatus.textContent = error.message;
  }
}

function buildProductCard(product) {
  const container = document.createElement('div');
  container.className = 'product-card';

  const minPrice = product.prices.length
    ? Math.min(...product.prices.map((price) => price.price)).toFixed(2)
    : 'N/A';

  container.innerHTML = `
    <strong>${product.name}</strong>
    <div>${product.description || ''}</div>
    <div><strong>Menor preço:</strong> R$ ${minPrice}</div>
    <button type="button" data-id="${product.id}">Ver detalhes</button>
  `;

  const button = container.querySelector('button');
  button.addEventListener('click', () => loadProductDetails(product.id));

  return container;
}

async function loadProducts() {
  productsStatus.textContent = 'Carregando produtos...';
  productsList.innerHTML = '';
  try {
    const params = new URLSearchParams();
    if (minPriceInput.value) params.set('minPrice', minPriceInput.value);
    if (maxPriceInput.value) params.set('maxPrice', maxPriceInput.value);
    params.set('sort', sortOrder.value);
    const data = await request(`/products?${params.toString()}`);
    productsStatus.textContent = `Foram encontrados ${data.length} produtos.`;
    productsList.innerHTML = '';
    const grid = document.createElement('div');
    grid.className = 'products-grid';
    data.forEach((product) => grid.appendChild(buildProductCard(product)));
    productsList.appendChild(grid);
  } catch (error) {
    productsStatus.textContent = error.message;
  }
}

async function loadProductDetails(productId) {
  detailStatus.textContent = 'Carregando detalhes...';
  productDetail.innerHTML = '';
  try {
    const product = await request(`/products/${productId}`);
    selectedProductId = product.id;
    updateAuthState(currentToken);
    const history = await request(`/products/${productId}/history`);

    const detailHtml = `
      <div><strong>Nome:</strong> ${product.name}</div>
      <div><strong>Descrição:</strong> ${product.description || '—'}</div>
      <div><strong>Preços registrados:</strong> ${product.prices.length}</div>
      <div><strong>Histórico:</strong></div>
      <ul>${history
        .slice(0, 10)
        .map(
          (item) => `<li>R$ ${item.price.toFixed(2)} — ${new Date(item.createdAt).toLocaleString()} (${item.store.name})</li>`,
        )
        .join('')}</ul>
    `;

    productDetail.innerHTML = detailHtml;
    favoriteBtn.disabled = !currentToken;
    createAlertBtn.disabled = !currentToken;
    detailStatus.textContent = 'Detalhes carregados.';
  } catch (error) {
    detailStatus.textContent = error.message;
  }
}

async function favoriteCurrentProduct() {
  if (!selectedProductId) return;
  detailStatus.textContent = 'Favoritando...';
  try {
    await request('/users/favorites', {
      method: 'POST',
      body: JSON.stringify({ productId: selectedProductId }),
    });
    detailStatus.textContent = 'Produto favoritado com sucesso.';
  } catch (error) {
    detailStatus.textContent = error.message;
  }
}

async function createAlert() {
  if (!selectedProductId) return;
  detailStatus.textContent = 'Criando alerta...';
  try {
    await request('/users/alerts', {
      method: 'POST',
      body: JSON.stringify({
        productId: selectedProductId,
        targetPrice: Number(alertPriceInput.value),
      }),
    });
    detailStatus.textContent = 'Alerta criado com sucesso.';
  } catch (error) {
    detailStatus.textContent = error.message;
  }
}

async function createProduct() {
  createProductStatus.textContent = 'Criando produto...';
  try {
    const data = await request('/products', {
      method: 'POST',
      body: JSON.stringify({
        name: productNameInput.value,
        description: productDescriptionInput.value,
      }),
    });
    createProductStatus.textContent = 'Produto criado com sucesso!';
    productNameInput.value = '';
    productDescriptionInput.value = '';
    // Recarregar lista de produtos
    loadProducts();
  } catch (error) {
    createProductStatus.textContent = error.message;
  }
}

async function addProductPrice() {
  addPriceStatus.textContent = 'Adicionando preço...';
  try {
    const data = await request(`/products/${priceProductIdInput.value}/prices`, {
      method: 'POST',
      body: JSON.stringify({
        storeId: priceStoreIdInput.value,
        price: Number(priceValueInput.value),
        url: priceUrlInput.value,
        image: priceImageInput.value || undefined,
      }),
    });
    addPriceStatus.textContent = 'Preço adicionado com sucesso!';
    priceProductIdInput.value = '';
    priceStoreIdInput.value = '';
    priceValueInput.value = '';
    priceUrlInput.value = '';
    priceImageInput.value = '';
    // Recarregar lista de produtos
    loadProducts();
  } catch (error) {
    addPriceStatus.textContent = error.message;
  }
}

async function scrapeProducts() {
  scrapeStatus.textContent = 'Buscando preços...';
  scrapedResults.innerHTML = '';

  try {
    const data = await request(`/api/scrape?searchTerm=${encodeURIComponent(scrapeSearchTermInput.value)}`);
    scrapeStatus.textContent = `Encontrados ${data.count} produtos`;

    if (data.products.length > 0) {
      const resultsHtml = data.products.map(product => `
        <div class="product-item">
          <strong>${product.name}</strong><br>
          <span>Preço: R$ ${product.price.toFixed(2)}</span><br>
          <span>Loja: ${product.store}</span><br>
          <a href="${product.url}" target="_blank">Ver produto</a>
        </div>
      `).join('');
      scrapedResults.innerHTML = resultsHtml;
    } else {
      scrapedResults.innerHTML = '<p>Nenhum produto encontrado.</p>';
    }
  } catch (error) {
    scrapeStatus.textContent = 'Erro ao buscar preços';
    scrapedResults.innerHTML = `<p>Erro: ${error.message}</p>`;
  }
}

async function scrapeAndSaveProducts() {
  scrapeStatus.textContent = 'Buscando e salvando preços...';
  scrapedResults.innerHTML = '';

  if (!scrapeProductIdInput.value) {
    scrapeStatus.textContent = 'Erro: ID do produto é obrigatório';
    return;
  }

  try {
    const data = await request('/api/scrape-and-save', {
      method: 'POST',
      body: JSON.stringify({
        searchTerm: scrapeSearchTermInput.value,
        productId: scrapeProductIdInput.value,
      }),
    });

    scrapeStatus.textContent = `Salvos ${data.savedPrices} preços para "${data.product}"`;

    const resultsHtml = data.prices.map(price => `
      <div class="product-item">
        <strong>Preço salvo: R$ ${price.price.toFixed(2)}</strong><br>
        <span>Loja: ${price.store.name}</span><br>
        <a href="${price.url}" target="_blank">Ver produto</a>
      </div>
    `).join('');
    scrapedResults.innerHTML = resultsHtml;

    // Limpar campos
    scrapeSearchTermInput.value = '';
    scrapeProductIdInput.value = '';

    // Recarregar lista de produtos
    loadProducts();
  } catch (error) {
    scrapeStatus.textContent = 'Erro ao buscar e salvar preços';
    scrapedResults.innerHTML = `<p>Erro: ${error.message}</p>`;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('registerBtn').addEventListener('click', registerUser);
  document.getElementById('loginBtn').addEventListener('click', loginUser);
  createProductBtn.addEventListener('click', createProduct);
  addPriceBtn.addEventListener('click', addProductPrice);
  scrapeBtn.addEventListener('click', scrapeProducts);
  scrapeAndSaveBtn.addEventListener('click', scrapeAndSaveProducts);
  loadProductsBtn.addEventListener('click', loadProducts);
  applyFilterBtn.addEventListener('click', loadProducts);
  favoriteBtn.addEventListener('click', favoriteCurrentProduct);
  createAlertBtn.addEventListener('click', createAlert);
});
