// Chapter 3 — first messages (open the Console to read them)
console.log("Hello from script.js!");
console.log("Amina's Digital Shop is opening...");

// Chapter 4 — variables: labelled boxes for the shop's details
const shopName = "Amina's Digital Shop";
const ownerName = "Amina Ahmed";
const shopCity = "London";
let productsInStock = 24;
productsInStock = 23; // a phone was sold — let allows a new value
console.log(shopName, "is run by", ownerName, "in", shopCity, "·", productsInStock, "products in stock");

// Chapter 5 — one value of each data type
const productName = "Galaxy S8";                          // string
const phonePrice = 499;                                   // number
const isInStock = true;                                   // boolean
let discountCode;                                         // undefined (no value yet)
const deliveryDate = null;                                // null (empty on purpose)
const categories = ["Phones", "Laptops", "Tablets", "Audio"]; // array
const featuredPhone = { name: productName, price: phonePrice }; // object
console.log(productName, phonePrice, isInStock, discountCode, deliveryDate);
console.log(categories, featuredPhone);

// Chapter 6 - ask typeof in the Console
console.log(typeof productName); // string
console.log(typeof phonePrice); // number
console.log(typeof isInStock); // boolean
console.log(typeof discountCode); // undefined
console.log(typeof deliveryDate); // object
console.log(typeof categories); // object

const facts = document.getElementById("facts");

facts.textContent =
    "productName is a " + typeof productName + "\n" +
    "phonePrice is a " + typeof phonePrice + "\n" +
    "isInStock is a " + typeof isInStock + "\n" +
    "categories is an " + typeof categories;

// Chapter 7 - scope: where a name can be seen
const currency = "£"; // top level of this file
{
    const warehouseShelf = "B12"; // block scope
    console.log(productName, "is on shelf", warehouseShelf); // Galaxy S8 is on shelf B12
    console.log("Prices in", currency, "in", shopCity); // Prices in £ in London
}
// console.log(warehouseShelf); // ReferenceError: outside the block

// Chapter 8 - operators: prices and stock
const laptopPrice = 450;
const vatRate = 0.2;
const vat = laptopPrice * vatRate;
const totalPrice = laptopPrice + vat;
console.log("VAT", vat, "Total", totalPrice); // VAT 90 Total 540
console.log("Per month", totalPrice / 12); // Per month 45
productsInStock--; // 22
productsInStock += 10; // 32
console.log("Stock", productsInStock); // Stock 32
console.log("Boxes of 5 leave", productsInStock % 5); // Boxes of 5 leave 2

// Chapter 9 - comparison and logic: true or false
const freeDeliveryFrom = 50;
const getsFreeDelivery = totalPrice >= freeDeliveryFrom;
console.log("Free delivery", getsFreeDelivery); // Free delivery true
const isLowStock = productsInStock <= 5;
console.log("Low stock", isLowStock); // Low stock false
const canBuyNow = isInStock && productsInStock > 0;
console.log("Can buy now", canBuyNow); // Can buy now true
const showSaleBadge = isLowStock || totalPrice > 500;
console.log("Sale badge", showSaleBadge); // Sale badge true
console.log("Sold out", !canBuyNow); // Sold out false
console.log("Price check", phonePrice === "499"); // Price check false

// Chapter 10 - decisions: if, else and else if
if (getsFreeDelivery === true) {
    console.log("Delivery: free"); // Delivery: free
} else {
    console.log("Delivery costs extra");
}
if (productsInStock === 0) {
    console.log("Stock: sold out");
} else if (isLowStock === true) {
    console.log("Stock: only a few left");
} else {
    console.log("Stock: plenty"); // Stock: plenty
}

// Chapter 11 - switch: choose one case
switch (true) {
    case totalPrice >= 1000:
        console.log("Order size: large");
        break;
    case totalPrice >= 500:
        console.log("Order size: medium"); // Order size: medium
        break;
    default:
        console.log("Order size: small");
}

// Chapter 12 - strings: index and length
console.log("Name length", productName.length); // Name length 9
console.log(shopName.toUpperCase()); // AMINA'S DIGITAL SHOP
console.log(shopCity.toLowerCase()); // london
console.log("First letter", ownerName.charAt(0)); // First letter A
console.log("Last letter", shopCity.at(-1)); // Last letter n

