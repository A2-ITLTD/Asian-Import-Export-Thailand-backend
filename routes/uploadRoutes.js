const express = require("express");
const multer = require("multer");
const { cloudinary, buildOptimizedUrl } = require("../config/cloudinary"); // your existing file

const router = express.Router();

// Store file in memory (no disk), then stream to Cloudinary
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Only image files are allowed"));
    }
    cb(null, true);
  },
});

router.post("/image", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image file provided" });
    }

    // Upload buffer to Cloudinary via upload_stream
    const result = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "invoices",          // organize in Cloudinary
          resource_type: "image",
          // Optional: keep original, apply transformations via URL later
        },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      );
      stream.end(req.file.buffer);
    });

    // Build optimized delivery URL using your existing helper
    const optimizedUrl = buildOptimizedUrl(result.public_id, "image");

    return res.status(200).json({
      url: optimizedUrl || result.secure_url,
      publicId: result.public_id,
    });
  } catch (error) {
    console.error("Cloudinary upload failed:", error);
    return res.status(500).json({ message: error.message || "Upload failed" });
  }
});

module.exports = router;