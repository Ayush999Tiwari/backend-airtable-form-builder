const mongoose = require("mongoose");

const responseSchema = new mongoose.Schema({
  formId: { type: mongoose.Schema.Types.ObjectId, ref: "Form", required: true },
  airtableRecordId: { type: String },
  answers: { type: Object, required: true }, // raw JSON answers
  status: { type: String, enum: ["submitted", "deleted"], default: "submitted" },
}, { timestamps: true });

const Response = mongoose.model("Response", responseSchema);
module.exports = Response;
