import sequelize from "../../config/db.js";
import User from "./user.js";
import Student from "./student.js";
import Teacher from "./teacher.js";
import Attendance from "./attendence.js";
import Grade from "./grade.js";
import Exam from "./exam.js";
import Timetable from "./timetable.js";
import Notification from "./notification.js";
import Assignment from "./assignment.js";
import AssignmentSubmission from "./assignmentsubmission.js";
import Book from "./book.js";
import BorrowRecord from "./borrowrecord.js";
import Announcement from "./announcement.js";
import Fee from "./fee.js";
import StudentClass from "./studentclass.js";

User.hasOne(Student, { foreignKey: "userId", as: "student" });
User.hasOne(Teacher, { foreignKey: "userId", as: "teacher" });
Student.belongsTo(User, { foreignKey: "userId", as: "user" });
Teacher.belongsTo(User, { foreignKey: "userId", as: "user" });

Student.hasMany(Attendance, { foreignKey: "studentId", as: "attendances" });
Attendance.belongsTo(Student, { foreignKey: "studentId", as: "attendedStudent" });
Attendance.belongsTo(User, { foreignKey: "markedBy", as: "marker" });

Student.hasMany(Grade, { foreignKey: "studentId", as: "grades" });
Grade.belongsTo(Student, { foreignKey: "studentId", as: "student" });
Grade.belongsTo(Teacher, { foreignKey: "teacherId", as: "teacher" });
Teacher.hasMany(Grade, { foreignKey: "teacherId", as: "givenGrades" });

Exam.belongsTo(Teacher, { foreignKey: "createdBy", as: "creator" });
Teacher.hasMany(Exam, { foreignKey: "createdBy", as: "createdExams" });

Timetable.belongsTo(Teacher, { foreignKey: "teacherId", as: "teacher" });
Teacher.hasMany(Timetable, { foreignKey: "teacherId", as: "timetables" });

Notification.belongsTo(User, { foreignKey: "userId", as: "user" });
User.hasMany(Notification, { foreignKey: "userId", as: "notifications" });

Assignment.belongsTo(Teacher, { foreignKey: "teacherId", as: "teacher" });
Teacher.hasMany(Assignment, { foreignKey: "teacherId", as: "assignments" });

AssignmentSubmission.belongsTo(Assignment, { foreignKey: "assignmentId", as: "assignment" });
AssignmentSubmission.belongsTo(Student, { foreignKey: "studentId", as: "student" });
Assignment.hasMany(AssignmentSubmission, { foreignKey: "assignmentId", as: "submissions" });
Student.hasMany(AssignmentSubmission, { foreignKey: "studentId", as: "assignmentSubmissions" });

Student.hasMany(BorrowRecord, { foreignKey: "studentId", as: "borrowRecords" });
BorrowRecord.belongsTo(Student, { foreignKey: "studentId", as: "student" });
BorrowRecord.belongsTo(Book, { foreignKey: "bookId", as: "book" });
Book.hasMany(BorrowRecord, { foreignKey: "bookId", as: "borrowRecords" });

Announcement.belongsTo(User, { foreignKey: "createdBy", as: "creator" });
User.hasMany(Announcement, { foreignKey: "createdBy", as: "announcements" });

Student.hasMany(Fee, { foreignKey: "studentId", as: "fees" });
Fee.belongsTo(Student, { foreignKey: "studentId", as: "student" });

StudentClass.hasMany(Student, { foreignKey: "classId", as: "students" });
Student.belongsTo(StudentClass, { foreignKey: "classId", as: "class" });

export {
  sequelize,
  User,
  Student,
  Teacher,
  Attendance,
  Grade,
  Exam,
  Timetable,
  Notification,
  Assignment,
  AssignmentSubmission,
  Book,
  BorrowRecord,
  Announcement,
  Fee,
  StudentClass,
};