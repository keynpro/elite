import * as service from "../service/libraryService.js";

export const createBook = async (req, res, next) => {
  try {
    const data = await service.createBook(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getBooks = async (req, res, next) => {
  try {
    const data = await service.getBooks(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getBookById = async (req, res, next) => {
  try {
    const data = await service.getBookById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const updateBook = async (req, res, next) => {
  try {
    const data = await service.updateBook(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const deleteBook = async (req, res, next) => {
  try {
    const data = await service.deleteBook(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const borrowBook = async (req, res, next) => {
  try {
    const data = await service.borrowBook(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const returnBook = async (req, res, next) => {
  try {
    const data = await service.returnBook(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getBorrowRecords = async (req, res, next) => {
  try {
    const data = await service.getBorrowRecords(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getStudentBorrowHistory = async (req, res, next) => {
  try {
    const data = await service.getStudentBorrowHistory(req.params.studentId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getOverdueRecords = async (req, res, next) => {
  try {
    const data = await service.getOverdueRecords();
    res.json(data);
  } catch (err) {
    next(err);
  }
};