// Chapter 13 - strings: finding text
console.log("Space at", shopName.indexOf(" ")); // Space at 7
console.log("Last a at", shopName.lastIndexOf("a")); // Last a at 13
console.log("Pro at", productName.indexOf("Pro")); // Pro at -1
console.log("In London", shopCity.includes("London")); // In London true
console.log("In Paris", shopCity.includes("Paris")); // In Paris false

// Chapter 14 - arrays: a list in one box
console.log("First category", categories[0]); // First category Phones
let bestSellers = ["Galaxy S8", "iPad", "AirPods"];
bestSellers[1] = "MacBook";
bestSellers.push("Pixel 2");
console.log("Best sellers", bestSellers.length); // Best sellers 4
bestSellers.pop();
console.log("After pop", bestSellers); // After pop Galaxy S8, MacBook, AirPods

// Chapter 15 - more array methods
bestSellers.unshift("Pixel 7");
console.log("Newest first", bestSellers[0]); // Newest first Pixel 7
bestSellers.shift();
console.log("MacBook at", bestSellers.indexOf("MacBook")); // MacBook at 1
console.log("iPad?", bestSellers.includes("iPad")); // iPad? false
let newArrivals = ["Pixel 7", "Galaxy Tab"];
let allProducts = bestSellers.concat(newArrivals);
console.log(allProducts.join(" | ")); // Galaxy S8 | MacBook | AirPods | Pixel 7 | Galaxy Tab

// Chapter 16 - copying and changing arrays
let featured = allProducts.slice(0, 2);
console.log("Featured", featured); // Featured Galaxy S8, MacBook
console.log("Still", allProducts.length, "products"); // Still 5 products
let packingOrder = allProducts.slice();
packingOrder.splice(1, 0, "Gift wrap");
console.log("Packing", packingOrder.join(", ")); // Packing Galaxy S8, Gift wrap, MacBook, AirPods, Pixel 7, Galaxy Tab
categories.push("Watches"); // const keeps the label; the list can still change
console.log("Categories", categories.length); // Categories 5

// Chapter 17 - cleaning and checking text
let searchTyped = "  galaxy S8 ";
let searchClean = searchTyped.trim().toLowerCase();
console.log("Search", searchClean); // Search galaxy s8
console.log("Match?", productName.toLowerCase() === searchClean); // Match? true
console.log("Galaxy item?", productName.startsWith("Galaxy")); // Galaxy item? true
console.log("Code", productName.slice(0, 6)); // Code Galaxy

// Chapter 18 - replacing and formatting text
let stockLabel = "Galaxy S8 - coming soon";
stockLabel = stockLabel.replace("coming soon", "in stock");
console.log("Label", stockLabel); // Label Galaxy S8 - in stock
console.log("=".repeat(20)); // ====================
let hoursLeft = "5";
console.log("Sale ends in", hoursLeft.padStart(2, "0"), "hours"); // Sale ends in 05 hours
console.log(ownerName.concat(" - ", shopCity)); // Amina Ahmed - London

// Chapter 19 - text and lists together
let categoryReport = categories.join(" | ");
console.log("Categories:", categoryReport); // Categories: Phones | Laptops | Tablets | Audio | Watches
console.log(typeof categories, typeof categoryReport); // object string
let nameParts = ownerName.split(" ");
console.log("First name", nameParts[0]); // First name Amina
console.log("Newest", categories.slice(-2).join(" and ")); // Newest Audio and Watches

// Chapter 20 - readable messages with template literals
console.log(`Welcome to ${shopName} in ${shopCity}!`); // Welcome to Amina's Digital Shop in London!
console.log(`${productName} costs ${currency}${phonePrice}`); // Galaxy S8 costs £499
console.log(`Two phones: ${currency}${phonePrice * 2}`); // Two phones: £998
console.log(`Laptop ${currency}${laptopPrice} + VAT ${currency}${vat} = ${currency}${totalPrice}`); // Laptop £450 + VAT £90 = £540
let shopSummary = `${shopName}
Owner: ${ownerName}
Stock: ${productsInStock} products`;
console.log(shopSummary); // three lines: name, owner, stock

