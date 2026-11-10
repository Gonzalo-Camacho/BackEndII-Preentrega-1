
import {
  getEvents,
  createNewEvent,
  getEvent,
  updateExistingEvent,
  changeEventStatus
} from "../services/events.service.js";

import { eventDTO } from "../dtos/event.dto.js";

export const getEventsController = async (req, res, next) => {
  try {
    const events = await getEvents(req.query);
    const formattedEvents = events.data.map(eventDTO);

    res.status(200).json({
      status: "success",
      data: formattedEvents,
      payload: formattedEvents,
      page: events.page,
      limit: events.limit,
      total: events.total,
      totalPages: events.totalPages
    });
  } catch (error) {
    next(error);
  }
};

export const getEventController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const event = await getEvent(id);

    res.status(200).json({
      status: "success",
      payload: eventDTO(event)
    });
  } catch (error) {
    next(error);
  }
};

export const createEventController = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      date,
      location,
      capacity,
      price,
      status
    } = req.body;

    const event = await createNewEvent({
      title,
      description,
      category,
      date,
      location,
      capacity,
      price,
      status,
      organizer: req.user.id
    });

    res.status(201).json({
      status: "success",
      payload: eventDTO(event)
    });
  } catch (error) {
    next(error);
  }
};

export const updateEventController = async (req, res, next) => {
  try {
    const { id } = req.params;

    const {
      title,
      description,
      category,
      date,
      location,
      capacity,
      price
    } = req.body;

    const updateData = {};

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (category !== undefined) updateData.category = category;
    if (date !== undefined) updateData.date = date;
    if (location !== undefined) updateData.location = location;
    if (capacity !== undefined) updateData.capacity = capacity;
    if (price !== undefined) updateData.price = price;

    const updatedEvent = await updateExistingEvent(
      id,
      updateData,
      req.user
    );

    res.status(200).json({
      status: "success",
      payload: eventDTO(updatedEvent)
    });
  } catch (error) {
    next(error);
  }
};

export const changeEventStatusController = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const updatedEvent = await changeEventStatus(
      id,
      status,
      req.user
    );

    res.status(200).json({
      status: "success",
      payload: eventDTO(updatedEvent)
    });
  } catch (error) {
    next(error);
  }
};