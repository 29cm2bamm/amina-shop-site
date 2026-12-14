// Chapter 82 - older ways to build objects
import { money } from "./price-tools.js";

// a factory function builds and returns an object
export function makeProduct(name, price, stock) {
    return { name: name, price: price, stock: stock };
}

// a constructor function, used with new
export function OldProduct(name, price, stock) {
    this.name = name;
    this.price = price;
    this.stock = stock;
}

// methods go on the shared prototype
OldProduct.prototype.label = function () {
    return this.name + " - " + money(this.price);
};
OldProduct.prototype.inStock = function () {
    return this.stock > 0;
};