// Chapter 21 - functions: create once, call when needed
function showPackingReport() {
    console.log("Packing report");
    console.log(packingOrder.join(", "));
    console.log("Items", packingOrder.length);
}
showPackingReport(); // Packing report, 6 items
packingOrder.push("Charger");
showPackingReport(); // Packing report, 7 items

// Chapter 22 - parameters and return: a line total helper
function calculateLineTotal(price, quantity) {
    return price * quantity;
}
let phonesTotal = calculateLineTotal(phonePrice, 2);
console.log(`Phones: ${currency}${phonesTotal}`); // Phones: £998
let laptopsTotal = calculateLineTotal(laptopPrice, 3);
console.log(`Laptops: ${currency}${laptopsTotal}`); // Laptops: £1350
console.log(`Order total: ${currency}${phonesTotal + laptopsTotal}`); // Order total: £2348

// Chapter 23 - numbers: keep maths numeric, format only to show
let orderTotal = phonesTotal + laptopsTotal;
console.log(typeof orderTotal); // number
console.log(`Order total: ${currency}${orderTotal.toFixed(2)}`); // Order total: £2348.00
let perMonth = orderTotal / 12;
console.log(`Per month: ${currency}${perMonth.toFixed(2)}`); // Per month: £195.67
console.log("Rounded down", Math.floor(perMonth)); // Rounded down 195
let typedQty = "3";
console.log("Line total", calculateLineTotal(phonePrice, Number(typedQty))); // Line total 1497

// Chapter 24 - a formatting function stored in a const, with a default
const formatMoney = function (amount, places = 2) {
    return currency + amount.toFixed(places);
};
console.log(typeof formatMoney); // function
console.log("Order total:", formatMoney(orderTotal)); // Order total: £2348.00
console.log("Per month:", formatMoney(perMonth)); // Per month: £195.67
console.log("Per month, whole pounds:", formatMoney(perMonth, 0)); // Per month, whole pounds: £196

// Chapter 25 - for loop: console price table
let tablePrices = [phonePrice, laptopPrice, 199];
for (let i = 0; i < tablePrices.length; i++) {
    console.log("Item", i + 1, formatMoney(tablePrices[i]));
}
console.log("Rows", tablePrices.length); // Rows 3

// Chapter 25 - while: stock simulation (no real payment)
let simStock = 3;
while (simStock > 0) {
    console.log("Sim sale - remaining", simStock - 1);
    simStock = simStock - 1;
}
console.log("Simulation done - simStock", simStock, "- real stock", productsInStock);

// Chapter 26 - for...of: packing list, skip the gift wrap
for (let item of packingOrder) {
    if (item === "Gift wrap") {
        continue;
    }
    console.log("Pack", item);
}

// Chapter 26 - break: stop at the first new arrival
for (let product of allProducts) {
    if (newArrivals.includes(product)) {
        break;
    }
    console.log("Shelf", product);
}

// Chapter 27 - totals: add up the price table
let tableTotal = 0;
for (let price of tablePrices) {
    tableTotal = tableTotal + price;
}
console.log("Table total", formatMoney(tableTotal));
console.log("Average", formatMoney(tableTotal / tablePrices.length));

// Chapter 27 - count the prices over 300
let overLimit = 0;
for (let price of tablePrices) {
    if (price > 300) {
        overLimit++;
    }
}
console.log("Over 300:", overLimit, "of", tablePrices.length);

// Chapter 28 - objects: one product record, beside the old variables
const phone = {
    brand: "Samsung",
    name: productName,
    price: phonePrice,
    label: function () {
        return this.brand + " " + this.name;
    }
};
console.log(phone.label(), formatMoney(phone.price));
phone.stock = 4;
console.log("Stock", phone["stock"]);
console.log("Same price?", phone.price === phonePrice);

// Chapter 29 - catalogue: price table as records
const catalogue = [
    { id: 1, name: productName, price: phonePrice, category: "Phones" },
    { id: 2, name: "MacBook", price: laptopPrice, category: "Laptops" },
    { id: 3, name: "AirPods", price: 199, category: "Audio" }
];
console.log("Records", catalogue.length);
let catalogueTotal = 0;
for (let product of catalogue) {
    catalogueTotal += product.price;
}
console.log("Same?", catalogueTotal === tableTotal);
console.log(catalogue[1].name, tablePrices[1]);

