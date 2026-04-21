import sequelize from "../config/db.js";
import "../database/models/index.js";
import User from "../database/models/user.js";
import Student from "../database/models/student.js";
import Teacher from "../database/models/teacher.js";
import Grade from "../database/models/grade.js";
import Exam from "../database/models/exam.js";
import Timetable from "../database/models/timetable.js";
import Notification from "../database/models/notification.js";
import Assignment from "../database/models/assignment.js";
import Book from "../database/models/book.js";
import BorrowRecord from "../database/models/borrowrecord.js";
import Announcement from "../database/models/announcement.js";
import Fee from "../database/models/fee.js";
import StudentClass from "../database/models/studentclass.js";
import bcrypt from "bcrypt";

const seedData = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log("Database synced successfully\n");

    const hashedPassword = await bcrypt.hash("password123", 10);

    const adminUser = await User.create({
      email: "admin@school.com",
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });
    console.log("Admin user created:", adminUser.email);

    const teacherUser1 = await User.create({
      email: "teacher@school.com",
      password: hashedPassword,
      role: "teacher",
      isActive: true,
    });

    const teacherUser2 = await User.create({
      email: "teacher2@school.com",
      password: hashedPassword,
      role: "teacher",
      isActive: true,
    });

    const teacher1 = await Teacher.create({
      firstName: "John",
      lastName: "Doe",
      employeeId: "EMP001",
      subject: "Mathematics",
      phone: "+1234567890",
      userId: teacherUser1.id,
    });

    const teacher2 = await Teacher.create({
      firstName: "Jane",
      lastName: "Smith",
      employeeId: "EMP002",
      subject: "English",
      phone: "+1234567891",
      userId: teacherUser2.id,
    });
    console.log("2 Teachers created");

    const studentUsers = await User.bulkCreate([
      { email: "student1@school.com", password: hashedPassword, role: "student", isActive: true },
      { email: "student2@school.com", password: hashedPassword, role: "student", isActive: true },
      { email: "student3@school.com", password: hashedPassword, role: "student", isActive: true },
    ], { returning: true });

    const studentClass = await StudentClass.create({
      name: "Class 5-A",
      gradeLevel: 5,
      section: "A",
      academicYear: "2025-2026",
      roomNumber: "101",
      capacity: 40,
    });

    const students = await Student.bulkCreate([
      {
        firstName: "Alice",
        lastName: "Smith",
        admissionNumber: "ADM001",
        dateOfBirth: "2010-05-15",
        gender: "female",
        address: "123 Main St",
        phone: "+1987654321",
        userId: studentUsers[0].id,
        classId: studentClass.id,
        status: "active",
      },
      {
        firstName: "Bob",
        lastName: "Johnson",
        admissionNumber: "ADM002",
        dateOfBirth: "2010-08-20",
        gender: "male",
        address: "456 Oak Ave",
        phone: "+1987654322",
        userId: studentUsers[1].id,
        classId: studentClass.id,
        status: "active",
      },
      {
        firstName: "Charlie",
        lastName: "Brown",
        admissionNumber: "ADM003",
        dateOfBirth: "2010-03-10",
        gender: "male",
        address: "789 Pine Rd",
        phone: "+1987654323",
        userId: studentUsers[2].id,
        classId: studentClass.id,
        status: "active",
      },
    ]);
    console.log("3 students and 1 class created");

    await Grade.bulkCreate([
      { studentId: students[0].id, subject: "Mathematics", teacherId: teacher1.id, marks: 85, grade: "A", remarks: "Excellent", examType: "midterm", academicYear: "2025-2026", term: "1" },
      { studentId: students[0].id, subject: "English", teacherId: teacher2.id, marks: 78, grade: "B+", remarks: "Good", examType: "midterm", academicYear: "2025-2026", term: "1" },
      { studentId: students[1].id, subject: "Mathematics", teacherId: teacher1.id, marks: 92, grade: "A+", remarks: "Outstanding", examType: "midterm", academicYear: "2025-2026", term: "1" },
      { studentId: students[1].id, subject: "English", teacherId: teacher2.id, marks: 75, grade: "B", remarks: "Good", examType: "midterm", academicYear: "2025-2026", term: "1" },
      { studentId: students[2].id, subject: "Mathematics", teacherId: teacher1.id, marks: 68, grade: "C+", remarks: "Satisfactory", examType: "midterm", academicYear: "2025-2026", term: "1" },
    ]);
    console.log("5 grades created");

    await Exam.bulkCreate([
      { name: "Mathematics Midterm", subject: "Mathematics", classId: studentClass.id, scheduledDate: "2025-08-15", startTime: "09:00", endTime: "11:00", totalMarks: 100, createdBy: teacher1.id, academicYear: "2025-2026", term: "1" },
      { name: "English Midterm", subject: "English", classId: studentClass.id, scheduledDate: "2025-08-16", startTime: "09:00", endTime: "11:00", totalMarks: 100, createdBy: teacher2.id, academicYear: "2025-2026", term: "1" },
    ]);
    console.log("2 exams created");

    await Timetable.bulkCreate([
      { classId: studentClass.id, subject: "Mathematics", teacherId: teacher1.id, dayOfWeek: "monday", startTime: "09:00", endTime: "10:00", roomNumber: "101", academicYear: "2025-2026", term: "1" },
      { classId: studentClass.id, subject: "English", teacherId: teacher2.id, dayOfWeek: "monday", startTime: "10:15", endTime: "11:15", roomNumber: "102", academicYear: "2025-2026", term: "1" },
      { classId: studentClass.id, subject: "Mathematics", teacherId: teacher1.id, dayOfWeek: "tuesday", startTime: "09:00", endTime: "10:00", roomNumber: "101", academicYear: "2025-2026", term: "1" },
      { classId: studentClass.id, subject: "English", teacherId: teacher2.id, dayOfWeek: "wednesday", startTime: "11:00", endTime: "12:00", roomNumber: "102", academicYear: "2025-2026", term: "1" },
    ]);
    console.log("4 timetable entries created");

    await Notification.bulkCreate([
      { userId: adminUser.id, title: "Welcome", message: "Welcome to Elite SMS!", type: "success" },
      { userId: teacherUser1.id, title: "New Exam Scheduled", message: "Mathematics midterm has been scheduled", type: "info" },
      { userId: studentUsers[0].id, title: "Grade Posted", message: "Your Mathematics grade has been posted", type: "info" },
      { userId: studentUsers[1].id, title: "Assignment Due", message: "English essay due tomorrow", type: "warning" },
    ]);
    console.log("4 notifications created");

    await Assignment.bulkCreate([
      { title: "Math Homework Ch.5", description: "Complete exercises 1-10 from Chapter 5", teacherId: teacher1.id, subject: "Mathematics", classId: studentClass.id, dueDate: "2025-08-25", totalMarks: 20, academicYear: "2025-2026", term: "1" },
      { title: "English Essay", description: "Write an essay on 'My Summer Vacation'", teacherId: teacher2.id, subject: "English", classId: studentClass.id, dueDate: "2025-08-30", totalMarks: 30, academicYear: "2025-2026", term: "1" },
    ]);
    console.log("2 assignments created");

    const books = await Book.bulkCreate([
      { title: "Mathematics Fundamentals", author: "R.D. Sharma", isbn: "978-8177395001", publisher: "Dhanpat Rai", category: "Mathematics", totalCopies: 5, availableCopies: 4, shelfLocation: "A-101", publishedYear: 2020 },
      { title: "English Grammar", author: "Wren & Martin", isbn: "978-8121905287", publisher: "S. Chand", category: "English", totalCopies: 3, availableCopies: 3, shelfLocation: "B-102", publishedYear: 2019 },
      { title: "Science Explorer", author: "Lakhmir Singh", isbn: "978-9385401187", publisher: "S. Chand", category: "Science", totalCopies: 4, availableCopies: 4, shelfLocation: "C-103", publishedYear: 2021 },
    ]);
    console.log("3 books created");

    await BorrowRecord.bulkCreate([
      { studentId: students[0].id, bookId: books[0].id, borrowDate: "2025-08-01", dueDate: "2025-08-15", status: "borrowed" },
      { studentId: students[1].id, bookId: books[1].id, borrowDate: "2025-08-05", dueDate: "2025-08-19", returnDate: "2025-08-18", status: "returned" },
    ]);
    console.log("2 borrow records created");

    await Announcement.bulkCreate([
      { title: "School Reopening", message: "School will reopen on August 1st, 2025", targetAudience: "all", createdBy: adminUser.id, priority: "high" },
      { title: "Midterm Exams", message: "Midterm exams will be held from Aug 15-20", targetAudience: "students", createdBy: adminUser.id, priority: "medium" },
      { title: "Staff Meeting", message: "Staff meeting on Monday at 3 PM", targetAudience: "teachers", createdBy: adminUser.id, priority: "low" },
    ]);
    console.log("3 announcements created");

    await Fee.bulkCreate([
      { studentId: students[0].id, academicYear: "2025-2026", term: "1", totalFees: 1000, amountPaid: 1000, balance: 0, paymentStatus: "paid", paymentDate: "2025-07-01", paymentMethod: "bank_transfer", transactionId: "TXN001" },
      { studentId: students[1].id, academicYear: "2025-2026", term: "1", totalFees: 1000, amountPaid: 500, balance: 500, paymentStatus: "partial", paymentDate: "2025-07-15", paymentMethod: "cash", transactionId: "TXN002" },
      { studentId: students[2].id, academicYear: "2025-2026", term: "1", totalFees: 1000, amountPaid: 0, balance: 1000, paymentStatus: "unpaid", dueDate: "2025-08-31" },
    ]);
    console.log("3 fee records created");

    console.log("\n=== Seed Data Summary ===");
    console.log("Login Credentials (password: password123)");
    console.log("Admin: admin@school.com");
    console.log("Teachers: teacher@school.com, teacher2@school.com");
    console.log("Students: student1@school.com, student2@school.com, student3@school.com");
    console.log("\nNew Features:");
    console.log("- 5 grades, 2 exams, 4 timetable entries");
    console.log("- 4 notifications, 2 assignments");
    console.log("- 3 books, 2 borrow records");
    console.log("- 3 announcements");
    console.log("- 3 fee records (1 paid, 1 partial, 1 unpaid)");

    process.exit();
  } catch (err) {
    console.error("Seed error:", err);
    process.exit(1);
  }
};

seedData();