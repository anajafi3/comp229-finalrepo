import express from "express";
import projectCtrl from "../controllers/project.controller.js";
import authCtrl from "../controllers/auth.controller.js";
const router = express.Router();
// get all projects, create a new project, delete all projects
router.route("/api/projects")
  .get(projectCtrl.getProjects)
  .post(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.createProject)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.deleteAllProjects);
// get a project by ID, update a project, delete a project
router.route("/api/projects/:id")
  .get(projectCtrl.getProjectById)
  .put(authCtrl.requireSignin, authCtrl.isAdmin, projectCtrl.updateProject)
  .delete(authCtrl.requireSignin, authCtrl.isAdmin,  projectCtrl.deleteProject);

export default router;