// Chapter 30 - audit: the keys in each record
for (let item of catalogue) {
    console.log(item.id, Object.keys(item).length);
}
for (let key in catalogue[1]) {
    console.log(key, catalogue[1][key]);
}
console.log("Audited", catalogue.length, "records");

// Chapter 31 - callbacks: choose the price rule
function showPrices(rule) {
    for (let item of catalogue) {
        console.log(item.name, rule(item.price));
    }
}
function saleRule(price) {
    return price - 50;
}
showPrices(saleRule);
showPrices(function (price) {
    return price * 2;
});
console.log("Catalogue price", catalogue[0].price);

// Chapter 32 - forEach report and a sorted copy
catalogue.forEach(function (item, index) {
    console.log("Item", index + 1, item.name);
});
let byPrice = catalogue.slice();
byPrice.sort(function (a, b) {
    return a.price - b.price;
});
byPrice.forEach(function (item) {
    console.log("By price", item.name, item.price);
});
console.log("Catalogue first", catalogue[0].name);

// Chapter 33 - arrows: the sale rule, shorter
let saleArrow = (price) => price - 50;
showPrices(saleArrow);
console.log("Same?", saleArrow(99) === saleRule(99));

// Chapter 34 - map: sample prices
let samplePrices = [499, 450, 199];
let salePrices = samplePrices.map(saleArrow);
console.log(salePrices);
console.log(samplePrices);

// Chapter 35 - map: names and prices
let names = catalogue.map((item) => item.name);
console.log(names);
let prices = catalogue.map((item) => item.price);
console.log(prices);
console.log(catalogue[0].name, catalogue[0].price);

// Chapter 36 - filter: affordable prices
let affordable = prices.filter((p) => p <= 450);
console.log(affordable);
console.log(prices);

// Chapter 37 - filter and find
let cheap = catalogue.filter((i) => i.price <= 450);
console.log(cheap);
let found = catalogue.find((i) => i.id === 3);
console.log(found);


// Chapter 38 - reduce: a running scoreboard
let reduceTotal = catalogue.reduce((total, item) => total + item.price, 0);
console.log(reduceTotal); // 1148
console.log("Same?", reduceTotal === catalogueTotal); // true

// Chapter 39 - reduce: a basket with quantities
const basket = [
    { name: "MacBook", price: laptopPrice, quantity: 1 },
    { name: "AirPods", price: 199, quantity: 2 },
];
let basketTotal = basket.reduce((total, item) => total + item.price * item.quantity, 0);
console.log(basketTotal); // 848

// Chapter 40 - mixed methods: affordable names
const budget = 200;
const affordableItems = catalogue.filter((item) => item.price <= budget);
console.log(affordableItems); // [ { id: 3, name: 'AirPods', price: 199 } ]
const affordableNames = affordableItems.map((item) => item.name);
console.log(affordableNames); // [ 'AirPods' ]
console.log(catalogue.length); // 3

// Chapter 41 - closures: report counters
function makeReportCounter(label) {
    let count = 0;
    return () => {
        count = count + 1;
        return label + " report " + count;
    };
}
const stockReport = makeReportCounter("Stock");
console.log(stockReport()); // Stock report 1
console.log(stockReport()); // Stock report 2
const priceReport = makeReportCounter("Price");
console.log(priceReport()); // Price report 1

// Chapter 42 - useful decisions: labels that keep zero
const phoneLabel = phone.stock > 0 ? "In stock" : "Sold out";
console.log(phoneLabel); // In stock
catalogue[1].stock = 0;
console.log(catalogue[1].stock ?? "Not counted"); // 0
console.log(catalogue[2].supplier?.name ?? "No supplier"); // No supplier

// Chapter 43 - destructuring: readable product fields
const { brand, price } = phone;
console.log(brand, price); // Samsung 499
console.log(phone.brand, phone.price); // Samsung 499
const { name: laptopName, stock: laptopStock = 5 } = catalogue[1];
console.log(laptopName, laptopStock); // MacBook 0
const [firstItem, secondItem] = catalogue;
console.log(firstItem.name, secondItem.name); // Galaxy S8 MacBook

// Chapter 44 - spread and rest: copy, then update
const salePhone = { ...phone, price: 449 };
console.log(salePhone.price, phone.price); // 449 499
const restockedLaptop = { ...catalogue[1], stock: 3 };
console.log(restockedLaptop.stock, catalogue[1].stock); // 3 0

