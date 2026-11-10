
import mongoose from "mongoose";
import { userDTO } from "./user.dto.js";
import { eventDTO } from "./event.dto.js";

const formatRelation = (value, dto) => {
  if (!value) return null;

  if (
    typeof value === "object" &&
    !(value instanceof mongoose.Types.ObjectId) &&
    (value._id || value.id)
  ) {
    return dto(value);
  }

  return value.toString();
};

export const ticketDTO = (ticket) => {
  if (!ticket) return null;

  const ticketData =
    typeof ticket.toObject === "function"
      ? ticket.toObject()
      : ticket;

  return {
    _id: ticketData._id?.toString() ?? ticketData.id,
    user: formatRelation(ticketData.user, userDTO),
    event: formatRelation(ticketData.event, eventDTO),
    status: ticketData.status,
    quantity: ticketData.quantity,
    reservationCode: ticketData.reservationCode,
    cancelledAt: ticketData.cancelledAt,
    createdAt: ticketData.createdAt,
    updatedAt: ticketData.updatedAt
  };
};
