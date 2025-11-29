const express = require("express");
const router = express.Router();
const Response = require("../model/response");

// Airtable webhook endpoint
router.post("/airtable", async (req, res) => {
  try {
    const { type, recordId, fields } = req.body;

    if (!type || !recordId) return res.status(400).json({ msg: "Invalid webhook payload" });

    if (type === "update") {
      await Response.findOneAndUpdate(
        { airtableRecordId: recordId },
        { answers: fields }
      );
    } else if (type === "delete") {
      await Response.findOneAndUpdate(
        { airtableRecordId: recordId },
        { status: "deleted" }
      );
    }

    res.json({ msg: "Webhook processed" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error", err });
  }
});

module.exports = router;
