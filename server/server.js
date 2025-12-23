const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const authRouter = require("./routes/authRoutes");
const productRouter = require("./routes/productRoutes");
dotenv.config();

const app = express();
app.use(cors());
// app.use(bodyParser.json());
app.use(express.json()); // since espress 4.16+ has inbuilt json parser

app.get("/", (req, res) => {
  res.send("Welcome to the ArtShop Backend API");
});

app.use("/api/auth", authRouter);
app.use("/api/products", productRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
