// Chapter 90 - tests for the project
import { items, search, findItem } from "./project.js";
import { addToBasket, toggleWish } from "./project.js";
import { checkEmail, save, load } from "./project.js";
import { stateText } from "./project.js";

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

// search: two cases, typed with extra spaces
const found = search(items, "  CASE ");
check("search ignores spaces", found.length, 2);
const none = search(items, "phone");
check("no matches", none.length, 0);

// details: one item by its id
const guard = findItem(items, "s1");
check("details name", guard.name, "Screen guard");
check("missing item", findItem(items, "z"), undefined);

// basket: the same id twice makes one line
const basket = [];
addToBasket(basket, "c1");
addToBasket(basket, "c1");
check("one basket line", basket.length, 1);
check("quantity two", basket[0].qty, 2);

// wishlist: on, then off
const wish = toggleWish([], "k1");
check("wish on", wish.includes("k1"), true);
check("wish off", toggleWish(wish, "k1").length, 0);

// form
check("good email", checkEmail("sam@shop.uk"), true);
check("bad email", checkEmail("sam.shop"), false);

// storage: a pretend box, so tests stay separate
const saved = {};
const store = {
    setItem: (key, text) => { saved[key] = text; },
    getItem: (key) => saved[key],
};
check("empty storage", load(store).length, 0);
save(store, basket);
check("saved quantity", load(store)[0].qty, 2);

// remote states
check("loading", stateText("loading", 0), "Loading");
check("error", stateText("error", 0), "Try again.");
check("empty", stateText("ready", 0), "No items.");
check("ready", stateText("ready", 4), "4 items");