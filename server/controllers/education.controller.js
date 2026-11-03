import Education from "../models/education.model.js";

const getEducations = async (req, res) => {
    try {
        const educations = await Education.find();
        res.status(200).json(educations);
    } catch (err) {
        res.status(400).json({
            error: "no educations found"
        });
    }
};
const getEducationById = async (req, res) => {
    try {
        const education = await Education.findById(req.params.id);

        res.status(200).json(education);
    } catch (err) {
        res.status(400).json({
            error: "education not found"
        });
    }
};


const createEducation = async (req, res) => {
    try {
        const education = await Education.create(req.body);
        res.status(201).json(education);
    } catch (err) {
        res.status(400).json({
            error: "failed to create education"
        });
    }
};

const updateEducation = async (req, res) => {
    try {
        const education = await Education.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(education);
    } catch (err) {
        res.status(400).json({
            error: "failed to update education"
        });
    }
};

const deleteEducation = async (req, res) => {
    try {
        await Education.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Education deleted"
        });
    } catch (err) {
        res.status(400).json({
            error: "failed to delete education"
        });
    }
};
const deleteAllEducations = async (req, res) => {
    try {
        await Education.deleteMany({});

        res.status(200).json({
            message: "All educations deleted"
        });
    } catch (err) {
        res.status(400).json({
            error: "failed to delete all educations"
        });
    }
};



export default {
    getEducations,
    getEducationById,
    createEducation,
    updateEducation,
    deleteEducation,
    deleteAllEducations
};              
    