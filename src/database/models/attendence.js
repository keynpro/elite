import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./user.js";
import Student from "./student.js";

const Attendance = sequelize.define("Attendance", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  date: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },

  status: {
    type: DataTypes.ENUM("present", "absent", "late"),
    allowNull: false,
  },

  studentId: {
    type: DataTypes.UUID,
    references: {
      model: Student,
      key: "id",
    },
  },

  markedBy: {
    type: DataTypes.UUID, // teacher or admin
    references: {
      model: User,
      key: "id",
    },
  },
}, {
  tableName: "attendances",
  timestamps: true,
});

export default Attendance;