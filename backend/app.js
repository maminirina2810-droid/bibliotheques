/** @format */

require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");

require("./Config/db");

const errorHandling = require("./middlewares/ErrorHandling");
const auth = require("./Routes/auth.routes");

app.use(express.json());
app.use(cors());

const categories = require("./Routes/categories.routes");
const membres = require("./Routes/membre.routes");
const Livres = require("./Routes/livre.routes");
const Emprunter = require("./Routes/emprunter.routes");

app.get("/", (req, res) => {
  res.json("Mon premier app express js");
});

app.use("/api", categories);
app.use("/api", membres);
app.use("/api", auth);
app.use("/api", Livres);
app.use("/api", Emprunter);

app.use(errorHandling);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
