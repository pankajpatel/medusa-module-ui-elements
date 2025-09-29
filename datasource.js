// datasource.js

const { DataSource } = require("typeorm");

const dataSourceOptions = {
  type: "postgres",
  url: "postgres://postgres@localhost/medusa",
  extra: {},
  entities: [
    "node_modules/@medusajs/medusa/dist/models/!(*.index.js)",
    "dist/entities/*.js",
  ],
  migrations: [
    "node_modules/@medusajs/medusa/dist/migrations/*.js",
    "dist/migrations/*.js",
  ],
};

module.exports = {
  datasource: new DataSource(dataSourceOptions),
};
