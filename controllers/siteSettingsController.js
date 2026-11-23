

// const multer = require("multer");
// const SiteSettings = require("../models/SiteSettings");
// const localStorage = require("../config/localStorage");
// const { cloudinary } = require("../config/cloudinary");

// const BRANDING_FOLDER = "branding";
// const HOME_SLIDES_FOLDER = "home-slides";
// const OFFER_BANNER_FOLDER = "offer-banner";

// const upload = multer({ storage: multer.memoryStorage() });
// const hasCloudinaryConfig = Boolean(
//   process.env.CLOUDINARY_CLOUD_NAME &&
//     process.env.CLOUDINARY_API_KEY &&
//     process.env.CLOUDINARY_API_SECRET,
// );

// const cleanText = (value) =>
//   value === undefined || value === null ? undefined : String(value).trim();

// const defaultSiteSettings = () => ({
//   branding: {
//     siteName: "Asian Import Export Co LTD",
//     tagline: "Global Trade Solutions",
//     logo: { url: "", publicId: "" },
//     favicon: { url: "", publicId: "" },
//   },
//   contact: {
//     footerWhatsAppNumber: "18083015788",
//     footerWhatsAppDisplay: "+1 808-301-5788",
//     floatingWhatsAppNumber: "18083015788",
//     floatingWhatsAppDisplay: "+1 (808) 301-5788",
//   },
//   homeSlides: [],
//   offerBanner: {
//     enabled: true,
//     countdownEnabled: true,
//     countdownTargetDate: null,
//     slides: [],
//   },
// });

// const normalizeSlides = (slides) =>
//   (Array.isArray(slides) ? slides : [])
//     .map((slide, index) => ({
//       url: String(slide?.url || "").trim(),
//       publicId: String(slide?.publicId || "").trim(),
//       order: Number.isFinite(slide?.order) ? Number(slide.order) : index,
//     }))
//     .filter((slide) => slide.url)
//     .sort((a, b) => a.order - b.order)
//     .map((slide, index) => ({ ...slide, order: index }));

// const normalizeOfferSlides = (slides) =>
//   (Array.isArray(slides) ? slides : [])
//     .map((slide, index) => ({
//       url: String(slide?.url || "").trim(),
//       publicId: String(slide?.publicId || "").trim(),
//       order: Number.isFinite(slide?.order) ? Number(slide.order) : index,
//       durationMs:
//         Number.isFinite(slide?.durationMs) && slide.durationMs > 0
//           ? Number(slide.durationMs)
//           : 5000,
//     }))
//     .filter((slide) => slide.url)
//     .sort((a, b) => a.order - b.order)
//     .map((slide, index) => ({ ...slide, order: index }));

// // Only text fields are editable through the JSON update endpoint.
// // Logo / favicon files go through the dedicated upload endpoints.
// // Slide images go through the dedicated slide endpoints.
// const normalizeSettingsPayload = (payload = {}) => {
//   const offerPayload = payload?.offerBanner || {};
//   const hasSlides = Array.isArray(offerPayload.slides);

//   return {
//     branding: {
//       siteName: cleanText(payload?.branding?.siteName),
//       tagline: cleanText(payload?.branding?.tagline),
//     },
//     contact: {
//       footerWhatsAppNumber: cleanText(payload?.contact?.footerWhatsAppNumber),
//       footerWhatsAppDisplay: cleanText(payload?.contact?.footerWhatsAppDisplay),
//       floatingWhatsAppNumber: cleanText(payload?.contact?.floatingWhatsAppNumber),
//       floatingWhatsAppDisplay: cleanText(payload?.contact?.floatingWhatsAppDisplay),
//     },
//     offerBanner: {
//       enabled:
//         typeof offerPayload.enabled === "boolean"
//           ? offerPayload.enabled
//           : undefined,
//       countdownEnabled:
//         typeof offerPayload.countdownEnabled === "boolean"
//           ? offerPayload.countdownEnabled
//           : undefined,
//       countdownTargetDate:
//         offerPayload.countdownTargetDate === null ||
//         offerPayload.countdownTargetDate === ""
//           ? null
//           : offerPayload.countdownTargetDate
//             ? new Date(offerPayload.countdownTargetDate)
//             : undefined,
//       ...(hasSlides ? { slides: normalizeOfferSlides(offerPayload.slides) } : {}),
//     },
//   };
// };

// const mergeMediaRef = (source = {}, fallback = {}) => ({
//   url: source?.url ?? fallback?.url ?? "",
//   publicId: source?.publicId ?? fallback?.publicId ?? "",
// });

// const mergeSettings = (source = {}, fallback = defaultSiteSettings()) => {
//   const sourceOffer = source?.offerBanner || {};
//   const fallbackOffer = fallback.offerBanner || defaultSiteSettings().offerBanner;

