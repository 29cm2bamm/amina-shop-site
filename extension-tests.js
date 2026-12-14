// Chapter 91 - tests for the basket total
import { items } from "./project.js";
import { basketTotal, totalText } from "./extension.js";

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

// an empty basket costs nothing
check("empty basket", basketTotal([], items), 0);

// two blue cases at 12 each
const two = [{ id: "c1", qty: 2 }];
check("two of one item", basketTotal(two, items), 24);

// two blue cases and one screen guard
const mixed = [{ id: "c1", qty: 2 }, { id: "s1", qty: 1 }];
check("mixed basket", basketTotal(mixed, items), 32);

// an id that is not in the catalogue is skipped
const odd = [{ id: "z", qty: 3 }, { id: "k1", qty: 1 }];
check("unknown id skipped", basketTotal(odd, items), 15);

// show the total on the page
const shown = document.getElementById("total");
shown.textContent = totalText(mixed, items);