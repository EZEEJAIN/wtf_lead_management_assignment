const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const { jsonBodyLimit, port } = require("./config/env");
const router = require("./routes");
const { sequelize } = require("./models");
const seed = require("./db/seed");
const app = express();
const PORT = port;

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: jsonBodyLimit }));

app.get("/", (_req, res) => {
  res.json({ message: "WTF GYMS is running" });
});

app.use("/api", router);

sequelize.sync({ alter: false }).then(async () => {
  console.log("Database synced — tables ready");
  await seed();
  app.listen(PORT, () => console.log(`WTF Server running on port ${PORT}`));
}).catch((err) => {
  console.error("Failed to sync database:", err.message);
  process.exit(1);
});

module.exports = app;
