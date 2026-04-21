import { Fee, Student } from "../database/models/index.js";

export const createFee = async (data) => {
  const { studentId, academicYear, term, totalFees } = data;
  
  const student = await Student.findByPk(studentId);
  if (!student) {
    throw new Error("Student not found");
  }

  const fee = await Fee.create({
    ...data,
    balance: totalFees,
    paymentStatus: "unpaid",
  });

  return {
    success: true,
    data: fee,
  };
};

export const getFees = async (filters = {}) => {
  const where = {};
  if (filters.studentId) where.studentId = filters.studentId;
  if (filters.academicYear) where.academicYear = filters.academicYear;
  if (filters.term) where.term = filters.term;
  if (filters.paymentStatus) where.paymentStatus = filters.paymentStatus;

  const fees = await Fee.findAll({
    where,
    include: [
      { model: Student, as: "student", attributes: ["id", "firstName", "lastName", "admissionNumber"] },
    ],
    order: [["createdAt", "DESC"]],
  });

  return {
    success: true,
    data: fees,
  };
};

export const getFeeById = async (id) => {
  const fee = await Fee.findByPk(id, {
    include: [
      { model: Student, as: "student", attributes: ["id", "firstName", "lastName", "admissionNumber"] },
    ],
  });

  if (!fee) {
    throw new Error("Fee record not found");
  }

  return {
    success: true,
    data: fee,
  };
};

export const updateFee = async (id, data) => {
  const fee = await Fee.findByPk(id);
  if (!fee) {
    throw new Error("Fee record not found");
  }

  await fee.update(data);

  return {
    success: true,
    data: fee,
  };
};

export const deleteFee = async (id) => {
  const fee = await Fee.findByPk(id);
  if (!fee) {
    throw new Error("Fee record not found");
  }

  await fee.destroy();

  return {
    success: true,
    message: "Fee record deleted successfully",
  };
};

export const processPayment = async (id, paymentData) => {
  const fee = await Fee.findByPk(id);
  if (!fee) {
    throw new Error("Fee record not found");
  }

  const { amountPaid, paymentMethod, transactionId, paymentDate } = paymentData;
  const newAmountPaid = parseFloat(fee.amountPaid) + parseFloat(amountPaid);
  const newBalance = parseFloat(fee.totalFees) - newAmountPaid;

  let paymentStatus = "partial";
  if (newBalance <= 0) {
    paymentStatus = "paid";
  }

  await fee.update({
    amountPaid: newAmountPaid,
    balance: newBalance < 0 ? 0 : newBalance,
    paymentStatus,
    paymentMethod,
    transactionId,
    paymentDate: paymentDate || new Date().toISOString().split('T')[0],
  });

  return {
    success: true,
    data: fee,
  };
};

export const getUnpaidFees = async (academicYear) => {
  const where = { paymentStatus: { $in: ["unpaid", "partial"] } };
  if (academicYear) where.academicYear = academicYear;

  const fees = await Fee.findAll({
    where,
    include: [
      { model: Student, as: "student", attributes: ["id", "firstName", "lastName", "admissionNumber"] },
    ],
    order: [["dueDate", "ASC"]],
  });

  return {
    success: true,
    data: fees,
  };
};

export const getStudentFees = async (studentId) => {
  const fees = await Fee.findAll({
    where: { studentId },
    order: [["academicYear", "DESC"], ["term", "DESC"]],
  });

  return {
    success: true,
    data: fees,
  };
};

export const getFeeSummary = async (academicYear, term) => {
  const where = {};
  if (academicYear) where.academicYear = academicYear;
  if (term) where.term = term;

  const fees = await Fee.findAll({ where });

  const totalExpected = fees.reduce((sum, f) => sum + parseFloat(f.totalFees), 0);
  const totalCollected = fees.reduce((sum, f) => sum + parseFloat(f.amountPaid), 0);
  const totalBalance = fees.reduce((sum, f) => sum + parseFloat(f.balance), 0);

  const paidCount = fees.filter(f => f.paymentStatus === "paid").length;
  const partialCount = fees.filter(f => f.paymentStatus === "partial").length;
  const unpaidCount = fees.filter(f => f.paymentStatus === "unpaid").length;

  return {
    success: true,
    data: {
      totalStudents: fees.length,
      totalExpected: parseFloat(totalExpected.toFixed(2)),
      totalCollected: parseFloat(totalCollected.toFixed(2)),
      totalBalance: parseFloat(totalBalance.toFixed(2)),
      paidCount,
      partialCount,
      unpaidCount,
    },
  };
};