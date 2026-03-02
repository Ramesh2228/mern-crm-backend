const Contact = require("../models/contact_model");

// ================= CREATE CONTACT =================
exports.createContact = async (req, res) => {
  try {
    const contact = await Contact.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= GET CONTACTS (Pagination + Search) =================
exports.getContacts = async (req, res) => {
  try {
    const { page = 1, search = "",limit } = req.query;
    

    const query = {
      user: req.user.id,
      $or: [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ],
    };

    const contacts = await Contact.find(query)
      .skip((page - 1) * limit)
      .limit(limit)
      .sort({ createdAt: -1 });

    const total = await Contact.countDocuments(query);

    res.json({
      contacts,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= GET SINGLE CONTACT =================
exports.getSingleContact = async (req, res) => {
  try {
    const contact = await Contact.findOne({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= UPDATE CONTACT =================
exports.updateContact = async (req, res) => {
  try {
    const contact = await Contact.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true }
    );

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

// ================= DELETE CONTACT =================
exports.deleteContact = async (req, res) => {
  try {
    const contact = await Contact.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    res.json({ message: "Contact deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};