// Chapter 80 - tests for the shop's price helpers
import { deliveryFee, showFee }
    from "./price-tools.js";
import { Product, Basket } from "./shop-classes.js";
import { makeProduct, OldProduct }
    from "./old-objects.js";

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

check("empty basket", deliveryFee(0), 0);
check("just under fifty", deliveryFee(49.99), 4.99);
check("exactly fifty", deliveryFee(50), 0);
check("express", deliveryFee(50, true), 9.99);

// a DOM fixture: a made-up element, not on the page
const fakeBox = document.createElement("p");
showFee(fakeBox, 0);
check("free", fakeBox.textContent, "Delivery: free");
showFee(fakeBox, 4.99);
check("paid", fakeBox.textContent, "Delivery: £4.99");

// Chapter 81 - objects made from the blueprint
const phone = new Product("Galaxy S8", 499, 3);
const laptop = new Product("MacBook", 450, 0);
check("label", phone.label(), "Galaxy S8 - £499");
check("laptop sold out", laptop.inStock(), false);

// reading the lookup (we change nothing)
check("own name", phone.hasOwnProperty("name"), true);
check("not own", phone.hasOwnProperty("label"), false);
const proto = Object.getPrototypeOf(phone);
check("prototype", proto === Product.prototype, true);
check("one label", phone.label === laptop.label, true);

// a basket made of products
const basket = new Basket();
basket.add(phone, 2);
basket.add(laptop, 1);
check("basket total", basket.total(), 1448);

// Object.assign copies the top level only
const sale = Object.assign(new Product(), phone);
sale.price = 449;
check("own price", phone.price, 499);
check("sale label", sale.label(), "Galaxy S8 - £449");
const copy = Object.assign(new Basket(), basket);
copy.add(phone, 1);
check("lines shared", basket.total(), 1947);

// Chapter 82 - reading older code
const card = new Object();
card.name = "Gift card";
check("new Object", card.name, "Gift card");
const cable = makeProduct("USB cable", 9, 20);
check("factory", cable.price, 9);
const tv = new OldProduct("Smart TV", 899, 2);
check("tv name", tv.name, "Smart TV");

// the lookup works the same way
check("old label", tv.label(), "Smart TV - £899");
check("tv not own", tv.hasOwnProperty("label"), false);
const oldProto = Object.getPrototypeOf(tv);
const linked = oldProto === OldProduct.prototype;
check("linked", linked, true);

// same job, two ways of writing it
const tv2 = new Product("Smart TV", 899, 2);
check("same label", tv2.label(), tv.label());
check("same stock", tv2.inStock(), tv.inStock());