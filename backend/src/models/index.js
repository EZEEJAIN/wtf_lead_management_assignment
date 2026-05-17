const { Sequelize, DataTypes } = require("sequelize");
const { databaseUrl } = require("../config/env");
const leadModel = require("./leadModel");

const sequelize = new Sequelize(databaseUrl, {
  dialect: "postgres",
  logging: false,
});

const Lead = leadModel(sequelize, DataTypes);

module.exports = { sequelize, Lead };
