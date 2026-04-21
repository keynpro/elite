import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import Teacher from "./teacher.js";

const Timetable = sequelize.define("Timetable", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  classId: {
    type: DataTypes.UUID,
    allowNull: true,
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

  dayOfWeek: {
    type: DataTypes.ENUM("monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"),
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

  roomNumber: {
    type: DataTypes.STRING(20),
  },

  academicYear: {
    type: DataTypes.STRING(10),
  },

  term: {
    type: DataTypes.STRING(20),
  },
}, {
  tableName: "timetables",
  timestamps: true,
});

export default Timetable;