const importedRouter=require('./router/router')

const importedRouter2=require('./router/userRouter')
const express = require("express");
const path = require("path");
const mongoose = require('mongoose');
require("dotenv").config();
const server = express();
const cors=require('cors');
server.use(cors())
server.use(express.json());

main().catch(err => console.log(err));

async function main() {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/ecommerce');
    console.log('Database connected successfully');
  } catch (err) {
    console.error('Database connection failed', err);
    process.exit(1); // Stop the server if the DB connection fails
  }
}


  // 
server.use(express.static(path.join(__dirname, "dist")));

server.use('/auth',importedRouter2.exportedRouter2)
server.use('/products',importedRouter.exportedRouter);


server.listen(8080, () => {
  console.log("server is running successfully", 8080);
});

