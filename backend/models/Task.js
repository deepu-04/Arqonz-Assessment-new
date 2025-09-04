import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  role: { type: String, required: true },
  filePath: { type: String }, // where file is saved
});

export default mongoose.model("Task", taskSchema);
