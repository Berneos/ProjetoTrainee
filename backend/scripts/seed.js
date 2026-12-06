const dns = require("dns");
dns.setServers(["8.8.8.8"]);

const fs = require('fs');
const path = require('path');
const csv = require('csv-parser');
require('dotenv').config();
const mongoose = require('mongoose');

const CSV_PATH = path.join(__dirname, '../data/movies.csv'); 
const BATCH_SIZE = 1000; 
const MAX_MOVIES = 10000; 

async function seedDatabase() {
  try {
    console.log("Conectando ao MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB conectado!"); 
    const db = mongoose.connection.db;
    const collection = db.collection('movies');
    console.log("Coleção movies limpa!");

    await collection.deleteMany({});

    let batch = [];
    let totalInserted = 0;

    console.log("Iniciando leitura do CSV...");

    const stream = fs.createReadStream(CSV_PATH).pipe(csv());

    stream.on('data', async (row) => {
        batch.push(row);
        if (batch.length >= BATCH_SIZE || (totalInserted + batch.length) >= MAX_MOVIES) {
            stream.pause();

        const toInsert = [...batch];
        batch = [];

        try {
            await collection.insertMany(toInsert);
            totalInserted += toInsert.length;
            console.log(`${totalInserted} filmes inseridos`); 

            if (totalInserted >= MAX_MOVIES) {
                console.log("Limite de filmes atingido"); 
                stream.destroy();
                await finalizarConexao();
                return;
            }
        } catch (err) {
          console.error(err.message);
        }

        stream.resume();
        }
    });

    stream.on('end', async () => {
        if (batch.length > 0 && totalInserted < MAX_MOVIES) {
            await collection.insertMany(batch);
            totalInserted += batch.length;
        }
        console.log(`Total final inserido: ${totalInserted}`);
        await finalizarConexao();
    });

    async function finalizarConexao() {
        await mongoose.disconnect();
        console.log("MongoDB desconectado");
        process.exit(0);
    }

  } catch (error) {
        console.error(error);
        process.exit(1);
  }
}

seedDatabase();