//   return {
//     branding: {
//       siteName: source?.branding?.siteName || fallback.branding.siteName,
//       tagline: source?.branding?.tagline || fallback.branding.tagline,
//       logo: mergeMediaRef(source?.branding?.logo, fallback.branding.logo),
//       favicon: mergeMediaRef(
//         source?.branding?.favicon,
//         fallback.branding.favicon,
//       ),
//     },
//     contact: {
//       footerWhatsAppNumber:
//         source?.contact?.footerWhatsAppNumber ||
//         fallback.contact.footerWhatsAppNumber,
//       footerWhatsAppDisplay:
//         source?.contact?.footerWhatsAppDisplay ||
//         fallback.contact.footerWhatsAppDisplay,
//       floatingWhatsAppNumber:
//         source?.contact?.floatingWhatsAppNumber ||
//         fallback.contact.floatingWhatsAppNumber,
//       floatingWhatsAppDisplay:
//         source?.contact?.floatingWhatsAppDisplay ||
//         fallback.contact.floatingWhatsAppDisplay,
//     },
//     homeSlides: normalizeSlides(
//       Array.isArray(source?.homeSlides) ? source.homeSlides : fallback.homeSlides,
//     ),
//     offerBanner: {
//       // Respect explicit booleans (so `false` sticks) but fall back when absent.
//       enabled:
//         typeof sourceOffer.enabled === "boolean"
//           ? sourceOffer.enabled
//           : fallbackOffer.enabled,
//       countdownEnabled:
//         typeof sourceOffer.countdownEnabled === "boolean"
//           ? sourceOffer.countdownEnabled
//           : fallbackOffer.countdownEnabled,
//       countdownTargetDate:
//         sourceOffer.countdownTargetDate === null
//           ? null
//           : sourceOffer.countdownTargetDate
//             ? new Date(sourceOffer.countdownTargetDate)
//             : fallbackOffer.countdownTargetDate || null,
//       slides: Array.isArray(sourceOffer.slides)
//         ? normalizeOfferSlides(sourceOffer.slides)
//         : normalizeOfferSlides(fallbackOffer.slides),
//     },
//   };
// };

// const loadSettingsDoc = async () =>
//   SiteSettings.findOne().sort({ updatedAt: -1 });

// const applySettingsPayload = (settings, payload) => {
//   for (const [section, fields] of Object.entries(payload)) {
//     for (const [field, value] of Object.entries(fields)) {
//       if (value !== undefined) {
//         settings.set(`${section}.${field}`, value);
//       }
//     }
//   }
//   return settings;
// };

// const saveUploadedAsset = async (file, folder) => {
//   if (!hasCloudinaryConfig) {
//     if (process.env.VERCEL) {
//       throw new Error(
//         "Persistent image storage is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
//       );
//     }

//     return localStorage.saveBuffer(file.buffer, {
//       originalname: file.originalname || folder,
//       mimetype: file.mimetype,
//       folder,
//     });
//   }

//   return new Promise((resolve, reject) => {
//     const stream = cloudinary.uploader.upload_stream(
//       { folder, resource_type: "image" },
//       (error, result) => {
//         if (error) return reject(error);
//         resolve(result);
//       },
//     );
//     stream.end(file.buffer);
//   });
// };

// const deleteUploadedAsset = async (media = {}) => {
//   if (!media?.publicId) return;

//   if (/cloudinary\.com/i.test(String(media.url || ""))) {
//     await cloudinary.uploader.destroy(media.publicId, {
//       resource_type: "image",
//     });
//     return;
//   }

//   await localStorage.deleteFile(media.publicId);
// };

// const getSiteSettings = async (_req, res) => {
//   try {
//     const latestSettings = await loadSettingsDoc();
//     return res.status(200).json({
//       success: true,
//       settings: mergeSettings(latestSettings),
//     });
//   } catch (error) {
//     console.error("Get site settings error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error fetching site settings",
//       error: error.message,
//     });
//   }
// };

// const updateSiteSettings = async (req, res) => {
//   try {
//     const payload = normalizeSettingsPayload(req.body);
//     const existing = await loadSettingsDoc();
//     const updatedSettings = applySettingsPayload(
//       existing || new SiteSettings(defaultSiteSettings()),
//       payload,
//     );

//     await updatedSettings.save();

//     return res.status(200).json({
//       success: true,
//       message: "Site settings updated successfully",
//       settings: mergeSettings(updatedSettings.toObject()),
//     });
//   } catch (error) {
//     console.error("Update site settings error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error updating site settings",
//       error: error.message,
//     });
//   }
// };

// // Handle logo / favicon file uploads. `assetType` is "logo" or "favicon".
// const uploadBrandingAsset = (assetType) => async (req, res) => {
//   try {
//     if (!req.file) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Image file is required" });
//     }

//     const existing = await loadSettingsDoc();
//     const previousMedia = existing?.branding?.[assetType];
//     const uploaded = await saveUploadedAsset(req.file, BRANDING_FOLDER);

//     const base = existing ? existing.toObject() : defaultSiteSettings();
//     const merged = mergeSettings(base);
//     merged.branding[assetType] = {
//       url: uploaded.url,
//       publicId: uploaded.public_id,
//     };

//     const updatedSettings = existing
//       ? Object.assign(existing, merged)
//       : new SiteSettings(merged);

//     await updatedSettings.save();

