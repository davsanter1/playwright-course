import {test, expect} from '@playwright/test';
import {ProductsPage} from './page-object/Products.Page.js';  
import { Navigation } from "./page-object/Navigation.js";

test.only("new user full journey", async ({page}) => {
    const productsPage = new ProductsPage(page);
    await productsPage.visit();
    await productsPage.addProductToBasket(0);
    await productsPage.addProductToBasket(1);
    await productsPage.addProductToBasket(2);
    const navigation = new Navigation(page);
   // await page.pause();
});