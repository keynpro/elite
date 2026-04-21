import { Student, Teacher, Grade } from "../database/models/index.js";

export const createGrade = async (data) => {
  const { studentId, subject, teacherId, marks, grade, remarks, examType, academicYear, term } = data;

  const student = await Student.findByPk(studentId);
  if (!student) {
    throw new Error("Student not found");
  }

  const createdGrade = await Grade.create({
    studentId,
    subject,
    teacherId,
    marks,
    grade,
    remarks,
    examType,
    academicYear,
    term,
  });

  return {
    success: true,
    data: createdGrade,
  };
};

export const getGrades = async (filters = {}) => {
  const where = {};
  if (filters.studentId) where.studentId = filters.studentId;
  if (filters.subject) where.subject = filters.subject;
  if (filters.academicYear) where.academicYear = filters.academicYear;
  if (filters.term) where.term = filters.term;

  const grades = await Grade.findAll({
    where,
    include: [
      { model: Student, as: "student", attributes: ["id", "firstName", "lastName", "admissionNumber"] },
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName"] },
    ],
    order: [["createdAt", "DESC"]],
  });

  return {
    success: true,
    data: grades,
  };
};

export const getGradeById = async (id) => {
  const grade = await Grade.findByPk(id, {
    include: [
      { model: Student, as: "student", attributes: ["id", "firstName", "lastName", "admissionNumber"] },
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName"] },
    ],
  });

  if (!grade) {
    throw new Error("Grade not found");
  }

  return {
    success: true,
    data: grade,
  };
};

export const updateGrade = async (id, data) => {
  const grade = await Grade.findByPk(id);
  if (!grade) {
    throw new Error("Grade not found");
  }

  await grade.update(data);

  return {
    success: true,
    data: grade,
  };
};

export const deleteGrade = async (id) => {
  const grade = await Grade.findByPk(id);
  if (!grade) {
    throw new Error("Grade not found");
  }

  await grade.destroy();

  return {
    success: true,
    message: "Grade deleted successfully",
  };
};

export const getStudentGrades = async (studentId) => {
  const grades = await Grade.findAll({
    where: { studentId },
    include: [
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName"] },
    ],
    order: [["academicYear", "DESC"], ["term", "DESC"], ["subject", "ASC"]],
  });

  return {
    success: true,
    data: grades,
  };
};

export const getStudentAverage = async (studentId) => {
  const grades = await Grade.findAll({
    where: { studentId },
    attributes: ["marks"],
  });

  if (grades.length === 0) {
    return { success: true, data: { average: 0, totalGrades: 0 } };
  }

  const totalMarks = grades.reduce((sum, g) => sum + parseFloat(g.marks), 0);
  const average = totalMarks / grades.length;

  return {
    success: true,
    data: {
      average: parseFloat(average.toFixed(2)),
      totalGrades: grades.length,
    },
  };
};