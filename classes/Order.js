class Order {
    constructor({userId, products}) {
        this.userId = userId;
        this.products = products;
        this.status = 'new';
        this.createdAt = new Date();
    }

    addProduct(product) {
        this.products.push(product);
    }

    complete(){
        this.status = 'completed';
    }
}

module.exports = Order;