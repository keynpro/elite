import * as service from "../service/assignmentService.js";

export const createAssignment = async (req, res, next) => {
  try {
    const data = await service.createAssignment(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getAssignments = async (req, res, next) => {
  try {
    const data = await service.getAssignments(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getAssignmentById = async (req, res, next) => {
  try {
    const data = await service.getAssignmentById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const updateAssignment = async (req, res, next) => {
  try {
    const data = await service.updateAssignment(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const deleteAssignment = async (req, res, next) => {
  try {
    const data = await service.deleteAssignment(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const submitAssignment = async (req, res, next) => {
  try {
    const data = await service.submitAssignment(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getSubmissions = async (req, res, next) => {
  try {
    const data = await service.getSubmissions(req.params.assignmentId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const gradeSubmission = async (req, res, next) => {
  try {
    const data = await service.gradeSubmission(req.params.submissionId, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getStudentSubmissions = async (req, res, next) => {
  try {
    const data = await service.getStudentSubmissions(req.params.studentId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getPendingAssignments = async (req, res, next) => {
  try {
    const data = await service.getPendingAssignments(req.params.studentId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};