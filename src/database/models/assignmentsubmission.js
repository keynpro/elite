import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import Assignment from "./assignment.js";
import Student from "./student.js";

const AssignmentSubmission = sequelize.define("AssignmentSubmission", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  assignmentId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Assignment,
      key: "id",
    },
  },

  studentId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Student,
      key: "id",
    },
  },

  submittedAt: {
    type: DataTypes.DATE,
    allowNull: true,
  },

  marksObtained: {
    type: DataTypes.DECIMAL(5, 2),
  },

  feedback: {
    type: DataTypes.TEXT,
  },

  status: {
    type: DataTypes.ENUM("pending", "submitted", "graded", "late"),
    defaultValue: "pending",
  },

  submissionUrl: {
    type: DataTypes.STRING(500),
  },

  remarks: {
    type: DataTypes.TEXT,
  },
}, {
  tableName: "assignment_submissions",
  timestamps: true,
});

export default AssignmentSubmission;