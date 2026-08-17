/** @format */

require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");

require("./Config/db");

const errorHandling = require("./middlewares/ErrorHandling");
const authRoutes = require("./Routes/auth.routes");
const categoryRoutes = require("./Routes/categories.routes");
const LivresRoutes = require("./Routes/livre.routes");
const EmprunterRoutes = require("./Routes/emprunter.routes");
const RoutesMembre = require("./Routes/membre.routes");

app.use(express.json());
app.use(cors());

app.use("/api", authRoutes);
app.use("/api", categoryRoutes);
app.use("/api", RoutesMembre);
app.use("/api", LivresRoutes);
app.use("/api", EmprunterRoutes);

app.use(errorHandling);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);
});