//     // Remove the old file from disk (best-effort, never blocks the response).
//     if (
//       previousMedia?.publicId &&
//       previousMedia.publicId !== uploaded.public_id
//     ) {
//       deleteUploadedAsset(previousMedia).catch((deleteError) => {
//         console.error(`Delete previous ${assetType} error:`, deleteError);
//       });
//     }

//     return res.status(200).json({
//       success: true,
//       message: `${assetType} updated successfully`,
//       settings: mergeSettings(updatedSettings.toObject()),
//     });
//   } catch (error) {
//     console.error(`Upload ${assetType} error:`, error);
//     return res.status(500).json({
//       success: false,
//       message: `Error uploading ${assetType}`,
//       error: error.message,
//     });
//   }
// };

// // Persist a new slides array onto the (single) settings document.
// const saveSlides = async (slides) => {
//   const existing = await loadSettingsDoc();
//   const base = existing ? existing.toObject() : defaultSiteSettings();
//   const merged = mergeSettings(base);
//   merged.homeSlides = normalizeSlides(slides);

//   const updatedSettings = existing
//     ? Object.assign(existing, merged)
//     : new SiteSettings(merged);

//   await updatedSettings.save();
//   return mergeSettings(updatedSettings.toObject());
// };

// const addHomeSlide = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Image file is required" });
//     }

//     const uploaded = await saveUploadedAsset(req.file, HOME_SLIDES_FOLDER);

//     const existing = await loadSettingsDoc();
//     const current = existing?.homeSlides || [];
//     const nextSlides = [
//       ...current,
//       { url: uploaded.url, publicId: uploaded.public_id, order: current.length },
//     ];

//     const settings = await saveSlides(nextSlides);

//     return res.status(200).json({
//       success: true,
//       message: "Slide added successfully",
//       settings,
//     });
//   } catch (error) {
//     console.error("Add home slide error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error adding slide",
//       error: error.message,
//     });
//   }
// };

// const deleteHomeSlide = async (req, res) => {
//   try {
//     const publicId = String(req.body?.publicId || "").trim();
//     if (!publicId) {
//       return res
//         .status(400)
//         .json({ success: false, message: "publicId is required" });
//     }

//     const existing = await loadSettingsDoc();
//     const current = existing?.homeSlides || [];
//     const removedSlide = current.find((slide) => slide.publicId === publicId);
//     const nextSlides = current.filter((slide) => slide.publicId !== publicId);

//     const settings = await saveSlides(nextSlides);

//     // Best-effort file removal.
//     deleteUploadedAsset(removedSlide || { publicId }).catch((deleteError) => {
//       console.error("Delete home slide asset error:", deleteError);
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Slide removed successfully",
//       settings,
//     });
//   } catch (error) {
//     console.error("Delete home slide error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error removing slide",
//       error: error.message,
//     });
//   }
// };

// const reorderHomeSlides = async (req, res) => {
//   try {
//     const publicIds = Array.isArray(req.body?.publicIds)
//       ? req.body.publicIds.map((id) => String(id))
//       : [];

//     const existing = await loadSettingsDoc();
//     const current = existing?.homeSlides || [];

//     // Reorder by the given publicId sequence; append any not listed.
//     const byId = new Map(current.map((slide) => [slide.publicId, slide]));
//     const ordered = [];
//     publicIds.forEach((id) => {
//       if (byId.has(id)) {
//         ordered.push(byId.get(id));
//         byId.delete(id);
//       }
//     });
//     byId.forEach((slide) => ordered.push(slide));

//     const settings = await saveSlides(ordered);

//     return res.status(200).json({
//       success: true,
//       message: "Slides reordered successfully",
//       settings,
//     });
//   } catch (error) {
//     console.error("Reorder home slides error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error reordering slides",
//       error: error.message,
//     });
//   }
// };

// /* ----------------------------- Offer Banner ----------------------------- */

// // Persist offer banner slides (and optionally the top-level banner fields).
// const saveOfferBannerSlides = async (slides, extra = {}) => {
//   const existing = await loadSettingsDoc();
//   const updatedSettings = existing || new SiteSettings(defaultSiteSettings());
//   updatedSettings.set("offerBanner.slides", normalizeOfferSlides(slides));
//   for (const [field, value] of Object.entries(extra)) {
//     updatedSettings.set(`offerBanner.${field}`, value);
//   }

//   await updatedSettings.save();
//   return mergeSettings(updatedSettings.toObject());
// };

// const addOfferBannerSlide = async (req, res) => {
//   try {
//     if (!req.file) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Image file is required" });
//     }

//     const uploaded = await saveUploadedAsset(req.file, OFFER_BANNER_FOLDER);
//     const durationMs =
//       Number(req.body?.durationMs) > 0 ? Number(req.body.durationMs) : 5000;

//     const existing = await loadSettingsDoc();
//     const current = existing?.offerBanner?.slides || [];
//     const nextSlides = [
//       ...current,
//       {
//         url: uploaded.url,
//         publicId: uploaded.public_id,
//         order: current.length,
//         durationMs,
//       },
//     ];

