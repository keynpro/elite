import express from "express";
import * as controller from "../controller/examController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createExam);
router.get("/", controller.getExams);
router.get("/:id", controller.getExamById);
router.put("/:id", controller.updateExam);
router.delete("/:id", controller.deleteExam);

export default router;