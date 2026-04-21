import { Notification, User } from "../database/models/index.js";

export const createNotification = async (data) => {
  const notification = await Notification.create(data);
  
  return {
    success: true,
    data: notification,
  };
};

export const getNotifications = async (userId, filters = {}) => {
  const where = { userId };
  if (filters.isRead !== undefined) where.isRead = filters.isRead;
  if (filters.type) where.type = filters.type;

  const notifications = await Notification.findAll({
    where,
    order: [["createdAt", "DESC"]],
  });

  return {
    success: true,
    data: notifications,
  };
};

export const getNotificationById = async (id) => {
  const notification = await Notification.findByPk(id);

  if (!notification) {
    throw new Error("Notification not found");
  }

  return {
    success: true,
    data: notification,
  };
};

export const markAsRead = async (id) => {
  const notification = await Notification.findByPk(id);
  if (!notification) {
    throw new Error("Notification not found");
  }

  await notification.update({
    isRead: true,
    readAt: new Date(),
  });

  return {
    success: true,
    data: notification,
  };
};

export const markAllAsRead = async (userId) => {
  await Notification.update(
    { isRead: true, readAt: new Date() },
    { where: { userId, isRead: false } }
  );

  return {
    success: true,
    message: "All notifications marked as read",
  };
};

export const deleteNotification = async (id) => {
  const notification = await Notification.findByPk(id);
  if (!notification) {
    throw new Error("Notification not found");
  }

  await notification.destroy();

  return {
    success: true,
    message: "Notification deleted successfully",
  };
};

export const getUnreadCount = async (userId) => {
  const count = await Notification.count({
    where: { userId, isRead: false },
  });

  return {
    success: true,
    data: { unreadCount: count },
  };
};

export const broadcastNotification = async (userIds, data) => {
  const notifications = userIds.map((userId) => ({
    userId,
    ...data,
  }));

  await Notification.bulkCreate(notifications);

  return {
    success: true,
    message: `Notifications sent to ${userIds.length} users`,
  };
};