//     const settings = await saveOfferBannerSlides(nextSlides);

//     return res.status(200).json({
//       success: true,
//       message: "Offer banner slide added successfully",
//       settings,
//     });
//   } catch (error) {
//     console.error("Add offer banner slide error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error adding offer banner slide",
//       error: error.message,
//     });
//   }
// };

// const deleteOfferBannerSlide = async (req, res) => {
//   try {
//     const publicId = String(req.body?.publicId || "").trim();
//     if (!publicId) {
//       return res
//         .status(400)
//         .json({ success: false, message: "publicId is required" });
//     }

//     const existing = await loadSettingsDoc();
//     const current = existing?.offerBanner?.slides || [];
//     const removedSlide = current.find((slide) => slide.publicId === publicId);
//     const nextSlides = current.filter((slide) => slide.publicId !== publicId);

//     const settings = await saveOfferBannerSlides(nextSlides);

//     deleteUploadedAsset(removedSlide || { publicId }).catch((deleteError) => {
//       console.error("Delete offer banner slide asset error:", deleteError);
//     });

//     return res.status(200).json({
//       success: true,
//       message: "Offer banner slide removed successfully",
//       settings,
//     });
//   } catch (error) {
//     console.error("Delete offer banner slide error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error removing offer banner slide",
//       error: error.message,
//     });
//   }
// };

// const reorderOfferBannerSlides = async (req, res) => {
//   try {
//     const publicIds = Array.isArray(req.body?.publicIds)
//       ? req.body.publicIds.map((id) => String(id))
//       : [];
//     const durations =
//       req.body?.durations && typeof req.body.durations === "object"
//         ? req.body.durations
//         : {};

//     const existing = await loadSettingsDoc();
//     // Convert subdocs to plain objects so spreading keeps url/publicId/etc.
//     const current = (existing?.offerBanner?.slides || []).map((slide) =>
//       typeof slide.toObject === "function" ? slide.toObject() : slide,
//     );

//     const byId = new Map(current.map((slide) => [slide.publicId, slide]));
//     const ordered = [];
//     publicIds.forEach((id) => {
//       if (byId.has(id)) {
//         const slide = byId.get(id);
//         const requested = Number(durations[id]);
//         const durationMs =
//           Number.isFinite(requested) && requested > 0
//             ? requested
//             : slide.durationMs;
//         ordered.push({ ...slide, durationMs });
//         byId.delete(id);
//       }
//     });
//     // Append any slides not explicitly listed (safety net).
//     byId.forEach((slide) => ordered.push(slide));

//     const settings = await saveOfferBannerSlides(ordered);

//     return res.status(200).json({
//       success: true,
//       message: "Offer banner slides reordered successfully",
//       settings,
//     });
//   } catch (error) {
//     console.error("Reorder offer banner slides error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error reordering offer banner slides",
//       error: error.message,
//     });
//   }
// };

// module.exports = {
//   uploadMiddleware: upload.single("file"),
//   getSiteSettings,
//   updateSiteSettings,
//   uploadLogo: uploadBrandingAsset("logo"),
//   uploadFavicon: uploadBrandingAsset("favicon"),
//   addHomeSlide,
//   deleteHomeSlide,
//   reorderHomeSlides,
//   addOfferBannerSlide,
//   deleteOfferBannerSlide,
//   reorderOfferBannerSlides,
// };


const multer = require("multer");
const SiteSettings = require("../models/SiteSettings");
const localStorage = require("../config/localStorage");
const { cloudinary } = require("../config/cloudinary");

const BRANDING_FOLDER = "branding";
const HOME_SLIDES_FOLDER = "home-slides";
const OFFER_BANNER_FOLDER = "offer-banner";

const upload = multer({ storage: multer.memoryStorage() });
const hasCloudinaryConfig = Boolean(
  process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET,
);

const cleanText = (value) =>
  value === undefined || value === null ? undefined : String(value).trim();

const defaultSiteSettings = () => ({
  branding: {
    siteName: "Asian Import Export Co LTD",
    tagline: "Global Trade Solutions",
    logo: { url: "", publicId: "" },
    favicon: { url: "", publicId: "" },
  },
  contact: {
    footerWhatsAppNumber: "18083015788",
    footerWhatsAppDisplay: "+1 808-301-5788",
    floatingWhatsAppNumber: "18083015788",
    floatingWhatsAppDisplay: "+1 (808) 301-5788",
  },
  homeSlides: [],
  offerBanner: {
    enabled: true,
    countdownEnabled: true,
    countdownTargetDate: null,
    slides: [],
  },
});

const normalizeSlides = (slides) =>
  (Array.isArray(slides) ? slides : [])
    .map((slide, index) => ({
      url: String(slide?.url || "").trim(),
      publicId: String(slide?.publicId || "").trim(),
      order: Number.isFinite(slide?.order) ? Number(slide.order) : index,
    }))
    .filter((slide) => slide.url)
    .sort((a, b) => a.order - b.order)
    .map((slide, index) => ({ ...slide, order: index }));

// Helper: coerce a date-like value to Date or null.
const parseDateOrNull = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
};

