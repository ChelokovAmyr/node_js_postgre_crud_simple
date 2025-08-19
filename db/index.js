const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("shopdb", "postgres", "123", {
  host: "localhost",
  dialect: "postgres",
});

async function connectDB() {
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL подключён");
  } catch (err) {
    console.error("Ошибка подключения:", err);
  }
}

// вызываем сразу
connectDB();

module.exports = sequelize;
