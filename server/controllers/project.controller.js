import Project from "../models/project.model.js";

const getProjects = async (req, res) => {
    try {
        const projects = await Project.find();
        res.status(200).json(projects);
    } catch (err) {
        res.status(400).json({
            error: "no projects found"
        });
    }
};

const getProjectById = async (req, res) => {
    try {
        const project = await Project.findById(req.params.id);

        res.status(200).json(project);
    } catch (err) {
        res.status(400).json({
            error: "project not found"
        });
    }
};

const createProject = async (req, res) => {
    try {
        const project = await Project.create(req.body);
        res.status(201).json(project);
    } catch (err) {
        res.status(400).json({
            error: "failed to create project"
        });
    }
};

const updateProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json(project);
    } catch (err) {
        res.status(400).json({
            error: "failed to update project"
        });
    }
};

const deleteProject = async (req, res) => {
    try {
        await Project.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Project deleted"
        });
    } catch (err) {
        res.status(400).json({
            error: "failed to delete project"
        });
    }
};

const deleteAllProjects = async (req, res) => {
    try {
        await Project.deleteMany({});

        res.status(200).json({
            message: "All projects deleted"
        });
    } catch (err) {
        res.status(400).json({
            error: "failed to delete all projects"
        });
    }
};





export default {
    getProjects,
    getProjectById,
    createProject,
    updateProject,
    deleteProject,
    deleteAllProjects
};