const normalizeOfferSlides = (slides) =>
  (Array.isArray(slides) ? slides : [])
    .map((slide, index) => ({
      url: String(slide?.url || "").trim(),
      publicId: String(slide?.publicId || "").trim(),
      order: Number.isFinite(slide?.order) ? Number(slide.order) : index,
      durationMs:
        Number.isFinite(slide?.durationMs) && slide.durationMs > 0
          ? Number(slide.durationMs)
          : 5000,
      countdownEnabled:
        typeof slide?.countdownEnabled === "boolean"
          ? slide.countdownEnabled
          : true,
      countdownTargetDate: parseDateOrNull(slide?.countdownTargetDate),
    }))
    .filter((slide) => slide.url)
    .sort((a, b) => a.order - b.order)
    .map((slide, index) => ({ ...slide, order: index }));

// Only text fields are editable through the JSON update endpoint.
// Logo / favicon files go through the dedicated upload endpoints.
// Slide images go through the dedicated slide endpoints.
const normalizeSettingsPayload = (payload = {}) => {
  const offerPayload = payload?.offerBanner || {};
  const hasSlides = Array.isArray(offerPayload.slides);

  return {
    branding: {
      siteName: cleanText(payload?.branding?.siteName),
      tagline: cleanText(payload?.branding?.tagline),
    },
    contact: {
      footerWhatsAppNumber: cleanText(payload?.contact?.footerWhatsAppNumber),
      footerWhatsAppDisplay: cleanText(payload?.contact?.footerWhatsAppDisplay),
      floatingWhatsAppNumber: cleanText(payload?.contact?.floatingWhatsAppNumber),
      floatingWhatsAppDisplay: cleanText(payload?.contact?.floatingWhatsAppDisplay),
    },
    offerBanner: {
      enabled:
        typeof offerPayload.enabled === "boolean"
          ? offerPayload.enabled
          : undefined,
      countdownEnabled:
        typeof offerPayload.countdownEnabled === "boolean"
          ? offerPayload.countdownEnabled
          : undefined,
      countdownTargetDate:
        offerPayload.countdownTargetDate === null ||
        offerPayload.countdownTargetDate === ""
          ? null
          : offerPayload.countdownTargetDate
            ? new Date(offerPayload.countdownTargetDate)
            : undefined,
      ...(hasSlides ? { slides: normalizeOfferSlides(offerPayload.slides) } : {}),
    },
  };
};

const mergeMediaRef = (source = {}, fallback = {}) => ({
  url: source?.url ?? fallback?.url ?? "",
  publicId: source?.publicId ?? fallback?.publicId ?? "",
});

const mergeSettings = (source = {}, fallback = defaultSiteSettings()) => {
  const sourceOffer = source?.offerBanner || {};
  const fallbackOffer = fallback.offerBanner || defaultSiteSettings().offerBanner;

  return {
    branding: {
      siteName: source?.branding?.siteName || fallback.branding.siteName,
      tagline: source?.branding?.tagline || fallback.branding.tagline,
      logo: mergeMediaRef(source?.branding?.logo, fallback.branding.logo),
      favicon: mergeMediaRef(
        source?.branding?.favicon,
        fallback.branding.favicon,
      ),
    },
    contact: {
      footerWhatsAppNumber:
        source?.contact?.footerWhatsAppNumber ||
        fallback.contact.footerWhatsAppNumber,
      footerWhatsAppDisplay:
        source?.contact?.footerWhatsAppDisplay ||
        fallback.contact.footerWhatsAppDisplay,
      floatingWhatsAppNumber:
        source?.contact?.floatingWhatsAppNumber ||
        fallback.contact.floatingWhatsAppNumber,
      floatingWhatsAppDisplay:
        source?.contact?.floatingWhatsAppDisplay ||
        fallback.contact.floatingWhatsAppDisplay,
    },
    homeSlides: normalizeSlides(
      Array.isArray(source?.homeSlides) ? source.homeSlides : fallback.homeSlides,
    ),
    offerBanner: {
      enabled:
        typeof sourceOffer.enabled === "boolean"
          ? sourceOffer.enabled
          : fallbackOffer.enabled,
      countdownEnabled:
        typeof sourceOffer.countdownEnabled === "boolean"
          ? sourceOffer.countdownEnabled
          : fallbackOffer.countdownEnabled,
      countdownTargetDate:
        sourceOffer.countdownTargetDate === null
          ? null
          : sourceOffer.countdownTargetDate
            ? new Date(sourceOffer.countdownTargetDate)
            : fallbackOffer.countdownTargetDate || null,
      slides: Array.isArray(sourceOffer.slides)
        ? normalizeOfferSlides(sourceOffer.slides)
        : normalizeOfferSlides(fallbackOffer.slides),
    },
  };
};

const loadSettingsDoc = async () =>
  SiteSettings.findOne().sort({ updatedAt: -1 });

const applySettingsPayload = (settings, payload) => {
  for (const [section, fields] of Object.entries(payload)) {
    for (const [field, value] of Object.entries(fields)) {
      if (value !== undefined) {
        settings.set(`${section}.${field}`, value);
      }
    }
  }
  return settings;
};

