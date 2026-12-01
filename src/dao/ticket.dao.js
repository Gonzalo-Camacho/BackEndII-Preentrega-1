import Ticket from "../models/Ticket.js";

export const createTicket = (ticketData) => {
  return Ticket.create(ticketData);
};

export const findTicketsByUser = (userId) => {
  return Ticket.find({ user: userId })
    .populate("event", "title date location")
    .sort({ createdAt: -1 });
};

export const findTicketsByEvent = (eventId) => {
  return Ticket.find({ event: eventId })
    .populate("user", "first_name last_name email")
    .sort({ createdAt: -1 });
};

export const findActiveTicketByUserAndEvent = (userId, eventId) => {
  return Ticket.findOne({
    user: userId,
    event: eventId,
    status: { $in: ["confirmed", "pending"] }
  });
};

export const findTicketById = (ticketId, session) => {
  const query = Ticket.findById(ticketId)
    .populate("event", "title date location");

  if (session) {
    query.session(session);
  }

  return query;
};

export const cancelTicket = (ticketId, session) => {
  return Ticket.findOneAndUpdate(
    {
      _id: ticketId,
      status: { $in: ["confirmed", "pending"] }
    },
    {
      status: "cancelled",
      cancelledAt: new Date()
    },
    {
      returnDocument: "after",
      runValidators: true,
      ...(session && { session })
    }
  );
};
