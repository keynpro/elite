const service = require('../service/teacherService');

exports.createTeacher = async (req, res, next) => {
  try {
    const data = await service.createTeacher(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.getTeachers = async (req, res, next) => {
  try {
    const data = await service.getTeachers();
    res.json(data);
  } catch (err) {
    next(err);
  }
};