import * as service from "../service/feeService.js";

export const createFee = async (req, res, next) => {
  try {
    const data = await service.createFee(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getFees = async (req, res, next) => {
  try {
    const data = await service.getFees(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getFeeById = async (req, res, next) => {
  try {
    const data = await service.getFeeById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const updateFee = async (req, res, next) => {
  try {
    const data = await service.updateFee(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const deleteFee = async (req, res, next) => {
  try {
    const data = await service.deleteFee(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const processPayment = async (req, res, next) => {
  try {
    const data = await service.processPayment(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getUnpaidFees = async (req, res, next) => {
  try {
    const data = await service.getUnpaidFees(req.query.academicYear);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getStudentFees = async (req, res, next) => {
  try {
    const data = await service.getStudentFees(req.params.studentId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getFeeSummary = async (req, res, next) => {
  try {
    const data = await service.getFeeSummary(req.query.academicYear, req.query.term);
    res.json(data);
  } catch (err) {
    next(err);
  }
};