// Chapter 45 - catalogue report: from a copy
const reportList = [...catalogue];
const reportNames = reportList.map((item) => item.name);
const reportBudget = 450;
const reportAffordable = reportList.filter((item) => item.price <= reportBudget);
const reportAffordableNames = reportAffordable.map((item) => item.name);
console.log(reportNames, reportAffordableNames);
const reportStock = reportList.map((item) => item.stock ?? "Not counted");
const reportTotal = reportList.reduce((total, item) => total + item.price, 0);
console.log(reportStock, reportTotal);
const reportSorted = [...reportList].sort((a, b) => a.price - b.price);
console.log(reportSorted[0].name, catalogue[0].name);

// Chapter 46 - the DOM: existing text
const shopStatus = document.getElementById("status");
shopStatus.textContent = "Open in " + shopCity + " - " + productsInStock + " in stock";
console.log(shopStatus.textContent);

// Chapter 47 - select existing elements
const basketCount = document.querySelector("#basket-count");
basketCount.textContent = basket.length;
const basketLabels = document.querySelectorAll(".basket-link span");
console.log(Array.from(basketLabels).map((label) => label.textContent));

// Chapter 48 - create and attach one card
const productGrid = document.getElementById("product-grid");
const first = catalogue[0];
const firstCard = document.createElement("article");
firstCard.className = "product-card";
const firstTitle = document.createElement("h3");
firstTitle.textContent = first.name;
const firstPrice = document.createElement("p");
firstPrice.className = "price";
firstPrice.textContent = currency + first.price;
firstCard.appendChild(firstTitle);
firstCard.appendChild(firstPrice);
productGrid.appendChild(firstCard);
console.log(productGrid.children.length, firstTitle.textContent);

// Chapter 49 - render the grid from the catalogue
function makeCard(product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.dataset.id = product.id;
    const title = document.createElement("h3");
    title.textContent = product.name;
    const priceText = document.createElement("p");
    priceText.className = "price";
    priceText.textContent = currency + product.price;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "add-button";
    button.textContent = "Add to basket";
    card.appendChild(title);
    card.appendChild(priceText);
    card.appendChild(button);
    return card;
}
function renderProducts(products) {
    productGrid.innerHTML = "";
    products.forEach((product) => {
        productGrid.appendChild(makeCard(product));
    });
}
renderProducts(catalogue);
const gridCards = Array.from(productGrid.children);
const gridIds = gridCards.map((card) => Number(card.dataset.id));
console.log(productGrid.children.length, gridIds);

// Chapter 50 - classes and styles: sold out
function markSoldOut(card, product) {
    const soldOut = product.stock === 0;
    card.classList.toggle("sold-out", soldOut);
    if (soldOut) {
        card.style.opacity = "0.7";
        const badge = document.createElement("p");
        badge.className = "note";
        badge.textContent = "Sold out";
        badge.style.fontWeight = "700";
        const addButton = card.querySelector(".add-button");
        card.insertBefore(badge, addButton);
        addButton.disabled = true;
    }
}
gridCards.forEach((card) => {
    const cardId = Number(card.dataset.id);
    markSoldOut(card, catalogue.find((item) => item.id === cardId));
});
const soldOutCards = productGrid.querySelectorAll(".sold-out");
console.log(soldOutCards.length, soldOutCards[0].querySelector("h3").textContent);
console.log(gridCards[1].classList.contains("sold-out"), gridCards[0].classList.contains("sold-out"));

// Chapter 51 - listeners and the event object
function handleAdd(event) {
    const button = event.target.closest(".add-button");
    if (button === null) {
        return;
    }
    addToCart(Number(button.dataset.id));
}
gridCards.forEach((card) => {
    const cardButton = card.querySelector(".add-button");
    cardButton.dataset.id = card.dataset.id;
});

// Chapter 52 - one listener on the grid
productGrid.addEventListener("click", handleAdd);

