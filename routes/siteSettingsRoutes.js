// const express = require("express");
// const { authenticate, requireAdmin } = require("../middleware/auth");
// const {
//   uploadMiddleware,
//   getSiteSettings,
//   updateSiteSettings,
//   uploadLogo,
//   uploadFavicon,
//   addHomeSlide,
//   deleteHomeSlide,
//   reorderHomeSlides,
// } = require("../controllers/siteSettingsController");

// const router = express.Router();

// router.get("/", getSiteSettings);
// router.put("/", authenticate, requireAdmin, updateSiteSettings);
// router.post("/logo", authenticate, requireAdmin, uploadMiddleware, uploadLogo);
// router.post(
//   "/favicon",
//   authenticate,
//   requireAdmin,
//   uploadMiddleware,
//   uploadFavicon,
// );

// router.post(
//   "/slides",
//   authenticate,
//   requireAdmin,
//   uploadMiddleware,
//   addHomeSlide,
// );
// router.delete("/slides", authenticate, requireAdmin, deleteHomeSlide);
// router.put("/slides/order", authenticate, requireAdmin, reorderHomeSlides);

// module.exports = router;



const express = require("express");
const { authenticate, requireAdmin } = require("../middleware/auth");
const {
  uploadMiddleware,
  getSiteSettings,
  updateSiteSettings,
  uploadLogo,
  uploadFavicon,
  addHomeSlide,
  deleteHomeSlide,
  reorderHomeSlides,
  addOfferBannerSlide,
  deleteOfferBannerSlide,
  reorderOfferBannerSlides,
} = require("../controllers/siteSettingsController");

const router = express.Router();

router.get("/", getSiteSettings);
router.put("/", authenticate, requireAdmin, updateSiteSettings);
router.post("/logo", authenticate, requireAdmin, uploadMiddleware, uploadLogo);
router.post(
  "/favicon",
  authenticate,
  requireAdmin,
  uploadMiddleware,
  uploadFavicon,
);

router.post(
  "/slides",
  authenticate,
  requireAdmin,
  uploadMiddleware,
  addHomeSlide,
);
router.delete("/slides", authenticate, requireAdmin, deleteHomeSlide);
router.put("/slides/order", authenticate, requireAdmin, reorderHomeSlides);

// Offer banner
router.post(
  "/offer-banner/slides",
  authenticate,
  requireAdmin,
  uploadMiddleware,
  addOfferBannerSlide,
);
router.delete(
  "/offer-banner/slides",
  authenticate,
  requireAdmin,
  deleteOfferBannerSlide,
);
router.put(
  "/offer-banner/slides/order",
  authenticate,
  requireAdmin,
  reorderOfferBannerSlides,
);

module.exports = router;