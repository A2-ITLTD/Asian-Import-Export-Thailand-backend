const express = require("express");
const TruckTireBrand = require("../models/TruckTireBrand");
const { authenticate, requireAdmin } = require("../middleware/auth"); // adjust path if needed
const { cloudinary } = require("../config/cloudinary");

const router = express.Router();

const destroyImage = async (publicId) => {
  if (!publicId) return;
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: "image" });
  } catch (err) {
    console.error("Cloudinary destroy failed for", publicId, err.message);
  }
};

/* ------------------------- PUBLIC: list brands ------------------------------ */
// GET /api/truck-tire-brands   (storefront banner)
// GET /api/truck-tire-brands?all=true   (dashboard — includes inactive)
router.get("/", async (req, res) => {
  try {
    const includeInactive = String(req.query.all || "").toLowerCase() === "true";
    const filter = includeInactive ? {} : { isActive: true };

    const brands = await TruckTireBrand.find(filter).sort({
      displayOrder: 1,
      name: 1,
    });
    return res.json(brands);
  } catch (err) {
    console.error("Fetch truck tire brands failed:", err);
    return res.status(500).json({ message: "Failed to fetch brands" });
  }
});

/* --------------------------- PUBLIC: create -------------------------------- */
// POST /api/truck-tire-brands
router.post("/", async (req, res) => {
  try {
    const { name, image, imagePublicId, displayOrder, isActive } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ message: "Brand name is required" });
    }
    if (!image) {
      return res.status(400).json({ message: "Brand image is required" });
    }

    const brand = await TruckTireBrand.create({
      name: name.trim(),
      image,
      imagePublicId: imagePublicId || "",
      displayOrder: Number(displayOrder) || 0,
      isActive: isActive !== undefined ? Boolean(isActive) : true,
    });

    return res.status(201).json(brand);
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ message: "A brand with that name already exists" });
    }
    console.error("Create truck tire brand failed:", err);
    return res.status(500).json({ message: "Failed to create brand" });
  }
});

/* --------------------------- PUBLIC: update -------------------------------- */
// PUT /api/truck-tire-brands/:id
router.put("/:id", async (req, res) => {
  try {
    const brand = await TruckTireBrand.findById(req.params.id);
    if (!brand) return res.status(404).json({ message: "Brand not found" });

    const { name, image, imagePublicId, displayOrder, isActive } = req.body;

    if (image && image !== brand.image && brand.imagePublicId) {
      await destroyImage(brand.imagePublicId);
    }

    if (name !== undefined) brand.name = name.trim();
    if (image !== undefined) brand.image = image;
    if (imagePublicId !== undefined) brand.imagePublicId = imagePublicId;
    if (displayOrder !== undefined) brand.displayOrder = Number(displayOrder) || 0;
    if (isActive !== undefined) brand.isActive = Boolean(isActive);

    await brand.save();
    return res.json(brand);
  } catch (err) {
    if (err.code === 11000) {
      return res
        .status(409)
        .json({ message: "A brand with that name already exists" });
    }
    console.error("Update truck tire brand failed:", err);
    return res.status(500).json({ message: "Failed to update brand" });
  }
});

/* --------------------------- ADMIN ONLY: delete ---------------------------- */
/* ------------------------------- DELETE ----------------------------------- */
// DELETE /api/truck-tire-brands/:id
router.delete("/:id", async (req, res) => {
  try {
    const brand = await TruckTireBrand.findById(req.params.id);
    if (!brand) return res.status(404).json({ message: "Brand not found" });

    await destroyImage(brand.imagePublicId);
    await brand.deleteOne();

    return res.json({ message: "Brand deleted", id: req.params.id });
  } catch (err) {
    console.error("Delete truck tire brand failed:", err);
    return res.status(500).json({ message: "Failed to delete brand" });
  }
});

module.exports = router;