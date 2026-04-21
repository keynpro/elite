const service = require('../service/attendanceService');

exports.markAttendance = async (req, res, next) => {
  try {
    const data = await service.markAttendance(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

exports.getAttendance = async (req, res, next) => {
  try {
    const data = await service.getAttendance(req.params.studentId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};