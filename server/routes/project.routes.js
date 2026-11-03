import express from "express";
import projectCtrl from "../controllers/project.controller.js";

const router = express.Router();
// get all projects, create a new project, delete all projects
router.route("/api/projects")
  .get(projectCtrl.getProjects)
  .post(projectCtrl.createProject)
  .delete(projectCtrl.deleteAllProjects);
// get a project by ID, update a project, delete a project
router.route("/api/projects/:id")
  .get(projectCtrl.getProjectById)
  .put(projectCtrl.updateProject)
  .delete(projectCtrl.deleteProject);

export default router;
