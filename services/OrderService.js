const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const OrderClass = require("../classes/Order");
const { UserModel } = require("./UserService");

const OrderModel = sequelize.define(
  "Order",
  {
    userId: { type: DataTypes.INTEGER, allowNull: false },
    products: { type: DataTypes.JSON, allowNull: false },
    status: { type: DataTypes.STRING, defaultValue: "new" },
  },
  { tableName: "orders", timestamps: true }
);

UserModel.hasMany(OrderModel, { foreignKey: "userId" });
OrderModel.belongsTo(UserModel, { foreignKey: "userId" });

class OrderService {
  async create(userId, products) {
    const order = new OrderClass({ userId, products });
    return await OrderModel.create(order);
  }

  async completeOrder(id) {
    const order = await OrderModel.findByPk(id);
    if (!order) throw new Error("Order not found");
    order.status = "completed";
    await order.save();
    return order;
  }
}

module.exports = new OrderService();
module.exports.OrderModel = OrderModel;
