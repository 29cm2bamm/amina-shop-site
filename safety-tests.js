// Chapter 89 - tests for safety
import { showName, makeImage } from "./safety.js";
import { makeField, makeNotice } from "./safety.js";
import { isNarrow } from "./safety.js";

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

// safe text: a visitor typed this name
const box = document.createElement("p");
showName(box, "<b>Sam</b>");
check("no new tags", box.children.length, 0);
check("text kept", box.textContent, "<b>Sam</b>");

// pictures need words
const photo = makeImage("case.png", "Blue phone case");
check("image words", photo.alt, "Blue phone case");

// labels: the label points at the input's id
const [label, input] = makeField("qty", "Quantity");
check("label points", label.htmlFor, "qty");
check("input id", input.id, "qty");

// notices
const notice = makeNotice();
const mode = notice.getAttribute("aria-live");
check("polite notice", mode, "polite");

// phones
check("phone width", isNarrow(390), true);
check("laptop width", isNarrow(1280), false);