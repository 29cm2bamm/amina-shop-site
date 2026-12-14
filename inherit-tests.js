// Chapter 83 - tests for inheritance
import { Product, Basket } from "./shop-classes.js";
import { DigitalProduct } from "./digital.js";
import { CartLine } from "./cart-line.js";
import { saleMixin } from "./sale-mixin.js";
import { GiftCard } from "./gift-card.js";
import { orderNumbers } from "./order-numbers.js";

const results = document.getElementById("results");

function check(name, actual, expected) {
    const row = document.createElement("li");
    if (actual === expected) {
        row.textContent = "PASS " + name;
    } else {
        row.textContent = "FAIL " + name;
        row.textContent += ": expected " + expected;
        row.textContent += ", got " + actual;
    }
    results.append(row);
}

const ebook = new DigitalProduct("JS e-book", 12, 5);
check("ebook name", ebook.name, "JS e-book");
check("ebook size", ebook.sizeMB, 5);

// methods inherited from Product
check("ebook label", ebook.label(), "JS e-book - £12");
check("ebook in stock", ebook.inStock(), true);

// instanceof: made from this class or a child of it?
const phone = new Product("Galaxy S8", 499, 3);
const isProduct = ebook instanceof Product;
check("is a Product", isProduct, true);
const isDigital = ebook instanceof DigitalProduct;
check("is digital", isDigital, true);
const phoneDigital = phone instanceof DigitalProduct;
check("phone not digital", phoneDigital, false);
check("phone in stock", phone.inStock(), true);

// a basket HAS products: composition, not extends
const basket = new Basket();
basket.add(ebook, 2);
basket.add(phone, 1);
check("mixed basket", basket.total(), 523);

// Chapter 84 - getters and setters
const line = new CartLine(ebook, 3);
check("line total", line.total, 36);
line.quantity = -2;
check("blocks negative", line.quantity, 1);

// outside code uses get and set, not #quantity
check("read through get", line.quantity, 1);
line.quantity = 4;
check("set to four", line.quantity, 4);
check("new total", line.total, 48);
const fresh = new CartLine(phone, 0);
check("starts at one", fresh.quantity, 1);

// Chapter 85 - mixins: copy shared methods
Object.assign(Product.prototype, saleMixin);
Object.assign(GiftCard.prototype, saleMixin);
const card = new GiftCard("Gift card", 20);
check("ebook on sale", ebook.salePrice(25), 9);
check("card on sale", card.salePrice(10), 18);
const cardIsProduct = card instanceof Product;
check("card not a Product", cardIsProduct, false);
check("old label", phone.label(), "Galaxy S8 - £499");
check("sale label", ebook.saleLabel(), "SALE");

// Chapter 86 - generators: one number at a time
const orders = orderNumbers(101, 2);
check("first order", orders.next().value, 101);
check("second order", orders.next().value, 102);
check("all used up", orders.next().done, true);
const list = [];
for (const n of orderNumbers(101, 2)) {
    list.push(n);
}
check("for of count", list.length, 2);