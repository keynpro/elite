import express from "express";
import * as controller from "../controller/timetableController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createTimetable);
router.get("/", controller.getTimetables);
router.get("/class/:classId/:academicYear/:term", controller.getTimetableByClass);
router.get("/teacher/:teacherId/:academicYear/:term", controller.getTimetableByTeacher);
router.get("/:id", controller.getTimetableById);
router.put("/:id", controller.updateTimetable);
router.delete("/:id", controller.deleteTimetable);

export default router;