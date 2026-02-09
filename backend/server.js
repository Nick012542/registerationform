const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json()); // MUST be here

mongoose
  .connect("mongodb://127.0.0.1:27017/registrationDB")
  .then(() => console.log("MongoDB Connected Successfully"))
  .catch((err) => console.log(err));

app.use("/api", require("./routes/userRoutes"));

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});
