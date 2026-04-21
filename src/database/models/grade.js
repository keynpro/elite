import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import Student from "./student.js";
import Teacher from "./teacher.js";

const Grade = sequelize.define("Grade", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  studentId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Student,
      key: "id",
    },
  },

  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  teacherId: {
    type: DataTypes.UUID,
    references: {
      model: Teacher,
      key: "id",
    },
  },

  marks: {
    type: DataTypes.DECIMAL(5, 2),
    allowNull: false,
    validate: {
      min: 0,
      max: 100,
    },
  },

  grade: {
    type: DataTypes.STRING(2),
    allowNull: false,
  },

  remarks: {
    type: DataTypes.TEXT,
  },

  examType: {
    type: DataTypes.ENUM("quiz", "midterm", "final", "assignment"),
    defaultValue: "quiz",
  },

  academicYear: {
    type: DataTypes.STRING(10),
  },

  term: {
    type: DataTypes.STRING(20),
  },
}, {
  tableName: "grades",
  timestamps: true,
});

export default Grade;