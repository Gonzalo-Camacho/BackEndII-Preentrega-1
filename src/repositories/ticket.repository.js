
import mongoose from "mongoose";
import {
  createTicket,
  findTicketsByUser,
  findTicketsByEvent,
  findActiveTicketByUserAndEvent,
  findTicketById,
  cancelTicket
} from "../dao/ticket.dao.js";
import { releaseSeatsRepository } from "./event.repository.js";
import { isValidObjectId } from "../utils/validators.js";

export const isValidTicketObjectIdRepository = (id) => {
  return isValidObjectId(id);
};

export const createTicketRepository = (ticketData) => {
  return createTicket(ticketData);
};

export const getTicketsByUserRepository = (userId) => {
  return findTicketsByUser(userId);
};

export const getTicketsByEventRepository = (eventId) => {
  return findTicketsByEvent(eventId);
};

export const getActiveTicketRepository = (userId, eventId) => {
  return findActiveTicketByUserAndEvent(userId, eventId);
};

export const getTicketByIdRepository = (ticketId, session) => {
  return findTicketById(ticketId, session);
};

export const cancelTicketWithTransactionRepository = async (ticketId) => {
  const session = await mongoose.startSession();

  let cancelledTicket;

  try {
    await session.withTransaction(async () => {
      const ticket = await findTicketById(ticketId, session);

      if (!ticket) {
        const error = new Error("Ticket no encontrado");
        error.statusCode = 404;
        throw error;
      }

      if (ticket.status === "cancelled") {
        const error = new Error("El ticket ya está cancelado");
        error.statusCode = 409;
        throw error;
      }

      cancelledTicket = await cancelTicket(ticketId, session);

      if (!cancelledTicket) {
        const error = new Error("El ticket ya fue cancelado");
        error.statusCode = 409;
        throw error;
      }

      const releasedEvent = await releaseSeatsRepository(
        ticket.event._id,
        ticket.quantity,
        session
      );

      if (!releasedEvent) {
        const error = new Error("No se pudieron liberar los cupos del evento");
        error.statusCode = 500;
        throw error;
      }
    });

    return cancelledTicket;
  } finally {
    await session.endSession();
  }
};
