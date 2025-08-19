import * as cartService from './services/cart.js';
import createItem from "./services/item.js"

const myCart = [];
const myWhishList = [];

console.log("Welcome to the your Breno Cart")

const item1 = await createItem("hotwheels Mercedez G63 ", 20.99, 1);
const item2 = await createItem("hotwheels lamborghini", 39.99, 3);

await cartService.addItem(myCart, item1);
await cartService.addItem(myCart, item2);


await cartService.removeItem(myCart, item2);

await cartService.displaycart(myCart);

// Deletei dois itens do carrinho 
//await cartService.deleteItem(myCart, item2.name);
//await cartService.deleteItem(myCart, item1.name);


await cartService.calculateTotal(myCart);