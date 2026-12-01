import express from "express";
import multer from "multer";
import { storage } from "../config/cloudinary.js";

import {
  createCaseFile,
  getCaseFiles,
  getSingleCaseFile,
  updateCaseFile,
  deleteCaseFile,
} from "../controllers/caseFileController.js";

import authUser from "../middleware/adminAuth.js";

const router = express.Router();

const upload = multer({ storage });

// Multer/Cloudinary errors are often plain objects (not Error instances).
// If we let them reach Express' default handler the browser gets
// "[object Object]". Catch them here and return real JSON instead.
const uploadPhotos = (req, res, next) => {
  upload.array("photos", 10)(req, res, (err) => {
    if (!err) return next();

    console.error("Case file upload error:", err);

    const message =
      err?.message ||
      err?.error?.message ||
      (typeof err === "string" ? err : JSON.stringify(err));

    return res.status(err?.http_code || 400).json({
      success: false,
      message: `Photo upload failed: ${message}`,
    });
  });
};

router.get("/", getCaseFiles);

router.get("/:id", getSingleCaseFile);

router.post("/", authUser, uploadPhotos, createCaseFile);

router.put("/:id", authUser, uploadPhotos, updateCaseFile);

router.delete("/:id", authUser, deleteCaseFile);

export default router;
