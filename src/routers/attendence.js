import express from "express";
import attendanceController from "../controller/attendance.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

// mark attendance
router.post("/", attendanceController.markAttendance);

// get all attendance records
router.get("/", attendanceController.getAllAttendance);

// get attendance by student
router.get("/student/:studentId", attendanceController.getStudentAttendance);

// update attendance
router.put("/:id", attendanceController.updateAttendance);

// delete attendance
router.delete("/:id", attendanceController.deleteAttendance);

export default router;