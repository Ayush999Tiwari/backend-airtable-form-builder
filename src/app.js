const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const formRoutes = require("./routes/formRoutes");
const responseRoutes = require("./routes/responseRoutes");
const webhookRoutes = require("./routes/webhookRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// HOME ROUTE FOR BROWSER CHECK
app.get("/", (req, res) => {
  res.send("Airtable Form Builder Backend Running...");
});

// ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/forms", formRoutes);
app.use("/api/responses", responseRoutes);
app.use("/api/webhooks", webhookRoutes);

module.exports = app;

