import express from "express";
import * as controller from "../controller/announcementController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createAnnouncement);
router.get("/", controller.getAnnouncements);
router.get("/active", controller.getActiveAnnouncements);
router.get("/:id", controller.getAnnouncementById);
router.put("/:id", controller.updateAnnouncement);
router.delete("/:id", controller.deleteAnnouncement);

export default router;