const saveUploadedAsset = async (file, folder) => {
  if (!hasCloudinaryConfig) {
    if (process.env.VERCEL) {
      throw new Error(
        "Persistent image storage is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.",
      );
    }

    return localStorage.saveBuffer(file.buffer, {
      originalname: file.originalname || folder,
      mimetype: file.mimetype,
      folder,
    });
  }

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder, resource_type: "image" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );
    stream.end(file.buffer);
  });
};

const deleteUploadedAsset = async (media = {}) => {
  if (!media?.publicId) return;

  if (/cloudinary\.com/i.test(String(media.url || ""))) {
    await cloudinary.uploader.destroy(media.publicId, {
      resource_type: "image",
    });
    return;
  }

  await localStorage.deleteFile(media.publicId);
};

const getSiteSettings = async (_req, res) => {
  try {
    const latestSettings = await loadSettingsDoc();
    return res.status(200).json({
      success: true,
      settings: mergeSettings(latestSettings),
    });
  } catch (error) {
    console.error("Get site settings error:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching site settings",
      error: error.message,
    });
  }
};

const updateSiteSettings = async (req, res) => {
  try {
    const payload = normalizeSettingsPayload(req.body);
    const existing = await loadSettingsDoc();
    const updatedSettings = applySettingsPayload(
      existing || new SiteSettings(defaultSiteSettings()),
      payload,
    );

    await updatedSettings.save();

    return res.status(200).json({
      success: true,
      message: "Site settings updated successfully",
      settings: mergeSettings(updatedSettings.toObject()),
    });
  } catch (error) {
    console.error("Update site settings error:", error);
    return res.status(500).json({
      success: false,
      message: "Error updating site settings",
      error: error.message,
    });
  }
};

// Handle logo / favicon file uploads. `assetType` is "logo" or "favicon".
const uploadBrandingAsset = (assetType) => async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Image file is required" });
    }

    const existing = await loadSettingsDoc();
    const previousMedia = existing?.branding?.[assetType];
    const uploaded = await saveUploadedAsset(req.file, BRANDING_FOLDER);

    const base = existing ? existing.toObject() : defaultSiteSettings();
    const merged = mergeSettings(base);
    merged.branding[assetType] = {
      url: uploaded.url,
      publicId: uploaded.public_id,
    };

    const updatedSettings = existing
      ? Object.assign(existing, merged)
      : new SiteSettings(merged);

    await updatedSettings.save();

    if (
      previousMedia?.publicId &&
      previousMedia.publicId !== uploaded.public_id
    ) {
      deleteUploadedAsset(previousMedia).catch((deleteError) => {
        console.error(`Delete previous ${assetType} error:`, deleteError);
      });
    }

    return res.status(200).json({
      success: true,
      message: `${assetType} updated successfully`,
      settings: mergeSettings(updatedSettings.toObject()),
    });
  } catch (error) {
    console.error(`Upload ${assetType} error:`, error);
    return res.status(500).json({
      success: false,
      message: `Error uploading ${assetType}`,
      error: error.message,
    });
  }
};

const saveSlides = async (slides) => {
  const existing = await loadSettingsDoc();
  const base = existing ? existing.toObject() : defaultSiteSettings();
  const merged = mergeSettings(base);
  merged.homeSlides = normalizeSlides(slides);

  const updatedSettings = existing
    ? Object.assign(existing, merged)
    : new SiteSettings(merged);

  await updatedSettings.save();
  return mergeSettings(updatedSettings.toObject());
};

const addHomeSlide = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Image file is required" });
    }

    const uploaded = await saveUploadedAsset(req.file, HOME_SLIDES_FOLDER);

    const existing = await loadSettingsDoc();
    const current = existing?.homeSlides || [];
    const nextSlides = [
      ...current,
      { url: uploaded.url, publicId: uploaded.public_id, order: current.length },
    ];

    const settings = await saveSlides(nextSlides);

    return res.status(200).json({
      success: true,
      message: "Slide added successfully",
      settings,
    });
  } catch (error) {
    console.error("Add home slide error:", error);
    return res.status(500).json({
      success: false,
      message: "Error adding slide",
      error: error.message,
    });
  }
};

const deleteHomeSlide = async (req, res) => {
  try {
    const publicId = String(req.body?.publicId || "").trim();
    if (!publicId) {
      return res
        .status(400)
        .json({ success: false, message: "publicId is required" });
    }

    const existing = await loadSettingsDoc();
    const current = existing?.homeSlides || [];
    const removedSlide = current.find((slide) => slide.publicId === publicId);
    const nextSlides = current.filter((slide) => slide.publicId !== publicId);

    const settings = await saveSlides(nextSlides);

    deleteUploadedAsset(removedSlide || { publicId }).catch((deleteError) => {
      console.error("Delete home slide asset error:", deleteError);
    });

    return res.status(200).json({
      success: true,
      message: "Slide removed successfully",
      settings,
    });
  } catch (error) {
    console.error("Delete home slide error:", error);
    return res.status(500).json({
      success: false,
      message: "Error removing slide",
      error: error.message,
    });
  }
};

