const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const flashcardRoutes = require("./routes/flashcardRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use("/", flashcardRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
