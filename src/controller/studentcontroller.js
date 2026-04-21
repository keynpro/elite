const service = require('../service/studentService');

exports.createStudent = async (req, res, next) => {
  try {
    const data = await service.createStudent(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.getStudents = async (req, res, next) => {
  try {
    const data = await service.getStudents();
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.getStudentById = async (req, res, next) => {
  try {
    const data = await service.getStudentById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};