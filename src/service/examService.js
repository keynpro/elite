import { Exam, Teacher, StudentClass } from "../database/models/index.js";

export const createExam = async (data) => {
  const exam = await Exam.create(data);
  
  return {
    success: true,
    data: exam,
  };
};

export const getExams = async (filters = {}) => {
  const where = {};
  if (filters.subject) where.subject = filters.subject;
  if (filters.classId) where.classId = filters.classId;
  if (filters.academicYear) where.academicYear = filters.academicYear;
  if (filters.term) where.term = filters.term;
  if (filters.isActive !== undefined) where.isActive = filters.isActive;

  const exams = await Exam.findAll({
    where,
    include: [
      { model: Teacher, as: "creator", attributes: ["id", "firstName", "lastName"] },
    ],
    order: [["scheduledDate", "ASC"]],
  });

  return {
    success: true,
    data: exams,
  };
};

export const getExamById = async (id) => {
  const exam = await Exam.findByPk(id, {
    include: [
      { model: Teacher, as: "creator", attributes: ["id", "firstName", "lastName"] },
    ],
  });

  if (!exam) {
    throw new Error("Exam not found");
  }

  return {
    success: true,
    data: exam,
  };
};

export const updateExam = async (id, data) => {
  const exam = await Exam.findByPk(id);
  if (!exam) {
    throw new Error("Exam not found");
  }

  await exam.update(data);

  return {
    success: true,
    data: exam,
  };
};

export const deleteExam = async (id) => {
  const exam = await Exam.findByPk(id);
  if (!exam) {
    throw new Error("Exam not found");
  }

  await exam.destroy();

  return {
    success: true,
    message: "Exam deleted successfully",
  };
};