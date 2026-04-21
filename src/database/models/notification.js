import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import User from "./user.js";

const Notification = sequelize.define("Notification", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  userId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: User,
      key: "id",
    },
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  message: {
    type: DataTypes.TEXT,
    allowNull: false,
  },

  type: {
    type: DataTypes.ENUM("info", "warning", "alert", "reminder", "success"),
    defaultValue: "info",
  },

  isRead: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },

  readAt: {
    type: DataTypes.DATE,
  },

  priority: {
    type: DataTypes.ENUM("low", "medium", "high"),
    defaultValue: "low",
  },
}, {
  tableName: "notifications",
  timestamps: true,
});

export default Notification;