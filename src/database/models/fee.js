import { DataTypes } from "sequelize";
import sequelize from "../../config/db.js";
import Student from "./student.js";

const Fee = sequelize.define("Fee", {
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

  academicYear: {
    type: DataTypes.STRING(10),
    allowNull: false,
  },

  term: {
    type: DataTypes.STRING(20),
    allowNull: false,
  },

  totalFees: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },

  amountPaid: {
    type: DataTypes.DECIMAL(10, 2),
    defaultValue: 0,
  },

  balance: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },

  paymentStatus: {
    type: DataTypes.ENUM("paid", "partial", "unpaid"),
    defaultValue: "unpaid",
  },

  dueDate: {
    type: DataTypes.DATEONLY,
  },

  paymentMethod: {
    type: DataTypes.ENUM("cash", "bank_transfer", "online", "cheque"),
  },

  transactionId: {
    type: DataTypes.STRING(100),
  },

  paymentDate: {
    type: DataTypes.DATEONLY,
  },

  remarks: {
    type: DataTypes.TEXT,
  },
}, {
  tableName: "fees",
  timestamps: true,
});

export default Fee;