// const reorderHomeSlides = async (req, res) => {
//   try {
//     const publicIds = Array.isArray(req.body?.publicIds)
//       ? req.body.publicIds.map((id) => String(id))
//       : [];

//     const existing = await loadSettingsDoc();
//     const current = existing?.homeSlides || [];

//     const byId = new Map(current.map((slide) => [slide.publicId, slide]));
//     const ordered = [];
//     publicIds.forEach((id) => {
//       if (byId.has(id)) {
//         ordered.push(byId.get(id));
//         byId.delete(id);
//       }
//     });
//     byId.forEach((slide) => ordered.push(slide));

//     const settings = await saveSlides(ordered);

//     return res.status(200).json({
//       success: true,
//       message: "Slides reordered successfully",
//       settings,
//     });
//   } catch (error) {
//     console.error("Reorder home slides error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error reordering slides",
//       error: error.message,
//     });
//   }
// };


const reorderHomeSlides = async (req, res) => {
  try {
    const publicIds = Array.isArray(req.body?.publicIds)
      ? req.body.publicIds.map((id) => String(id))
      : [];

    const existing = await loadSettingsDoc();
    const current = (existing?.homeSlides || []).map((slide) =>
      typeof slide.toObject === "function" ? slide.toObject() : slide,
    );

    const byId = new Map(current.map((slide) => [slide.publicId, slide]));
    const ordered = [];
    publicIds.forEach((id) => {
      if (byId.has(id)) {
        ordered.push(byId.get(id));
        byId.delete(id);
      }
    });
    byId.forEach((slide) => ordered.push(slide));

    // ✅ Stamp the new position so normalizeSlides' sort keeps this order.
    const reindexed = ordered.map((slide, index) => ({
      ...slide,
      order: index,
    }));

    const settings = await saveSlides(reindexed);

    return res.status(200).json({
      success: true,
      message: "Slides reordered successfully",
      settings,
    });
  } catch (error) {
    console.error("Reorder home slides error:", error);
    return res.status(500).json({
      success: false,
      message: "Error reordering slides",
      error: error.message,
    });
  }
};
/* ----------------------------- Offer Banner ----------------------------- */

const saveOfferBannerSlides = async (slides, extra = {}) => {
  const existing = await loadSettingsDoc();
  const updatedSettings = existing || new SiteSettings(defaultSiteSettings());
  updatedSettings.set("offerBanner.slides", normalizeOfferSlides(slides));
  for (const [field, value] of Object.entries(extra)) {
    updatedSettings.set(`offerBanner.${field}`, value);
  }

  await updatedSettings.save();
  return mergeSettings(updatedSettings.toObject());
};

const addOfferBannerSlide = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ success: false, message: "Image file is required" });
    }

    const uploaded = await saveUploadedAsset(req.file, OFFER_BANNER_FOLDER);

    // Parse per-slide settings from the multipart body.
    const durationMs =
      Number(req.body?.durationMs) > 0 ? Number(req.body.durationMs) : 5000;

    // countdownEnabled: accept "true"/"false" strings too.
    let countdownEnabled = true;
    if (req.body?.countdownEnabled !== undefined) {
      const raw = String(req.body.countdownEnabled).toLowerCase();
      countdownEnabled = !(raw === "false" || raw === "0" || raw === "");
    }

    const countdownTargetDate = parseDateOrNull(req.body?.countdownTargetDate);

    const existing = await loadSettingsDoc();
    const current = existing?.offerBanner?.slides || [];
    const nextSlides = [
      ...current,
      {
        url: uploaded.url,
        publicId: uploaded.public_id,
        order: current.length,
        durationMs,
        countdownEnabled,
        countdownTargetDate,
      },
    ];

    const settings = await saveOfferBannerSlides(nextSlides);

    return res.status(200).json({
      success: true,
      message: "Offer banner slide added successfully",
      settings,
    });
  } catch (error) {
    console.error("Add offer banner slide error:", error);
    return res.status(500).json({
      success: false,
      message: "Error adding offer banner slide",
      error: error.message,
    });
  }
};

const deleteOfferBannerSlide = async (req, res) => {
  try {
    const publicId = String(req.body?.publicId || "").trim();
    if (!publicId) {
      return res
        .status(400)
        .json({ success: false, message: "publicId is required" });
    }

    const existing = await loadSettingsDoc();
    const current = existing?.offerBanner?.slides || [];
    const removedSlide = current.find((slide) => slide.publicId === publicId);
    const nextSlides = current.filter((slide) => slide.publicId !== publicId);

    const settings = await saveOfferBannerSlides(nextSlides);

    deleteUploadedAsset(removedSlide || { publicId }).catch((deleteError) => {
      console.error("Delete offer banner slide asset error:", deleteError);
    });

    return res.status(200).json({
      success: true,
      message: "Offer banner slide removed successfully",
      settings,
    });
  } catch (error) {
    console.error("Delete offer banner slide error:", error);
    return res.status(500).json({
      success: false,
      message: "Error removing offer banner slide",
      error: error.message,
    });
  }
};

