import express from "express";
import contactCtrl from "../controllers/contact.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
// get all contacts, create a new contact, delete all contacts
router.route("/api/contacts")
  .get(contactCtrl.getContacts)
  .post(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.createContact)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.deleteAllContacts);

// get a contact by ID, update a contact, delete a contact
router.route("/api/contacts/:id")
  .get(contactCtrl.getContactById)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.updateContact)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, contactCtrl.deleteContact);

export default router;
