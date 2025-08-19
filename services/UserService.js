const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const UserClass = require("../classes/User");

const UserModel = sequelize.define("User", {
  username: { type: DataTypes.STRING, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.STRING, defaultValue: "user" },
});

class UserService {
  async create(data) {
    const user = new UserClass(data);
    const saved = await UserModel.create({
      username: user.username,
      password: data.password,
      role: user.role,
    });
    return saved;
  }

  async getAllAdmins() {
    return await UserModel.findAll({ where: { role: "admin" } });
  }
}

module.exports = new UserService();
module.exports.UserModel = UserModel;