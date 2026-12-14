// Chapter 90 - a complete shop, in small pieces

// a small, fixed catalogue: four items
export const items = [
    { id: "c1", name: "Blue case", price: 12 },
    { id: "c2", name: "Red case", price: 12 },
    { id: "s1", name: "Screen guard", price: 8 },
    { id: "k1", name: "Car charger", price: 15 },
];

// search: ignore capitals and extra spaces
export function search(list, words) {
    const query = words.trim().toLowerCase();
    return list.filter((item) => {
        return item.name.toLowerCase().includes(query);
    });
}

// details: one item, found by its id
export function findItem(list, id) {
    return list.find((item) => item.id === id);
}

// basket: add a line, or add one to its quantity
export function addToBasket(basket, id) {
    const line = basket.find((each) => each.id === id);
    if (line) {
        line.qty = line.qty + 1;
    } else {
        basket.push({ id: id, qty: 1 });
    }
}

// wishlist: a heart that turns on and off
export function toggleWish(wish, id) {
    if (wish.includes(id)) {
        return wish.filter((each) => each !== id);
    }
    return wish.concat(id);
}

// form: a simple first check of an email
export function checkEmail(text) {
    return text.includes("@") && text.includes(".");
}

// storage: save as text, load back as values
export function save(store, basket) {
    store.setItem("basket", JSON.stringify(basket));
}

export function load(store) {
    const text = store.getItem("basket");
    if (!text) {
        return [];
    }
    return JSON.parse(text);
}

// remote states: what should the page say?
export function stateText(status, count) {
    if (status === "loading") {
        return "Loading";
    }
    if (status === "error") {
        return "Try again.";
    }
    if (count === 0) {
        return "No items.";
    }
    return count + " items";
}