import express from "express";

import studentRoutes from "./student.js";
import teacherRoutes from "./teacher.js";
import attendanceRoutes from "./attendance.js";
import userRoutes from "./user.js";
import gradeRoutes from "./grade.js";
import examRoutes from "./exam.js";
import timetableRoutes from "./timetable.js";
import notificationRoutes from "./notification.js";
import assignmentRoutes from "./assignment.js";
import libraryRoutes from "./library.js";
import announcementRoutes from "./announcement.js";
import feeRoutes from "./fee.js";

const router = express.Router();

router.use("/students", studentRoutes);
router.use("/teachers", teacherRoutes);
router.use("/attendance", attendanceRoutes);
router.use("/users", userRoutes);
router.use("/grades", gradeRoutes);
router.use("/exams", examRoutes);
router.use("/timetable", timetableRoutes);
router.use("/notifications", notificationRoutes);
router.use("/assignments", assignmentRoutes);
router.use("/library", libraryRoutes);
router.use("/announcements", announcementRoutes);
router.use("/fees", feeRoutes);

export default router;