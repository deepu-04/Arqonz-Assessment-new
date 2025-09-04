import Task from "../models/Task.js";

export const uploadTask = async (req, res) => {
  try {
    const { title, role } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded" });
    }

    const task = new Task({
      title,
      role,
      filePath: req.file.path,
    });

    await task.save();

    res.json({ message: "File uploaded successfully", task });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
};