// Chapter 53 - basket state: one list, one render
let cart = [];
const basketSection = document.createElement("section");
basketSection.id = "basket";
const basketList = document.createElement("ul");
basketList.id = "basket-list";
const basketSummary = document.createElement("p");
basketSummary.id = "basket-total";
basketSection.appendChild(basketList);
basketSection.appendChild(basketSummary);
document.body.appendChild(basketSection);
function findProduct(id) {
    return catalogue.find((item) => item.id === id);
}
function findLine(id) {
    return cart.find((line) => line.id === id);
}
function countItems() {
    return cart.reduce((sum, line) => sum + line.quantity, 0);
}
function cartTotal() {
    return cart.reduce((sum, line) => sum + findProduct(line.id).price * line.quantity, 0);
}
function renderBasket() {
    basketList.innerHTML = "";
    cart.forEach((line) => {
        const product = findProduct(line.id);
        const row = document.createElement("li");
        row.textContent = product.name + " x " + line.quantity + " = " + formatMoney(product.price * line.quantity, 0);
        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.dataset.id = line.id;
        removeButton.textContent = "Remove";
        removeButton.style.marginLeft = "8px";
        row.appendChild(removeButton);
        basketList.appendChild(row);
    });
    basketCount.textContent = countItems();
    basketSummary.textContent = "Total " + formatMoney(cartTotal(), 0);
    console.log("cart lines", cart.length, "items", countItems(), "total", cartTotal());
}
function addToCart(id) {
    const line = findLine(id);
    if (line === undefined) {
        cart.push({ id: id, quantity: 1 });
    } else {
        line.quantity = line.quantity + 1;
    }
    renderBasket();
}
function removeFromCart(id) {
    cart = cart.filter((line) => line.id !== id);
    renderBasket();
}
function handleRemove(event) {
    const button = event.target.closest("button");
    if (button === null) {
        return;
    }
    removeFromCart(Number(button.dataset.id));
}
basketList.addEventListener("click", handleRemove);
renderBasket();

// Chapter 53 - wishlist: no duplicates
let wishlist = [];
gridCards.forEach((card) => {
    const wishButton = document.createElement("button");
    wishButton.type = "button";
    wishButton.className = "wish-button";
    wishButton.textContent = "+";
    card.appendChild(wishButton);
});
function renderWishlist() {
    gridCards.forEach((card) => {
        const wishButton = card.querySelector(".wish-button");
        wishButton.textContent = wishlist.includes(Number(card.dataset.id)) ? "ok" : "+";
    });
}
function saveWish(id) {
    if (!wishlist.includes(id)) {
        wishlist.push(id);
    }
    renderWishlist();
    console.log("saved", id, "wishlist", wishlist.length);
}
function handleWish(event) {
    const button = event.target.closest(".wish-button");
    if (button === null) {
        return;
    }
    saveWish(Number(button.closest(".product-card").dataset.id));
}
productGrid.addEventListener("click", handleWish);

// Chapter 54 - input and change: a search box
const toolsSection = document.createElement("section");
toolsSection.id = "shop-tools";
const searchField = document.createElement("div");
const searchLabel = document.createElement("label");
searchLabel.htmlFor = "search";
searchLabel.textContent = "Search products";
const searchBox = document.createElement("input");
searchBox.id = "search";
searchBox.type = "text";
const resultsCount = document.createElement("p");
resultsCount.id = "results-count";
searchField.appendChild(searchLabel);
searchField.appendChild(searchBox);
toolsSection.appendChild(searchField);
toolsSection.appendChild(resultsCount);
document.body.appendChild(toolsSection);
// Chapter 56 - search and category filter
let selectedCategory = "All";
function filterCards(text) {
    const wanted = text.trim().toLowerCase();
    const matchesName = (product) => product.name.toLowerCase().includes(wanted);
    const matchesCategory = (product) => selectedCategory === "All" || product.category === selectedCategory;
    const nameMatches = catalogue.filter(matchesName);
    const categoryMatches = nameMatches.filter(matchesCategory);
    const shownIds = categoryMatches.map((product) => product.id);
    gridCards.forEach((card) => {
        card.style.display = shownIds.includes(Number(card.dataset.id)) ? "" : "none";
    });
    if (categoryMatches.length === 0) {
        resultsCount.textContent = "No products match";
    } else {
        resultsCount.textContent = "Showing " + categoryMatches.length + " of " + catalogue.length;
    }
}
function handleSearchInput(event) {
    filterCards(event.target.value);
}
function handleSearchChange(event) {
    console.log("searched", event.target.value.trim());
}
searchBox.addEventListener("input", handleSearchInput);
searchBox.addEventListener("change", handleSearchChange);
filterCards("");

