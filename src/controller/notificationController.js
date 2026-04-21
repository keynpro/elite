import * as service from "../service/notificationService.js";

export const createNotification = async (req, res, next) => {
  try {
    const data = await service.createNotification(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getNotifications = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const data = await service.getNotifications(userId, req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getNotificationById = async (req, res, next) => {
  try {
    const data = await service.getNotificationById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const markAsRead = async (req, res, next) => {
  try {
    const data = await service.markAsRead(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const markAllAsRead = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const data = await service.markAllAsRead(userId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const deleteNotification = async (req, res, next) => {
  try {
    const data = await service.deleteNotification(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getUnreadCount = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const data = await service.getUnreadCount(userId);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const broadcastNotification = async (req, res, next) => {
  try {
    const data = await service.broadcastNotification(req.body.userIds, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};