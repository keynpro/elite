import { Timetable, Teacher } from "../database/models/index.js";

export const createTimetable = async (data) => {
  const timetable = await Timetable.create(data);
  
  return {
    success: true,
    data: timetable,
  };
};

export const getTimetables = async (filters = {}) => {
  const where = {};
  if (filters.classId) where.classId = filters.classId;
  if (filters.teacherId) where.teacherId = filters.teacherId;
  if (filters.dayOfWeek) where.dayOfWeek = filters.dayOfWeek;
  if (filters.academicYear) where.academicYear = filters.academicYear;
  if (filters.term) where.term = filters.term;

  const timetables = await Timetable.findAll({
    where,
    include: [
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName", "subject"] },
    ],
    order: [
      ["dayOfWeek", "ASC"],
      ["startTime", "ASC"],
    ],
  });

  return {
    success: true,
    data: timetables,
  };
};

export const getTimetableById = async (id) => {
  const timetable = await Timetable.findByPk(id, {
    include: [
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName", "subject"] },
    ],
  });

  if (!timetable) {
    throw new Error("Timetable not found");
  }

  return {
    success: true,
    data: timetable,
  };
};

export const updateTimetable = async (id, data) => {
  const timetable = await Timetable.findByPk(id);
  if (!timetable) {
    throw new Error("Timetable not found");
  }

  await timetable.update(data);

  return {
    success: true,
    data: timetable,
  };
};

export const deleteTimetable = async (id) => {
  const timetable = await Timetable.findByPk(id);
  if (!timetable) {
    throw new Error("Timetable not found");
  }

  await timetable.destroy();

  return {
    success: true,
    message: "Timetable deleted successfully",
  };
};

export const getTimetableByClass = async (classId, academicYear, term) => {
  const where = { classId };
  if (academicYear) where.academicYear = academicYear;
  if (term) where.term = term;

  const timetables = await Timetable.findAll({
    where,
    include: [
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName", "subject"] },
    ],
    order: [
      ["dayOfWeek", "ASC"],
      ["startTime", "ASC"],
    ],
  });

  const grouped = timetables.reduce((acc, t) => {
    const day = t.dayOfWeek;
    if (!acc[day]) acc[day] = [];
    acc[day].push(t);
    return acc;
  }, {});

  return {
    success: true,
    data: grouped,
  };
};

export const getTimetableByTeacher = async (teacherId, academicYear, term) => {
  const where = { teacherId };
  if (academicYear) where.academicYear = academicYear;
  if (term) where.term = term;

  const timetables = await Timetable.findAll({
    where,
    order: [
      ["dayOfWeek", "ASC"],
      ["startTime", "ASC"],
    ],
  });

  return {
    success: true,
    data: timetables,
  };
};