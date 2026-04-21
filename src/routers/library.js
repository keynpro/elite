import express from "express";
import * as controller from "../controller/libraryController.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

router.use(authMiddleware);

router.post("/books", controller.createBook);
router.get("/books", controller.getBooks);
router.get("/books/:id", controller.getBookById);
router.put("/books/:id", controller.updateBook);
router.delete("/books/:id", controller.deleteBook);

router.post("/borrow", controller.borrowBook);
router.put("/return/:id", controller.returnBook);
router.get("/records", controller.getBorrowRecords);
router.get("/records/student/:studentId", controller.getStudentBorrowHistory);
router.get("/records/overdue", controller.getOverdueRecords);

export default router;