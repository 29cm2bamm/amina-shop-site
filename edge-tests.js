// Chapter 88 - tests for edge cases
import { toNumbers, isMissing } from "./edges.js";
import { errorName, readSearch } from "./edges.js";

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

// odd values: what JavaScript really gives
check("typeof null", typeof null, "object");
check("decimal sum", 0.1 + 0.2 === 0.3, false);
check("pence sum", 10 + 20, 30);
const parsed = Number("abc");
check("not a number", Number.isNaN(parsed), true);
check("loose equal", 0 == "", true);
check("strict equal", 0 === "", false);

// the shop's helpers
check("missing null", isMissing(null), true);
check("zero is there", isMissing(0), false);
const qty = toNumbers(["1", "2", "3"]);
check("third quantity", qty[2], 3);

// holes: forEach skips an empty slot
const slots = [1, , 3];
check("slots length", slots.length, 3);
let visits = 0;
slots.forEach(() => {
    visits = visits + 1;
});
check("forEach visits", visits, 2);

// error names
const badSize = () => new Array(-1);
check("range error", errorName(badSize), "RangeError");
const badText = () => decodeURIComponent("%");
check("URI error", errorName(badText), "URIError");
const search = readSearch("blue%20case");
check("search space", search, "blue case");
check("bad search", readSearch("%"), "");

// Promise.any: every promise failed
const shops = [
    Promise.reject(new Error("shop A down")),
    Promise.reject(new Error("shop B down"))
];
Promise.any(shops).catch((error) => {
    check("all failed", error.name, "AggregateError");
    check("two errors", error.errors.length, 2);
});