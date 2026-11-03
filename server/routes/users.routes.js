import express from "express";
import UsersCtrl from "../controllers/users.controller.js";
import authCtrl from "../controllers/auth.controller.js";

const router = express.Router();
// get all users, create a new user, delete all users
router.route("/api/users")
  .get( UsersCtrl.getUsers)
  .post( UsersCtrl.createUser)
  .delete(authCtrl.requireSignin, UsersCtrl.deleteAllUsers);
 

// get a user by ID, update a user, delete a user
router.route("/api/users/:id")
  .get(authCtrl.requireSignin, UsersCtrl.getUserById)
  .put(authCtrl.requireSignin,  authCtrl.hasAuthorization, UsersCtrl.updateUser)
  .delete(authCtrl.requireSignin,  authCtrl.hasAuthorization, UsersCtrl.deleteUser);

  


export default router;