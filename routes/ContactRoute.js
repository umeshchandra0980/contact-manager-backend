const express = require("express");
const router = express.Router();
const validateToken = require("../Middleware/validateUser");
const { getContact, getContacts, createContact, updateContact, deleteContact } = require('../Controllers/ContactControllers');

// Apply token validation to all routes
router.use(validateToken);

// CRUD routes
router.route("/")
  .get(getContacts)     // Get all contacts
  .post(createContact); // Create a new contact

router.route("/:id")
  .get(getContact)      // Get single contact by id
  .put(updateContact)   // Update contact by id
  .delete(deleteContact); // Delete contact by id

module.exports = router;
