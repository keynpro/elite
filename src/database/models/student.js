import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./user.js";

const Student = sequelize.define("Student", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  firstName: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  lastName: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  admissionNumber: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },

  dateOfBirth: {
    type: DataTypes.DATEONLY,
  },

  gender: {
    type: DataTypes.ENUM("male", "female", "other"),
  },

  address: {
    type: DataTypes.TEXT,
  },

  phone: {
    type: DataTypes.STRING,
  },

  classId: {
    type: DataTypes.UUID,
  },

  userId: {
    type: DataTypes.UUID,
    references: {
      model: User,
      key: "id",
    },
  },

  status: {
    type: DataTypes.ENUM("active", "inactive", "graduated"),
    defaultValue: "active",
  },
}, {
  tableName: "students",
  timestamps: true,
});

export default Student;