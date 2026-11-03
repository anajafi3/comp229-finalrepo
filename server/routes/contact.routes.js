import express from "express";
import contactCtrl from "../controllers/contact.controller.js";

const router = express.Router();
// get all contacts, create a new contact, delete all contacts
router.route("/api/contacts")
  .get(contactCtrl.getContacts)
  .post(contactCtrl.createContact)
  .delete(contactCtrl.deleteAllContacts);

// get a contact by ID, update a contact, delete a contact
router.route("/api/contacts/:id")
  .get(contactCtrl.getContactById)
  .put(contactCtrl.updateContact)
  .delete(contactCtrl.deleteContact);

export default router;
