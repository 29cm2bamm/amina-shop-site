// Chapter 85 - a mixin: sale methods to share

export const saleMixin = {
    // the price after a percent off
    salePrice(percent) {
        return this.price - this.price * percent / 100;
    },
    // a sale label for the shop window
    saleLabel() {
        return "SALE";
    }
};