
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const messages = new mongoose.Schema({
    id: String,
    result: String,
    message: String,
    Timestamp: Date

});

const Url = mongoose.model("Url", urlSchema);


app.post("/add", async (req, res) => {
    try {
        const { id, result, meassage, Timestamp} = req.body;

        res.json({
            res.(express.json);
        });

    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});


app.get("/:code", async (req, res) => {
    try {
        const url = await Url.findOne({
            shortCode: req.params.code,
        });

        if (url) {
            return res.redirect(url.originalUrl);
        } else {
            return res.status(404).json({
                message: "URL not found",
            });
        }

    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});

// Start Server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
