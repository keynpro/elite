import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";

const Book = sequelize.define("Book", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  author: {
    type: DataTypes.STRING,
    allowNull: false,
  },

  isbn: {
    type: DataTypes.STRING(20),
    unique: true,
  },

  publisher: {
    type: DataTypes.STRING,
  },

  category: {
    type: DataTypes.STRING,
  },

  totalCopies: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },

  availableCopies: {
    type: DataTypes.INTEGER,
    defaultValue: 1,
  },

  shelfLocation: {
    type: DataTypes.STRING(50),
  },

  edition: {
    type: DataTypes.STRING(50),
  },

  publishedYear: {
    type: DataTypes.INTEGER,
  },

  isActive: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
  },
}, {
  tableName: "books",
  timestamps: true,
});

export default Book;