require("dotenv").config();
const express = require("express");
const cors = require("cors");

const analyzeRoute = require("./routes/Analyze");

const app = express();

app.use(cors());
app.use(express.json());

// Mount route
app.use("/api", analyzeRoute);

app.get("/", (req, res) => {
    res.send("Research Tool API Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});