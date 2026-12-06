require("dotenv").config();

require("node:dns/promises").setServers(["1.1.1.1", "8.8.8.8"]);const express = require('express');
const cors = require('cors'); // <-- 1. Add this line
const database = require('./configs/database');
const routes = require('./routes');
const PORT = process.env.PORTA || 3000;



const app = express();

app.use(cors());

app.use(express.json());
app.use(routes);

database
  .then(() => {
    console.log("Conexão com o banco estabelecida!");

    app.listen(PORT, () => {
      console.log(`Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Erro ao conectar ao banco:", error);
    process.exit(1);
  });

module.exports = app;
