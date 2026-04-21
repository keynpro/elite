import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import Teacher from "./teacher.js";

const Exam = sequelize.define("Exam", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  subject: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  classId: {
    type: DataTypes.UUID,
    allowNull: true,
  },

  scheduledDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },

  startTime: {
    type: DataTypes.TIME,
    allowNull: false,
  },

  endTime: {
    type: DataTypes.TIME,
    allowNull: false,
  },

  totalMarks: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 100,
  },

  instructions: {
    type: DataTypes.TEXT,
  },

  createdBy: {
    type: DataTypes.UUID,
    references: {
      model: Teacher,
      key: "id",
    },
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
  tableName: "exams",
  timestamps: true,
});

export default Exam;