import Contact from "../models/contact.model.js";

const getContacts = async (req, res) => {
    try {
        const contacts = await Contact.find();
        res.status(200).json(contacts);
    } catch (err) {
        res.status(400).json({
            error: "no contacts found"
        });
    }
};

const getContactById = async (req, res) => {
    try {
        const contact = await Contact.findById(req.params.id);

        res.status(200).json(contact);
    } catch (err) {
        res.status(400).json({
            error: "contact not found"
        });
    }
};

const createContact = async (req, res) => {
    try {
        const contact = await Contact.create(req.body);
        res.status(201).json(contact);
    } catch (err) {
        res.status(400).json({
            error: "failed to create contact"
        });
    }
};

const updateContact = async (req, res) => {
    try {
        const contact = await Contact.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(contact);
    } catch (err) {
        res.status(400).json({
            error: "failed to update contact"
        });
    }
};

const deleteContact = async (req, res) => {
    try {
        await Contact.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Contact deleted"
        });
    } catch (err) {
        res.status(400).json({
            error: "failed to delete contact"
        });
    }
};

const deleteAllContacts = async (req, res) => {
    try {
        await Contact.deleteMany({});

        res.status(200).json({
            message: "All contacts deleted"
        });
    } catch (err) {
        res.status(400).json({
            error: "failed to delete all contacts"
        });
    }
};

export default {
    getContacts,
    getContactById,
    createContact,
    updateContact,
    deleteContact,
    deleteAllContacts
};              
              
