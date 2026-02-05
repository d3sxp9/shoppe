import { Products, ProductsUi, ShoppingBag } from './modules';

async function bootstrap() {
  const products = new Products();

  await products.load();

  const productsUi = new ProductsUi('.catalog__items');
  productsUi.appendProducts(
    products.productsList
      .map((product) => products.generateProductCard(product))
      .join('')
  );

  const shoppingBag = new ShoppingBag();
  shoppingBag.init(products.productsList);
}

bootstrap();
