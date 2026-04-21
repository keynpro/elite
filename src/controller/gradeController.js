import * as service from "../service/gradeService.js";

export const createGrade = async (req, res, next) => {
  try {
    const data = await service.createGrade(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getGrades = async (req, res, next) => {
  try {
    const data = await service.getGrades(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getGradeById = async (req, res, next) => {
  try {
    const data = await service.getGradeById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const updateGrade = async (req, res, next) => {
  try {
    const data = await service.updateGrade(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const deleteGrade = async (req, res, next) => {
  try {
    const data = await service.deleteGrade(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getStudentGrades = async (req, res, next) => {
  try {
    const data = await service.getStudentGrades(req.params.studentId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getStudentAverage = async (req, res, next) => {
  try {
    const data = await service.getStudentAverage(req.params.studentId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};