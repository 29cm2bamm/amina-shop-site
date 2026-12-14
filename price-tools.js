// Chapter 73 - a small module: price helpers the shop module imports
export const currencySign = "£";

export function money(amount) {
    return currencySign + amount;
}

export function lineTotal(price, quantity) {
    return price * quantity;
}

// Chapter 80 - pure: same input, same answer
export function deliveryFee(total, express) {
    if (total === 0) {
        return 0;
    }
    if (express === true) {
        return 9.99;
    }
    if (total >= 50) {
        return 0;
    }
    return 4.99;
}

// shows the fee in any element we hand it
export function showFee(box, fee) {
    if (fee === 0) {
        box.textContent = "Delivery: free";
    } else {
        box.textContent = "Delivery: " + money(fee);
    }
}