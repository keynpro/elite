import * as service from "../service/timetableService.js";

export const createTimetable = async (req, res, next) => {
  try {
    const data = await service.createTimetable(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getTimetables = async (req, res, next) => {
  try {
    const data = await service.getTimetables(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getTimetableById = async (req, res, next) => {
  try {
    const data = await service.getTimetableById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const updateTimetable = async (req, res, next) => {
  try {
    const data = await service.updateTimetable(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const deleteTimetable = async (req, res, next) => {
  try {
    const data = await service.deleteTimetable(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getTimetableByClass = async (req, res, next) => {
  try {
    const { classId, academicYear, term } = req.params;
    const data = await service.getTimetableByClass(classId, academicYear, term);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getTimetableByTeacher = async (req, res, next) => {
  try {
    const { teacherId, academicYear, term } = req.params;
    const data = await service.getTimetableByTeacher(teacherId, academicYear, term);
    res.json(data);
  } catch (err) {
    next(err);
  }
};