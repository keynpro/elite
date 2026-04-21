import { Assignment, Teacher, AssignmentSubmission, Student } from "../database/models/index.js";

export const createAssignment = async (data) => {
  const assignment = await Assignment.create(data);
  
  return {
    success: true,
    data: assignment,
  };
};

export const getAssignments = async (filters = {}) => {
  const where = {};
  if (filters.teacherId) where.teacherId = filters.teacherId;
  if (filters.subject) where.subject = filters.subject;
  if (filters.classId) where.classId = filters.classId;
  if (filters.academicYear) where.academicYear = filters.academicYear;
  if (filters.term) where.term = filters.term;
  if (filters.isActive !== undefined) where.isActive = filters.isActive;

  const assignments = await Assignment.findAll({
    where,
    include: [
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName", "subject"] },
    ],
    order: [["dueDate", "ASC"]],
  });

  return {
    success: true,
    data: assignments,
  };
};

export const getAssignmentById = async (id) => {
  const assignment = await Assignment.findByPk(id, {
    include: [
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName", "subject"] },
    ],
  });

  if (!assignment) {
    throw new Error("Assignment not found");
  }

  return {
    success: true,
    data: assignment,
  };
};

export const updateAssignment = async (id, data) => {
  const assignment = await Assignment.findByPk(id);
  if (!assignment) {
    throw new Error("Assignment not found");
  }

  await assignment.update(data);

  return {
    success: true,
    data: assignment,
  };
};

export const deleteAssignment = async (id) => {
  const assignment = await Assignment.findByPk(id);
  if (!assignment) {
    throw new Error("Assignment not found");
  }

  await assignment.destroy();

  return {
    success: true,
    message: "Assignment deleted successfully",
  };
};

export const submitAssignment = async (data) => {
  const submission = await AssignmentSubmission.create(data);
  
  return {
    success: true,
    data: submission,
  };
};

export const getSubmissions = async (assignmentId) => {
  const submissions = await AssignmentSubmission.findAll({
    where: { assignmentId },
    include: [
      { model: Student, as: "student", attributes: ["id", "firstName", "lastName", "admissionNumber"] },
    ],
    order: [["submittedAt", "DESC"]],
  });

  return {
    success: true,
    data: submissions,
  };
};

export const gradeSubmission = async (id, data) => {
  const submission = await AssignmentSubmission.findByPk(id);
  if (!submission) {
    throw new Error("Submission not found");
  }

  await submission.update(data);

  return {
    success: true,
    data: submission,
  };
};

export const getStudentSubmissions = async (studentId) => {
  const submissions = await AssignmentSubmission.findAll({
    where: { studentId },
    include: [
      { model: Assignment, as: "assignment", attributes: ["id", "title", "subject", "dueDate", "totalMarks"] },
    ],
    order: [["submittedAt", "DESC"]],
  });

  return {
    success: true,
    data: submissions,
  };
};

export const getPendingAssignments = async (studentId) => {
  const today = new Date().toISOString().split('T')[0];
  
  const assignments = await Assignment.findAll({
    where: {
      dueDate: { $gte: today },
      isActive: true,
    },
    include: [
      { model: Teacher, as: "teacher", attributes: ["id", "firstName", "lastName"] },
    ],
    order: [["dueDate", "ASC"]],
  });

  return {
    success: true,
    data: assignments,
  };
};