// Chapter 54 - focus and blur: a discount code
const codeField = document.createElement("div");
const codeLabel = document.createElement("label");
codeLabel.htmlFor = "code";
codeLabel.textContent = "Discount code";
const codeBox = document.createElement("input");
codeBox.id = "code";
codeBox.type = "text";
const codeHelp = document.createElement("p");
codeHelp.id = "code-help";
codeField.appendChild(codeLabel);
codeField.appendChild(codeBox);
codeField.appendChild(codeHelp);
basketSection.appendChild(codeField);
function handleCodeFocus() {
    codeHelp.textContent = "Letters and numbers only, for example SAVE10.";
}
function handleCodeBlur(event) {
    const code = event.target.value.trim().toUpperCase();
    event.target.value = code;
    if (code === "") {
        codeHelp.textContent = "No code entered.";
    } else if (code === "SAVE10") {
        codeHelp.textContent = "Code accepted.";
    } else {
        codeHelp.textContent = "Code not recognised.";
    }
    console.log("code", code);
}
codeBox.addEventListener("focus", handleCodeFocus);
codeBox.addEventListener("blur", handleCodeBlur);

// Chapter 55 - Set: which products has the visitor looked at?
const productsSection = document.getElementById("products");
const viewed = new Set();
const viewedLine = document.createElement("p");
viewedLine.textContent = "Viewed 0 of " + catalogue.length + " products";
productsSection.appendChild(viewedLine);
function handleViewed(event) {
    const card = event.target.closest(".product-card");
    if (card === null) {
        return;
    }
    const id = Number(card.dataset.id);
    viewed.add(id);
    viewedLine.textContent = "Viewed " + viewed.size + " of " + catalogue.length + " products";
    console.log("viewed", id, "count", viewed.size);
}
productGrid.addEventListener("click", handleViewed);

// Chapter 55 - Map: look a product up by its id
const productsById = new Map(catalogue.map((product) => [product.id, product]));
console.log("catalogue map", productsById.size);
const viewedNames = document.createElement("p");
productsSection.appendChild(viewedNames);
function handleViewedNames() {
    const viewedList = [];
    for (const id of viewed) {
        viewedList.push(productsById.get(id).name);
    }
    viewedNames.textContent = "In order: " + viewedList.join(", ");
}
productGrid.addEventListener("click", handleViewedNames);

// Chapter 56 - category buttons
const categoryNames = ["All", "Phones", "Laptops", "Audio"];
const categoryRow = document.createElement("div");
categoryRow.id = "category-row";
categoryNames.forEach((categoryName) => {
    const categoryButton = document.createElement("button");
    categoryButton.type = "button";
    categoryButton.className = "category-button";
    categoryButton.dataset.category = categoryName;
    categoryButton.textContent = categoryName;
    categoryRow.appendChild(categoryButton);
});
toolsSection.appendChild(categoryRow);
function handleCategoryClick(event) {
    const button = event.target.closest(".category-button");
    if (button === null) {
        return;
    }
    selectedCategory = button.dataset.category;
    filterCards(searchBox.value);
    console.log("category", selectedCategory);
}
categoryRow.addEventListener("click", handleCategoryClick);

function markCategory() {
    categoryRow.querySelectorAll(".category-button").forEach((button) => {
        button.classList.toggle("active", button.dataset.category === selectedCategory);
    });
}
categoryRow.addEventListener("click", markCategory);
markCategory();

// Chapter 58 - a details button on every card
const detailSection = document.createElement("section");
detailSection.id = "product-detail";
detailSection.style.display = "none";
const detailName = document.createElement("h2");
detailName.id = "detail-name";
const detailText = document.createElement("p");
detailText.className = "note";
detailSection.appendChild(detailName);
detailSection.appendChild(detailText);
document.body.appendChild(detailSection);
gridCards.forEach((card) => {
    const detailButton = document.createElement("button");
    detailButton.type = "button";
    detailButton.className = "detail-button";
    detailButton.dataset.id = card.dataset.id;
    detailButton.textContent = "Details";
    card.appendChild(detailButton);
});
function showDetails(id) {
    const product = findProduct(id);
    detailSection.style.display = "";
    detailName.textContent = product.name;
    detailText.textContent = product.category + " - " + formatMoney(product.price, 0);
    console.log("details", product.name);
}
productGrid.addEventListener("click", (event) => {
    const button = event.target.closest(".detail-button");
    if (button !== null) {
        showDetails(Number(button.dataset.id));
    }
});

