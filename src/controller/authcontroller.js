const service = require('../service/authService');

exports.register = async (req, res, next) => {
  try {
    const user = await service.register(req.body);
    res.json(user);
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const data = await service.login(req.body.email, req.body.password);
    res.json(data);
  } catch (err) {
    next(err);
  }
};