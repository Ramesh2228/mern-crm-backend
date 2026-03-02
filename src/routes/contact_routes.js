const express = require("express");
const router = express.Router();

const {
  createContact,
  getContacts,
  getSingleContact,
  updateContact,
  deleteContact,
} = require("../controllers/contact_controller");

const authMiddleware = require("../middleware/auth_middleware");

// All routes protected
router.use(authMiddleware);

// Create contact
router.post("/", createContact);

// Get all contacts (Pagination + Search)
router.get("/", getContacts);

// Get single contact
router.get("/:id", getSingleContact);

// Update contact
router.put("/:id", updateContact);

// Delete contact
router.delete("/:id", deleteContact);

module.exports = router;