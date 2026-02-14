const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");

//@desc Contact Controller
//@route GET /api/contact
//@access private
const getContacts = asyncHandler(async (req, res) => {
  console.log("Get all contacts");
  const contacts = await Contact.find({
    user_id: req.user.id,
  });
  res.status(200).json(contacts);
});

// @desc Create a contact
// @route POST /api/contact
// @access private
const createContact = asyncHandler(async (req, res) => {
  console.log(req.body);
  const { name, email, phone } = req.body;

  if (!name || !email || !phone) {
    res.status(400).json({ message: "All fields are mandatory" });
    throw new Error("All fields are mandatory");
  }

  const contact = await Contact.create({
    name,
    email,
    phone,
    user_id: req.user.id,
  });

  res.status(201).json(contact);
});

// @desc Get a contact by ID
// @route GET /api/contact/:id
// @access private

const getContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (contact.user_id.toString() !== req.user.id) {
    res
      .status(403)
      .json({ message: "User is not authorized to access this contact" });
    throw new Error("User is not authorized to access this contact");
  }

  if (!contact) {
    res.status(404).json({ message: "Contact not found" });
    throw new Error("Contact not found");
  }

  res.status(200).json(contact);
});

// @desc Update a contact by ID
// @route PUT /api/contact/:id
// @access private
const updateContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (contact.user_id.toString() !== req.user.id) {
    res
      .status(403)
      .json({ message: "User is not authorized to access this contact" });
    throw new Error("User is not authorized to access this contact");
  }

  if (!contact) {
    res.status(404).json({ message: "Contact not found" });
    throw new Error("Contact not found");
  }

  const updatedContact = await Contact.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true },
  );

  res.status(200).json(updatedContact);
});

// @desc Delete a contact by ID
// @route DELETE /api/contact/:id
// @access private
const deleteContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);

  if (contact.user_id.toString() !== req.user.id) {
    res
      .status(403)
      .json({ message: "User is not authorized to access this contact" });
    throw new Error("User is not authorized to access this contact");
  }

  if (!contact) {
    res.status(404).json({ message: "Contact not found" });
    throw new Error("Contact not found");
  }

  const deletedContact = await Contact.deleteOne({ _id: req.params.id });

  res.status(200).json(deletedContact);
});

module.exports = {
  getContacts,
  createContact,
  getContactById,
  updateContactById,
  deleteContactById,
};
