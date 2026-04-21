import express from "express";
import studentController from "../controller/student.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

// GET all students
router.get("/", studentController.getAllStudents);

// GET student by ID
router.get("/:id", studentController.getStudentById);

// CREATE student
router.post("/", studentController.createStudent);

// UPDATE student
router.put("/:id", studentController.updateStudent);

// DELETE student
router.delete("/:id", studentController.deleteStudent);

export default router;