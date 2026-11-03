import express from "express";
import educationCtrl from "../controllers/education.controller.js";

const router = express.Router();
// get all educations, create a new education, delete all educations
router.route("/api/educations")
  .get(educationCtrl.getEducations)
  .post(educationCtrl.createEducation)
  .delete(educationCtrl.deleteAllEducations);
// get an education by ID, update an education, delete an education
router.route("/api/educations/:id")
  .get(educationCtrl.getEducationById)
  .put(educationCtrl.updateEducation)
  .delete(educationCtrl.deleteEducation);

export default router;
