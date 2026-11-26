const express = require("express");
const {
  placeOrderInquiry,
  getMyInquiries,
  getAllInquiries,
  updateInquiryStatus,
  deleteInquiry,
  createInvoiceFromInquiry,
  getMyInvoices,
  getAllInvoices,
  deleteInvoice,
  downloadInvoicePdf,
   getInvoiceById,   // <-- add
  updateInvoice,
} = require("../controllers/orderFlowController");
const {
  authenticate,
  optionalAuthenticate,
  requireAdmin,
  requireStaff,
} = require("../middleware/auth");

const router = express.Router();

// Guest checkout allowed: logged-in customers are recognised via the token,
// while guests without a token can still place an inquiry.
router.post("/inquiries/place-order", optionalAuthenticate, placeOrderInquiry);
router.get("/inquiries/my", authenticate, getMyInquiries);
router.get("/inquiries", authenticate, requireStaff, getAllInquiries);
router.patch("/inquiries/:inquiryId/status", authenticate, requireStaff, updateInquiryStatus);
router.delete("/inquiries/:inquiryId", authenticate, deleteInquiry);

router.post("/invoices", authenticate, requireAdmin, createInvoiceFromInquiry);
router.get("/invoices/my", authenticate, getMyInvoices);
router.get("/invoices", authenticate, requireStaff, getAllInvoices);
router.get("/invoices/:invoiceId", authenticate, requireStaff, getInvoiceById);   // <-- add
router.put("/invoices/:invoiceId", authenticate, requireAdmin, updateInvoice);  
router.delete("/invoices/:invoiceId", authenticate, requireAdmin, deleteInvoice);
router.get("/invoices/:invoiceId/pdf", authenticate, downloadInvoicePdf);

module.exports = router;





// const express = require("express");
// const {
//   placeOrderInquiry,
//   getMyInquiries,
//   getAllInquiries,
//   updateInquiryStatus,
//   deleteInquiry,
//   createInvoiceFromInquiry,
//   getMyInvoices,
//   getAllInvoices,
//   deleteInvoice,
//   downloadInvoicePdf,
//   getInvoiceById,   // <-- add
//   updateInvoice,    // <-- add
// } = require("../controllers/orderFlowController");
// const {
//   authenticate,
//   optionalAuthenticate,
//   requireAdmin,
//   requireStaff,
// } = require("../middleware/auth");

// const router = express.Router();

// // Guest checkout allowed: logged-in customers are recognised via the token,
// // while guests without a token can still place an inquiry.
// router.post("/inquiries/place-order", optionalAuthenticate, placeOrderInquiry);
// router.get("/inquiries/my", authenticate, getMyInquiries);
// router.get("/inquiries", authenticate, requireStaff, getAllInquiries);
// router.patch("/inquiries/:inquiryId/status", authenticate, requireStaff, updateInquiryStatus);
// router.delete("/inquiries/:inquiryId", authenticate, deleteInquiry);

// router.post("/invoices", authenticate, requireAdmin, createInvoiceFromInquiry);
// router.get("/invoices/my", authenticate, getMyInvoices);
// router.get("/invoices", authenticate, requireStaff, getAllInvoices);
// router.get("/invoices/:invoiceId/pdf", authenticate, downloadInvoicePdf);
// router.get("/invoices/:invoiceId", authenticate, requireStaff, getInvoiceById);   // <-- add
// router.put("/invoices/:invoiceId", authenticate, requireAdmin, updateInvoice);    // <-- add
// router.delete("/invoices/:invoiceId", authenticate, requireAdmin, deleteInvoice);

// module.exports = router;