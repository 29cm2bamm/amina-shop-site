// Chapter 84 - a cart line that guards its quantity

export class CartLine {
    // private: only code in this class can see it
    #quantity = 1;
    constructor(item, quantity) {
        this.item = item;
        this.quantity = quantity;
    }
    get quantity() {
        return this.#quantity;
    }
    // a setter guards every new value
    set quantity(value) {
        if (value < 1) {
            value = 1;
        }
        this.#quantity = value;
    }
    // a getter: read it like a property
    get total() {
        return this.item.price * this.quantity;
    }
}