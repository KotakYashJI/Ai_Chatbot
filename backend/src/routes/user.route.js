import express from "express"
import { getallusers, getloginuser, loginuser, registeruser } from "../controllers/user.controller.js";
import { authuser } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/",getallusers);

router.get("/loginuser",authuser,getloginuser);

router.post("/register",registeruser);

router.post("/login",loginuser);


export default router;