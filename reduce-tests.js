// Chapter 87 - tests for reduce patterns
import { biggest, multiplyAll } from "./patterns.js";
import { countEach, groupByType } from "./patterns.js";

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

// the biggest: prices, then this week's price changes
const prices = [499, 899, 129];
check("biggest price", biggest(prices), 899);
const changes = [-5, -2];
check("biggest change", biggest(changes), -2);

// sizes x colours x patterns of a phone case
check("case styles", multiplyAll([2, 3, 4]), 24);
check("multiply none", multiplyAll([]), 1);
check("biggest of none", biggest([]), null);

// count, then group: both start from an empty object
const counts = countEach(["cable", "plug", "cable"]);
check("cables", counts.cable, 2);
check("plugs", counts.plug, 1);
const stock = [
    { name: "Pixel 9", type: "phone" },
    { name: "AirPods", type: "audio" },
    { name: "Galaxy S8", type: "phone" }
];
const groups = groupByType(stock);
check("phone group", groups.phone.length, 2);
check("audio group", groups.audio[0], "AirPods");
const none = groupByType([]);
check("no groups", Object.keys(none).length, 0);

// a purpose-built method can be clearer
check("Math.max agrees", Math.max(...changes), -2);