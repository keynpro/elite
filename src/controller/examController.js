import * as service from "../service/examService.js";

export const createExam = async (req, res, next) => {
  try {
    const data = await service.createExam(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getExams = async (req, res, next) => {
  try {
    const data = await service.getExams(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getExamById = async (req, res, next) => {
  try {
    const data = await service.getExamById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const updateExam = async (req, res, next) => {
  try {
    const data = await service.updateExam(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const deleteExam = async (req, res, next) => {
  try {
    const data = await service.deleteExam(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};