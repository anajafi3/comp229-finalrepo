import express from "express";
import educationCtrl from "../controllers/education.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
// get all educations, create a new education, delete all educations
router.route("/api/educations")
  .get(educationCtrl.getEducations)
  .post( authCtrl.requireSignin,authCtrl.isAdmin, educationCtrl.createEducation)
  .delete( authCtrl.requireSignin,authCtrl.isAdmin, educationCtrl.deleteAllEducations);
// get an education by ID, update an education, delete an education
router.route("/api/educations/:id")
  .get(educationCtrl.getEducationById)
  .put( authCtrl.requireSignin,authCtrl.isAdmin, educationCtrl.updateEducation)
  .delete(authCtrl.requireSignin,authCtrl.isAdmin, educationCtrl.deleteEducation);

export default router;
