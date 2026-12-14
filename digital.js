// Chapter 83 - one class built on another
import { Product } from "./shop-classes.js";

// a digital product IS a product, plus a file size
export class DigitalProduct extends Product {
    constructor(name, price, sizeMB) {
        super(name, price, 0);
        this.sizeMB = sizeMB;
    }
    // a download never sells out
    inStock() {
        return true;
    }
}