

// const mongoose = require("mongoose");

// const contactSchema = new mongoose.Schema(
//   {
//     footerWhatsAppNumber: { type: String, default: "" },
//     footerWhatsAppDisplay: { type: String, default: "" },
//     floatingWhatsAppNumber: { type: String, default: "" },
//     floatingWhatsAppDisplay: { type: String, default: "" },
//   },
//   { _id: false },
// );

// const mediaRefSchema = new mongoose.Schema(
//   {
//     url: { type: String, default: "" },
//     publicId: { type: String, default: "" },
//   },
//   { _id: false },
// );

// const brandingSchema = new mongoose.Schema(
//   {
//     siteName: { type: String, default: "" },
//     tagline: { type: String, default: "" },
//     logo: { type: mediaRefSchema, default: () => ({}) },
//     favicon: { type: mediaRefSchema, default: () => ({}) },
//   },
//   { _id: false },
// );

// const homeSlideSchema = new mongoose.Schema(
//   {
//     url: { type: String, default: "" },
//     publicId: { type: String, default: "" },
//     order: { type: Number, default: 0 },
//   },
//   { _id: false },
// );

// // Offer banner slide: each slide carries its own display duration.
// const offerBannerSlideSchema = new mongoose.Schema(
//   {
//     url: { type: String, default: "" },
//     publicId: { type: String, default: "" },
//     order: { type: Number, default: 0 },
//     durationMs: { type: Number, default: 5000 },
//   },
//   { _id: false },
// );

// const offerBannerSchema = new mongoose.Schema(
//   {
//     enabled: { type: Boolean, default: true },
//     countdownEnabled: { type: Boolean, default: true },
//     countdownTargetDate: { type: Date, default: null },
//     slides: { type: [offerBannerSlideSchema], default: [] },
//   },
//   { _id: false },
// );

// const siteSettingsSchema = new mongoose.Schema(
//   {
//     branding: {
//       type: brandingSchema,
//       default: () => ({}),
//     },
//     contact: {
//       type: contactSchema,
//       default: () => ({}),
//     },
//     homeSlides: {
//       type: [homeSlideSchema],
//       default: [],
//     },
//     offerBanner: {
//       type: offerBannerSchema,
//       default: () => ({}),
//     },
//   },
//   { timestamps: true },
// );

// module.exports =
//   mongoose.models.SiteSettings ||
//   mongoose.model("SiteSettings", siteSettingsSchema);


const mongoose = require("mongoose");

const contactSchema = new mongoose.Schema(
  {
    footerWhatsAppNumber: { type: String, default: "" },
    footerWhatsAppDisplay: { type: String, default: "" },
    floatingWhatsAppNumber: { type: String, default: "" },
    floatingWhatsAppDisplay: { type: String, default: "" },
  },
  { _id: false },
);

const mediaRefSchema = new mongoose.Schema(
  {
    url: { type: String, default: "" },
    publicId: { type: String, default: "" },
  },
  { _id: false },
);

const brandingSchema = new mongoose.Schema(
  {
    siteName: { type: String, default: "" },
    tagline: { type: String, default: "" },
    logo: { type: mediaRefSchema, default: () => ({}) },
    favicon: { type: mediaRefSchema, default: () => ({}) },
  },
  { _id: false },
);

const homeSlideSchema = new mongoose.Schema(
  {
    url: { type: String, default: "" },
    publicId: { type: String, default: "" },
    order: { type: Number, default: 0 },
  },
  { _id: false },
);

// Offer banner slide: each slide carries its own display duration
// AND its own countdown configuration.
const offerBannerSlideSchema = new mongoose.Schema(
  {
    url: { type: String, default: "" },
    publicId: { type: String, default: "" },
    order: { type: Number, default: 0 },
    durationMs: { type: Number, default: 5000 },
    // Per-slide countdown
    countdownEnabled: { type: Boolean, default: true },
    countdownTargetDate: { type: Date, default: null },
  },
  { _id: false },
);

const offerBannerSchema = new mongoose.Schema(
  {
    enabled: { type: Boolean, default: true },
    // Global master switches (kept for backward compat)
    countdownEnabled: { type: Boolean, default: true },
    countdownTargetDate: { type: Date, default: null },
    slides: { type: [offerBannerSlideSchema], default: [] },
  },
  { _id: false },
);

const siteSettingsSchema = new mongoose.Schema(
  {
    branding: {
      type: brandingSchema,
      default: () => ({}),
    },
    contact: {
      type: contactSchema,
      default: () => ({}),
    },
    homeSlides: {
      type: [homeSlideSchema],
      default: [],
    },
    offerBanner: {
      type: offerBannerSchema,
      default: () => ({}),
    },
  },
  { timestamps: true },
);

module.exports =
  mongoose.models.SiteSettings ||
  mongoose.model("SiteSettings", siteSettingsSchema);