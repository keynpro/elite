import express from "express";
import userController from "../controller/user.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

// public routes
router.post("/register", userController.register);
router.post("/login", userController.login);

// protected routes
router.use(authMiddleware);

router.get("/me", userController.getProfile);
router.put("/me", userController.updateProfile);

router.get("/", userController.getAllUsers);
router.delete("/:id", userController.deleteUser);

export default router;