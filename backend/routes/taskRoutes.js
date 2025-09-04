import express from "express";
import multer from "multer";
import { uploadTask } from "../controllers/taskController.js";

const router = express.Router();

// multer setup for uploads folder
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // make sure uploads folder exists
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// POST route for file upload
router.post("/upload", upload.single("file"), uploadTask);

export default router;
