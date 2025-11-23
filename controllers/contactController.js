const asyncHandler = require("express-async-handler");
const Contact = require("../models/contactModel");
const { NOT_FOUND, OK } = require("../constants/StatusCode");

//@desc get all contacts
//@route GET /api/contacts
//@access public
const getContacts = asyncHandler(async (req, res) => {
  const contacts = await Contact.find();
  res.status(200).json(contacts);
});

//@desc create a contact
//@route POST /api/contacts
//@access public
const createContact = async (req, res) => {
  const { name, email, phone } = req.body;
  if (!name || !email || !phone) {
    return res.json({ message: "All fields are mandatory!" });
  }
  const contact = await Contact.create({
    name,
    email,
    phone,
  });
  if (contact) {
    return res.status(201).json(contact);
  }

  throw new Error("Failed to create contact");
};

//@desc get a contact by id
//@route GET /api/contacts/:id
//@access public
const getContactById = asyncHandler(async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  if (!contact) {
    throw { message: "Contact not found", statusCode: 404 };
  }
  res
    .status(OK)
    .json({ message: `Contact Fetched Successfully`, data: contact });
});

//@desc update a contact by id
//@route PUT /api/contacts/:id
//@access public
const updateContactById = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      throw { message: "Contact not found", statusCode: NOT_FOUND };
    }
    const updatedContact = await Contact.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
  res.status(200).json(updatedContact);
});

//@desc delete a contact by id
//@route DELETE /api/contacts/:id
//@access public
const deleteContactById = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    if (!contact) {
      throw { message: "Contact not found", statusCode: NOT_FOUND };
    }
    await Contact.findByIdAndDelete(req.params.id);
  res.status(200).json({ status:true, message: `Deleted contact with id ${req.params.id}` });
});

module.exports = {
  getContacts,
  createContact,
  getContactById,
  updateContactById,
  deleteContactById,
};
