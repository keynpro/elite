import { Book, BorrowRecord, Student } from "../database/models/index.js";

export const createBook = async (data) => {
  const book = await Book.create(data);
  
  return {
    success: true,
    data: book,
  };
};

export const getBooks = async (filters = {}) => {
  const where = {};
  if (filters.category) where.category = filters.category;
  if (filters.author) where.author = { $like: `%${filters.author}%` };
  if (filters.title) where.title = { $like: `%${filters.title}%` };
  if (filters.isActive !== undefined) where.isActive = filters.isActive;

  const books = await Book.findAll({
    where,
    order: [["title", "ASC"]],
  });

  return {
    success: true,
    data: books,
  };
};

export const getBookById = async (id) => {
  const book = await Book.findByPk(id);

  if (!book) {
    throw new Error("Book not found");
  }

  return {
    success: true,
    data: book,
  };
};

export const updateBook = async (id, data) => {
  const book = await Book.findByPk(id);
  if (!book) {
    throw new Error("Book not found");
  }

  await book.update(data);

  return {
    success: true,
    data: book,
  };
};

export const deleteBook = async (id) => {
  const book = await Book.findByPk(id);
  if (!book) {
    throw new Error("Book not found");
  }

  await book.destroy();

  return {
    success: true,
    message: "Book deleted successfully",
  };
};

export const borrowBook = async (data) => {
  const book = await Book.findByPk(data.bookId);
  if (!book) {
    throw new Error("Book not found");
  }

  if (book.availableCopies <= 0) {
    throw new Error("No copies available");
  }

  const borrowRecord = await BorrowRecord.create({
    ...data,
    status: "borrowed",
  });

  await book.update({
    availableCopies: book.availableCopies - 1,
  });

  return {
    success: true,
    data: borrowRecord,
  };
};

export const returnBook = async (id) => {
  const record = await BorrowRecord.findByPk(id);
  if (!record) {
    throw new Error("Borrow record not found");
  }

  if (record.status === "returned") {
    throw new Error("Book already returned");
  }

  const returnDate = new Date();
  let fineAmount = 0;
  let status = "returned";

  if (new Date(returnDate) > new Date(record.dueDate)) {
    status = "overdue";
    const daysOverdue = Math.ceil((new Date(returnDate) - new Date(record.dueDate)) / (1000 * 60 * 60 * 24));
    fineAmount = daysOverdue * 1.00;
  }

  await record.update({
    returnDate,
    status,
    fineAmount,
  });

  const book = await Book.findByPk(record.bookId);
  await book.update({
    availableCopies: book.availableCopies + 1,
  });

  return {
    success: true,
    data: record,
  };
};

export const getBorrowRecords = async (filters = {}) => {
  const where = {};
  if (filters.studentId) where.studentId = filters.studentId;
  if (filters.bookId) where.bookId = filters.bookId;
  if (filters.status) where.status = filters.status;

  const records = await BorrowRecord.findAll({
    where,
    include: [
      { model: Student, as: "student", attributes: ["id", "firstName", "lastName", "admissionNumber"] },
      { model: Book, as: "book", attributes: ["id", "title", "author", "isbn"] },
    ],
    order: [["borrowDate", "DESC"]],
  });

  return {
    success: true,
    data: records,
  };
};

export const getStudentBorrowHistory = async (studentId) => {
  const records = await BorrowRecord.findAll({
    where: { studentId },
    include: [
      { model: Book, as: "book", attributes: ["id", "title", "author", "isbn"] },
    ],
    order: [["borrowDate", "DESC"]],
  });

  return {
    success: true,
    data: records,
  };
};

export const getOverdueRecords = async () => {
  const today = new Date().toISOString().split('T')[0];
  
  const records = await BorrowRecord.findAll({
    where: {
      status: "borrowed",
      dueDate: { $lt: today },
    },
    include: [
      { model: Student, as: "student", attributes: ["id", "firstName", "lastName", "admissionNumber"] },
      { model: Book, as: "book", attributes: ["id", "title", "author"] },
    ],
  });

  return {
    success: true,
    data: records,
  };
};