const Contact = require("../models/contact_model");
const { logActivity } = require("../utils/activity_logs");
exports.createContact = async (req, res) => {
  try {
    const contact = await Contact.create({
      ...req.body,
      user: req.user.id,
    });
 await logActivity({
      user: req.user, // 🔥 Logged-in user
      action: "Created",
      target: `user ${contact.name}`,
    });

    res.status(201).json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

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
 await logActivity({
      user: req.user, // 🔥 Logged-in user
      action: "updated",
      target: `user ${contact.name}`,
    });

    res.json(contact);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};

exports.deleteContact = async (req, res) => {
  try {
    console.log("USER:", req.user);

    const contact = await Contact.findById(req.params.id);

    console.log("CONTACT:", contact);

    if (!contact) {
      return res.status(404).json({ message: "Contact not found" });
    }

    await logActivity({
      user: req.user,
      action: "deleted",
      target: `contact ${contact.name}`,
    });

    await contact.deleteOne();

    res.json({ message: "Contact deleted successfully" });

  } catch (error) {
    console.log("DELETE ERROR:", error);
    res.status(500).json({ message: error.message });
  }
};