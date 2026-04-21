import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./user.js";

const Teacher = sequelize.define("Teacher", {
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

  employeeId: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },

  subject: {
    type: DataTypes.STRING,
  },

  phone: {
    type: DataTypes.STRING,
  },

  userId: {
    type: DataTypes.UUID,
    references: {
      model: User,
      key: "id",
    },
  },
}, {
  tableName: "teachers",
  timestamps: true,
});

export default Teacher;