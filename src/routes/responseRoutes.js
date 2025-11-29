const express = require("express");
const router = express.Router();
const Response = require("../model/response");
const Form = require("../model/form");
const auth = require("../middlewares/auth");

// CREATE RESPONSE
router.post("/:formId", auth, async (req, res) => {
  try {
    const { formId } = req.params;
    const { answers, airtableRecordId } = req.body;

    const form = await Form.findById(formId);
    if (!form) return res.status(404).json({ msg: "Form not found" });

    const response = await Response.create({
      formId,
      answers,
      airtableRecordId: airtableRecordId || null,
    });

    res.json({ msg: "Response saved", response });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

// GET ALL RESPONSES FOR A FORM
router.get("/:formId", auth, async (req, res) => {
  try {
    const responses = await Response.find({ formId: req.params.formId }).sort({ createdAt: -1 });
    res.json(responses);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

module.exports = router;
