const express = require("express");
const router = express.Router();

const {
  createContact,
  getContacts,
  getSingleContact,
  updateContact,
  deleteContact,
} = require("../controllers/contact_controller");

const { protect } = require("../middleware/auth_middleware");

router.post("/",protect, createContact);

router.get("/", protect, getContacts);

router.get("/:id",protect, getSingleContact);

router.put("/:id",protect, updateContact);

router.delete("/:id",protect, deleteContact);

module.exports = router;