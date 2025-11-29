const express = require("express");
const router = express.Router();
const Form = require("../model/form");
const auth = require("../middlewares/auth");

// CREATE FORM
router.post("/", auth, async (req, res) => {
  try {
    const { airtableBaseId, airtableTableId, questions } = req.body;

    if (!airtableBaseId || !airtableTableId || !questions || questions.length === 0) {
      return res.status(400).json({ msg: "Missing required fields" });
    }

    const form = await Form.create({
      owner: req.user.id,
      airtableBaseId,
      airtableTableId,
      questions,
    });

    res.json({ msg: "Form created successfully", form });
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

// GET FORM BY ID
router.get("/:formId", auth, async (req, res) => {
  try {
    const form = await Form.findById(req.params.formId);
    if (!form) return res.status(404).json({ msg: "Form not found" });

    res.json(form);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

// LIST ALL FORMS OF USER
router.get("/", auth, async (req, res) => {
  try {
    const forms = await Form.find({ owner: req.user.id }).sort({ createdAt: -1 });
    res.json(forms);
  } catch (err) {
    res.status(500).json({ msg: "Server error", err });
  }
});

module.exports = router;