// Chapter 59 - a flash sale strip
const saleSection = document.createElement("section");
saleSection.id = "flash-sale";
const saleTitle = document.createElement("h2");
saleTitle.textContent = "Flash sale";
const saleTimer = document.createElement("p");
saleTimer.id = "sale-timer";
saleSection.appendChild(saleTitle);
saleSection.appendChild(saleTimer);
document.body.appendChild(saleSection);

// Chapter 60 - a toast message
const toast = document.createElement("p");
toast.id = "toast";
document.body.appendChild(toast);
function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 1800);
}

// Chapter 62 - setInterval: the sale counts down, then stops
let secondsLeft = 5;
function showSeconds() {
    saleTimer.textContent = "00:" + String(secondsLeft).padStart(2, "0");
}
showSeconds();
const saleClock = setInterval(() => {
    secondsLeft = secondsLeft - 1;
    showSeconds();
    if (secondsLeft === 0) {
        clearInterval(saleClock);
        saleTimer.textContent = "Sale ended";
        console.log("sale ended, interval cleared");
    }
}, 1000);

// Chapter 63 - errors: a safe quantity check
function checkQuantity(quantity) {
    if (!Number.isInteger(quantity) || quantity < 1) {
        throw new Error("Quantity must be a whole number from 1");
    }
    return quantity;
}
try {
    checkQuantity(0);
} catch (error) {
    console.log("checked:", error.message);
}

// Chapter 64 - JSON: the basket as text
const cartText = JSON.stringify(cart);
console.log("cart as text", cartText);
console.log("back to a list", JSON.parse(cartText).length);

// Chapter 65 - storage: keep the basket after a reload
const CART_KEY = "amina-cart";
function saveCart() {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}
function loadCart() {
    const saved = localStorage.getItem(CART_KEY);
    if (saved === null) {
        return [];
    }
    try {
        return JSON.parse(saved);
    } catch (error) {
        console.log("saved basket unreadable, starting empty");
        return [];
    }
}
cart = loadCart();
renderBasket();
basketList.addEventListener("click", saveCart);
productGrid.addEventListener("click", saveCart);

// Chapter 66 - milestone: a recoverable basket with a gift credit
const giftLine = document.createElement("p");
giftLine.id = "gift-line";
basketSection.appendChild(giftLine);
const giftCode = "GIFT10";
giftLine.textContent = "Gift " + giftCode + " added: " + formatMoney(15, 0) + " credit.";

const checkoutSection = document.createElement("section");
checkoutSection.id = "checkout";
const checkoutForm = document.createElement("form");
checkoutForm.id = "checkout-form";
const nameLabel = document.createElement("label");
nameLabel.htmlFor = "receipt-name";
nameLabel.textContent = "Name for the receipt";
const nameBox = document.createElement("input");
nameBox.id = "receipt-name";
nameBox.type = "text";
const orderDemo = document.createElement("button");
orderDemo.type = "submit";
orderDemo.textContent = "Place demo order";
const startAgain = document.createElement("button");
startAgain.type = "button";
startAgain.textContent = "Start again";
startAgain.style.marginLeft = "8px";
const checkoutMessage = document.createElement("p");
checkoutMessage.id = "checkout-message";
checkoutMessage.className = "note";
checkoutMessage.textContent = "Demo only: nothing is sent or paid.";
checkoutForm.appendChild(nameLabel);
checkoutForm.appendChild(nameBox);
checkoutForm.appendChild(orderDemo);
checkoutForm.appendChild(startAgain);
checkoutSection.appendChild(checkoutForm);
checkoutSection.appendChild(checkoutMessage);
document.body.appendChild(checkoutSection);
checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("Demo order placed for " + (nameBox.value.trim() || "a guest"));
});
startAgain.addEventListener("click", () => {
    cart = [];
    saveCart();
    renderBasket();
    showToast("Basket cleared");
});
