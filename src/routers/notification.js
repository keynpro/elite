import express from "express";
import * as controller from "../controller/notificationController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createNotification);
router.post("/broadcast", controller.broadcastNotification);
router.get("/", controller.getNotifications);
router.get("/unread-count", controller.getUnreadCount);
router.get("/:id", controller.getNotificationById);
router.put("/:id/read", controller.markAsRead);
router.put("/read-all", controller.markAllAsRead);
router.delete("/:id", controller.deleteNotification);

export default router;