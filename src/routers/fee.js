import express from "express";
import * as controller from "../controller/feeController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/", controller.createFee);
router.get("/", controller.getFees);
router.get("/unpaid", controller.getUnpaidFees);
router.get("/summary", controller.getFeeSummary);
router.get("/student/:studentId", controller.getStudentFees);
router.get("/:id", controller.getFeeById);
router.put("/:id", controller.updateFee);
router.put("/:id/payment", controller.processPayment);
router.delete("/:id", controller.deleteFee);

export default router;