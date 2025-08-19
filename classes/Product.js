class Product {
    constructor({name, price}) {
        this.name = name;
        this.price = price;
    }

    disсount(percent) {
        this.price = this.price * (1 - percent / 100);
    }
}

module.exports = Product;