// Chapter 73 - modules: this file imports what it needs
import { money, lineTotal } from "./price-tools.js";

console.log("module loaded");
console.log("two phones", money(lineTotal(499, 2)));

// Chapter 74 - Promises: a simulated wait
function pause(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
function placeOrder(ms) {
    return new Promise((resolve) => {
        setTimeout(() => resolve("order received (simulated)"), ms);
    });
}
const ticket = placeOrder(300);
console.log("ticket is", ticket);
ticket.then((reply) => {
    console.log("courier called back");
    console.log("then got", reply);
});
console.log("after then");

function checkStock(name) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (name === "MacBook") {
                reject(new Error("out of stock"));
            } else {
                resolve(name + " in stock");
            }
        }, 400);
    });
}
placeOrder(500)
    .then((reply) => reply + " - thank you")
    .then((message) => console.log("chain got", message));
checkStock("MacBook")
    .then((message) => console.log(message))
    .catch((error) => console.log("catch got", error.message))
    .finally(() => console.log("finally: stock check done"));

// Chapter 74 - order of events
setTimeout(() => console.log("zero wait timer"), 0);
console.log("lunch ordered");
console.log("cafe still open");

// Chapter 75 - async and await
async function askSupplier() {
    console.log("asking the supplier");
    const reply = await placeOrder(200);
    console.log("reply is", reply);
}
askSupplier();

async function serveLunch() {
    await pause(600);
    console.log("lunch ready");
    try {
        await checkStock("MacBook");
    } catch (error) {
        console.log("sorry sold out");
    } finally {
        console.log("table cleared");
    }
}
serveLunch();

async function orderTogether() {
    await Promise.all([placeOrder(300), placeOrder(400)]);
    console.log("together done");
}
async function orderOneByOne() {
    await placeOrder(300);
    await placeOrder(400);
    console.log("one by one done");
}
orderTogether();
orderOneByOne();

// Chapter 76 - fetch: ask the kitchen across the street
async function getArrivals() {
    const res = await fetch("api/arrivals.json");
    console.log("from", res.url);
    console.log("status", res.status);
    console.log("ok", res.ok);
    const list = await res.json();
    console.log("a list of", list.length);
    console.log("first is", list[0].name);

    const one = await fetch("api/arrivals/1.json");
    const item = await one.json();
    console.log("one item:", item.name, item.price);

    const missing = await fetch("api/arrivals/9.json");
    console.log("reply status", missing.status, missing.ok);
    if (!missing.ok) {
        console.log("sorry: status", missing.status);
    }

    try {
        await fetch("http://127.0.0.1:8/arrivals.json");
    } catch (error) {
        console.log("no answer:", error.message);
    }
}
getArrivals();

// Chapter 77 - a board for new arrivals
const board = document.createElement("p");
const orderButton = document.createElement("button");
orderButton.textContent = "Show new arrivals";
document.body.prepend(orderButton, board);
let latest = 0;
async function loadBoard(address, wait) {
    latest = latest + 1;
    const ticket = latest;
    console.log("ticket", ticket, "sent");
    orderButton.disabled = true;
    board.textContent = "Loading...";
    try {
        await pause(wait);
        const res = await fetch(address);
        if (!res.ok) {
            throw new Error("status " + res.status);
        }
        const list = await res.json();
        if (ticket !== latest) {
            console.log("ticket", ticket, "too late");
            return;
        }
        board.textContent = "Arrivals: " + list.length;
        console.log("ticket", ticket, "served");
    } catch (error) {
        board.textContent = "No answer. Try again.";
        console.log("ticket", ticket, "failed");
    } finally {
        orderButton.disabled = false;
    }
}
orderButton.addEventListener("click", function () {
    loadBoard("api/arrivals.json", 500);
});
async function visit() {
    await pause(5500);
    orderButton.click();
    await pause(100);
    orderButton.click();
    await pause(600);
    await loadBoard("http://127.0.0.1:8/", 500);
    await pause(600);
    orderButton.click();
    await pause(800);
    loadBoard("api/arrivals.json", 800);
    loadBoard("api/today.json", 200);
}
visit();
// Chapter 78 - reviews, practised with fixtures
const reviews = document.createElement("p");
board.after(reviews);
function show(text) {
    reviews.textContent = "Reviews: " + text;
}
show("loading...");
async function loadReviews(address) {
    const res = await fetch(address);
    if (!res.ok) {
        show("not found.");
        console.log("reviews", res.status, address);
        return;
    }
    let list;
    try {
        list = await res.json();
    } catch (error) {
        show("this file is broken.");
        console.log("reviews broken", address);
        return;
    }
    if (list.length === 0) {
        show("none yet. Be the first!");
        console.log("reviews empty", address);
        return;
    }
    const lines = list.map((review) => {
        return `${review.stars} stars, ${review.text}`;
    });
    show(lines.join(" | "));
    console.log("reviews", list.length, address);
}
loadReviews("api/fixtures/reviews-ok.json");
// Chapter 79 - trace catalogue -> basket -> page
const receipt = document.createElement("p");
reviews.after(receipt);
function receiptTotal(lines) {
    let total = 0;
    for (const line of lines) {
        const product = findProduct(line.id);
        if (product === undefined) {
            throw new Error("no product " + line.id);
        }
        total = total + product.price * line.quantity;
    }
    return total;
}
const total = receiptTotal(cart);
console.assert(total === cartTotal(), "wrong total");
receipt.textContent = "Receipt check: " + money(total);
console.log("receipt total", total);