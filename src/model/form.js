const mongoose = require("mongoose");

const conditionSchema = new mongoose.Schema({
  questionKey: { type: String, required: true },
  operator: { type: String, enum: ["equals", "notEquals", "contains"], required: true },
  value: { type: mongoose.Schema.Types.Mixed, required: true },
});

const questionSchema = new mongoose.Schema({
  internalKey: { type: String, required: true },
  fieldId: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, enum: ["shortText", "longText", "singleSelect", "multiSelect", "attachment"], required: true },
  required: { type: Boolean, default: false },
  conditionalRules: {
    logic: { type: String, enum: ["AND", "OR"], default: "AND" },
    conditions: [conditionSchema],
  },
});

const formSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  airtableBaseId: { type: String, required: true },
  airtableTableId: { type: String, required: true },
  questions: [questionSchema],
}, { timestamps: true });

const Form = mongoose.model("Form", formSchema);
module.exports = Form;
