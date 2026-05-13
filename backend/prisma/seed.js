"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const prisma = new client_1.PrismaClient();
async function main() {
    const user = await prisma.user.upsert({
        where: { email: 'admin@example.com' },
        update: {},
        create: {
            email: 'admin@example.com',
            password: 'password123',
            name: 'Admin'
        }
    });
    const store = await prisma.store.upsert({
        where: { url: 'https://example-store.com' },
        update: {},
        create: {
            name: 'Example Store',
            url: 'https://example-store.com'
        }
    });
    const product = await prisma.product.upsert({
        where: { name: 'Exemplo de Produto' },
        update: {},
        create: {
            name: 'Exemplo de Produto',
            description: 'Produto de demonstração para o agregador.'
        }
    });
    await prisma.productStore.upsert({
        where: { id: 'product-store-example' },
        update: {},
        create: {
            id: 'product-store-example',
            productId: product.id,
            storeId: store.id
        }
    });
    await prisma.productPrice.create({
        data: {
            productId: product.id,
            storeId: store.id,
            price: 199.9,
            url: 'https://example-store.com/produto-exemplo',
            image: 'https://example-store.com/produto-exemplo.jpg'
        }
    });
    await prisma.alert.create({
        data: {
            userId: user.id,
            productId: product.id,
            targetPrice: 150.0,
            active: true
        }
    });
}
main()
    .catch((error) => {
    console.error(error);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map