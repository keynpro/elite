import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./user.js";

const Announcement = sequelize.define("Announcement", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  targetAudience: {
    type: DataTypes.ENUM("students", "teachers", "all"),
    defaultValue: "all",
  },

  createdBy: {
    type: DataTypes.UUID,
    references: {
      model: User,
      key: "id",
    },
  },

  priority: {
    type: DataTypes.ENUM("low", "medium", "high"),
    defaultValue: "medium",
  },

  expiresAt: {
    type: DataTypes.DATE,
  },

  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: "announcements",
  timestamps: true,
});

export default Announcement;