// const reorderOfferBannerSlides = async (req, res) => {
//   try {
//     const publicIds = Array.isArray(req.body?.publicIds)
//       ? req.body.publicIds.map((id) => String(id))
//       : [];
//     const durations =
//       req.body?.durations && typeof req.body.durations === "object"
//         ? req.body.durations
//         : {};
//     // Per-slide countdown config: { [publicId]: { enabled, targetDate } }
//     const countdowns =
//       req.body?.countdowns && typeof req.body.countdowns === "object"
//         ? req.body.countdowns
//         : {};

//     const existing = await loadSettingsDoc();
//     const current = (existing?.offerBanner?.slides || []).map((slide) =>
//       typeof slide.toObject === "function" ? slide.toObject() : slide,
//     );

//     const byId = new Map(current.map((slide) => [slide.publicId, slide]));
//     const ordered = [];
//     publicIds.forEach((id) => {
//       if (byId.has(id)) {
//         const slide = byId.get(id);

//         const requestedDuration = Number(durations[id]);
//         const durationMs =
//           Number.isFinite(requestedDuration) && requestedDuration > 0
//             ? requestedDuration
//             : slide.durationMs;

//         const cd = countdowns[id] || {};
//         const countdownEnabled =
//           typeof cd.enabled === "boolean"
//             ? cd.enabled
//             : slide.countdownEnabled !== false;

//         const countdownTargetDate =
//           cd.targetDate !== undefined
//             ? parseDateOrNull(cd.targetDate)
//             : parseDateOrNull(slide.countdownTargetDate);

//         ordered.push({
//           ...slide,
//           durationMs,
//           countdownEnabled,
//           countdownTargetDate,
//         });
//         byId.delete(id);
//       }
//     });
//     // Append any slides not explicitly listed (safety net).
//     byId.forEach((slide) => ordered.push(slide));

//     const settings = await saveOfferBannerSlides(ordered);

//     return res.status(200).json({
//       success: true,
//       message: "Offer banner slides reordered successfully",
//       settings,
//     });
//   } catch (error) {
//     console.error("Reorder offer banner slides error:", error);
//     return res.status(500).json({
//       success: false,
//       message: "Error reordering offer banner slides",
//       error: error.message,
//     });
//   }
// };

const reorderOfferBannerSlides = async (req, res) => {
  try {
    const publicIds = Array.isArray(req.body?.publicIds)
      ? req.body.publicIds.map((id) => String(id))
      : [];
    const durations =
      req.body?.durations && typeof req.body.durations === "object"
        ? req.body.durations
        : {};
    // Per-slide countdown config: { [publicId]: { enabled, targetDate } }
    const countdowns =
      req.body?.countdowns && typeof req.body.countdowns === "object"
        ? req.body.countdowns
        : {};

    const existing = await loadSettingsDoc();
    const current = (existing?.offerBanner?.slides || []).map((slide) =>
      typeof slide.toObject === "function" ? slide.toObject() : slide,
    );

    const byId = new Map(current.map((slide) => [slide.publicId, slide]));
    const ordered = [];
    publicIds.forEach((id) => {
      if (byId.has(id)) {
        const slide = byId.get(id);

        const requested = Number(durations[id]);
        const durationMs =
          Number.isFinite(requested) && requested > 0
            ? requested
            : slide.durationMs;

        // Countdown may come as a nested object { enabled, targetDate }
        // (used by the current frontend) — handle both shapes.
        const cd = countdowns[id] || {};
        const hasEnabled = typeof cd.enabled === "boolean";
        const hasTarget = Object.prototype.hasOwnProperty.call(
          cd,
          "targetDate",
        );

        ordered.push({
          ...slide,
          durationMs,
          ...(hasEnabled ? { countdownEnabled: cd.enabled } : {}),
          ...(hasTarget
            ? { countdownTargetDate: parseDateOrNull(cd.targetDate) }
            : {}),
        });
        byId.delete(id);
      }
    });
    // Append any slides not explicitly listed (safety net).
    byId.forEach((slide) => ordered.push(slide));

    // ✅ Stamp the new position so normalizeOfferSlides' sort keeps this order.
    const reindexed = ordered.map((slide, index) => ({
      ...slide,
      order: index,
    }));

    const settings = await saveOfferBannerSlides(reindexed);

    return res.status(200).json({
      success: true,
      message: "Offer banner slides reordered successfully",
      settings,
    });
  } catch (error) {
    console.error("Reorder offer banner slides error:", error);
    return res.status(500).json({
      success: false,
      message: "Error reordering offer banner slides",
      error: error.message,
    });
  }
};

module.exports = {
  uploadMiddleware: upload.single("file"),
  getSiteSettings,
  updateSiteSettings,
  uploadLogo: uploadBrandingAsset("logo"),
  uploadFavicon: uploadBrandingAsset("favicon"),
  addHomeSlide,
  deleteHomeSlide,
  reorderHomeSlides,
  addOfferBannerSlide,
  deleteOfferBannerSlide,
  reorderOfferBannerSlides,
};