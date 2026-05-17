const dotenv = require("dotenv");

dotenv.config();

module.exports = {
  port: process.env.PORT || process.env.BACKEND_PORT || 8080,
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgresql://postgres:postgres@localhost:5432/wtf_livepulse",
  jwtSecret: process.env.JWT_SECRET || "simple_jwt_secret_change_me",
  jsonBodyLimit: process.env.JSON_BODY_LIMIT || "1mb",
};
