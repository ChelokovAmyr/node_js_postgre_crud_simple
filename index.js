const express = require("express");
const sequelize = require("./db");
const userRoutes = require("./routes/userRoutes");
const productRoutes = require("./routes/productRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();
app.use(express.json());

app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/orders", orderRoutes);

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL подключён");

    // Создаём таблицы, если их нет
    await sequelize.sync({ alter: true });
    console.log("Таблицы синхронизированы");

    app.listen(3000, () => console.log("Сервер на http://localhost:3000"));
  } catch (err) {
    console.error("Ошибка запуска сервера:", err);
  }
}

startServer();
