import { Slider, Products, ProductsUi, ShoppingBag } from './modules';

async function bootstrap() {
  const slider = new Slider();
  const products = new Products();

  await slider.init();
  await products.load();

  const productsUi = new ProductsUi('.latest__items');
  productsUi.appendProducts(
    products.productsList
      .slice(0, 6)
      .map((product) => products.generateProductCard(product))
      .join('')
  );

  const shoppingBag = new ShoppingBag();
  shoppingBag.init(products.productsList);
}

bootstrap();
