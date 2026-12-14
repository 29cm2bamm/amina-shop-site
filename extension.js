// Chapter 91 - one new feature: the basket total
import { findItem } from "./project.js";

// plan: give a basket and the catalogue,
// get back the total price as a number
export function basketTotal(basket, list) {
    return basket.reduce((total, line) => {
        const item = findItem(list, line.id);
        if (!item) {
            return total;
        }
        return total + item.price * line.qty;
    }, 0);
}

// integrate: the words the page will show
export function totalText(basket, list) {
    return "Total: " + basketTotal(basket, list);
}