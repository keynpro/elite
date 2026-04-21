import { Announcement, User } from "../database/models/index.js";

export const createAnnouncement = async (data) => {
  const announcement = await Announcement.create(data);
  
  return {
    success: true,
    data: announcement,
  };
};

export const getAnnouncements = async (filters = {}) => {
  const where = { isActive: true };
  if (filters.targetAudience) where.targetAudience = filters.targetAudience;
  if (filters.priority) where.priority = filters.priority;

  const announcements = await Announcement.findAll({
    where,
    include: [
      { model: User, as: "creator", attributes: ["id", "email"] },
    ],
    order: [["createdAt", "DESC"]],
  });

  return {
    success: true,
    data: announcements,
  };
};

export const getAnnouncementById = async (id) => {
  const announcement = await Announcement.findByPk(id, {
    include: [
      { model: User, as: "creator", attributes: ["id", "email"] },
    ],
  });

  if (!announcement) {
    throw new Error("Announcement not found");
  }

  return {
    success: true,
    data: announcement,
  };
};

export const updateAnnouncement = async (id, data) => {
  const announcement = await Announcement.findByPk(id);
  if (!announcement) {
    throw new Error("Announcement not found");
  }

  await announcement.update(data);

  return {
    success: true,
    data: announcement,
  };
};

export const deleteAnnouncement = async (id) => {
  const announcement = await Announcement.findByPk(id);
  if (!announcement) {
    throw new Error("Announcement not found");
  }

  await announcement.destroy();

  return {
    success: true,
    message: "Announcement deleted successfully",
  };
};

export const getActiveAnnouncements = async (targetAudience) => {
  const where = { 
    isActive: true 
  };
  
  if (targetAudience && targetAudience !== 'all') {
    where.targetAudience = { $in: [targetAudience, 'all'] };
  }

  const announcements = await Announcement.findAll({
    where,
    include: [
      { model: User, as: "creator", attributes: ["id", "email"] },
    ],
    order: [["createdAt", "DESC"]],
  });

  return {
    success: true,
    data: announcements,
  };
};