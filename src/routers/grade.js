import express from "express";
import * as controller from "../controller/gradeController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createGrade);
router.get("/", controller.getGrades);
router.get("/student/:studentId", controller.getStudentGrades);
router.get("/student/:studentId/average", controller.getStudentAverage);
router.get("/:id", controller.getGradeById);
router.put("/:id", controller.updateGrade);
router.delete("/:id", controller.deleteGrade);

export default router;