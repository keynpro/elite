import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import Teacher from "./teacher.js";
import Student from "./student.js";

const Assignment = sequelize.define("Assignment", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  teacherId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Teacher,
      key: "id",
    },
  },

  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  classId: {
    type: DataTypes.UUID,
    allowNull: true,
  },

  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },

  totalMarks: {
    type: DataTypes.INTEGER,
    defaultValue: 100,
  },

  attachments: {
    type: DataTypes.JSON,
  },

  academicYear: {
    type: DataTypes.STRING(10),
  },

  term: {
    type: DataTypes.STRING(20),
  },

  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: "assignments",
  timestamps: true,
});

export default Assignment;