import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const StudentClass = sequelize.define("StudentClass", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

  gradeLevel: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },

  section: {
    type: DataTypes.STRING(10),
  },

  academicYear: {
    type: DataTypes.STRING(10),
    allowNull: false,
  },

  roomNumber: {
    type: DataTypes.STRING(20),
  },

  capacity: {
    type: DataTypes.INTEGER,
    defaultValue: 40,
  },

  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: "student_classes",
  timestamps: true,
});

export default StudentClass;