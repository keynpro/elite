import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import Student from "./student.js";
import Book from "./book.js";

const BorrowRecord = sequelize.define("BorrowRecord", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },

  studentId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Student,
      key: "id",
    },
  },

  bookId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: Book,
      key: "id",
    },
  },

  borrowDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },

  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },

  returnDate: {
    type: DataTypes.DATEONLY,
  },

  status: {
    type: DataTypes.ENUM("borrowed", "returned", "overdue"),
    defaultValue: "borrowed",
  },

  fineAmount: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },

  remarks: {
    type: DataTypes.TEXT,
  },
}, {
  tableName: "borrow_records",
  timestamps: true,
});

export default BorrowRecord;