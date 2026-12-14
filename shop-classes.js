// Chapter 81 - classes: blueprints for shop objects
import { money } from "./price-tools.js";

export class Product {
    constructor(name, price, stock) {
        this.name = name;
        this.price = price;
        this.stock = stock;
    }
    label() {
        return this.name + " - " + money(this.price);
    }
    inStock() {
        return this.stock > 0;
    }
}

// composition: a basket HAS products
export class Basket {
    constructor() {
        this.lines = [];
    }
    add(item, count) {
        this.lines.push({ item: item, count: count });
    }
    total() {
        let sum = 0;
        for (const line of this.lines) {
            sum = sum + line.item.price * line.count;
        }
        return sum;
    }
}