// External Modules
import "dotenv/config";
import express from "express";
import { connectToDB } from "./config/db.config.js";

// Create the instance of the express
const app = express();

// create the port Number

const port = 8080;

app.get("/", (req, res) => {
  res.send("The server is up!");
});

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`);
  connectToDB();
});
