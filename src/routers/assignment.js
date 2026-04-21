import express from "express";
import * as controller from "../controller/assignmentController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createAssignment);
router.get("/", controller.getAssignments);
router.get("/pending/:studentId", controller.getPendingAssignments);
router.get("/submissions/student/:studentId", controller.getStudentSubmissions);
router.get("/:id", controller.getAssignmentById);
router.get("/:id/submissions", controller.getSubmissions);
router.put("/:id", controller.updateAssignment);
router.delete("/:id", controller.deleteAssignment);
router.post("/submit", controller.submitAssignment);
router.put("/submissions/:submissionId/grade", controller.gradeSubmission);

export default router;