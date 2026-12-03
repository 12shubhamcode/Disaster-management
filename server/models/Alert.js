import mongoose from "mongoose";

const AlertSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  reportId: { type: mongoose.Schema.Types.ObjectId, ref: "Report" },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Alert", AlertSchema);
