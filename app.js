const express = require("express");
const bodyParser = require("body-parser");
const path = require("path");
const chatRoute = require("./routes/chat");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.use("/", chatRoute);

const PORT = 3000;
app.listen(PORT, () => console.log(`✅ Server jalan di http://localhost:${PORT}`));
