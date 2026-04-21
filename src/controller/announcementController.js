import * as service from "../service/announcementService.js";

export const createAnnouncement = async (req, res, next) => {
  try {
    const data = await service.createAnnouncement(req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getAnnouncements = async (req, res, next) => {
  try {
    const data = await service.getAnnouncements(req.query);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getAnnouncementById = async (req, res, next) => {
  try {
    const data = await service.getAnnouncementById(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const updateAnnouncement = async (req, res, next) => {
  try {
    const data = await service.updateAnnouncement(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const deleteAnnouncement = async (req, res, next) => {
  try {
    const data = await service.deleteAnnouncement(req.params.id);
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getActiveAnnouncements = async (req, res, next) => {
  try {
    const data = await service.getActiveAnnouncements(req.query.targetAudience);
    res.json(data);
  } catch (err) {
    next(err);
  }
};