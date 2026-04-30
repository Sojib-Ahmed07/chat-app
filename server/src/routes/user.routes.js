import { Router } from "express";
import { getAllUsers, getCurrentUser, registerUser } from "../controllers/user.controller.js";
import { upload } from "../middlewares/multer.middleware.js";

const router = Router();


router.route("/register").post(
    upload.single("avatar"), 
    registerUser
);
router.route("/profile/:uid").get(getCurrentUser);
router.route("/all").get(getAllUsers);



export default router;