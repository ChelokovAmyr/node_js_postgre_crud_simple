const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const ProductClass = require("../classes/Product");

const ProductModel = sequelize.define(
  "Product",
  {
    name: { type: DataTypes.STRING, allowNull: false },
    price: { type: DataTypes.FLOAT, allowNull: false },
  },
  { tableName: "products", timestamps: true }
);

class ProductService {
  async create(data) {
    const product = new ProductClass(data);
    return await ProductModel.create(product);
  }

  async getAll() {
    return await ProductModel.findAll();
  }
}

module.exports = new ProductService();
module.exports.ProductModel = ProductModel;
