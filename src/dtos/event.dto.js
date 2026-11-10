import { userDTO } from "./user.dto.js";

export const eventDTO = (event) => {
  if (!event) return null;

  const eventData =
    typeof event.toObject === "function"
      ? event.toObject()
      : event;

  let organizer = eventData.organizer;

  if (organizer) {
    organizer =
      typeof organizer === "object" &&
      (organizer.first_name || organizer.email)
        ? userDTO(organizer)
        : organizer._id?.toString() ?? organizer.toString();
  }

  return {
    _id: eventData._id?.toString() ?? eventData.id,
    title: eventData.title,
    description: eventData.description,
    category: eventData.category,
    date: eventData.date,
    location: eventData.location,
    capacity: eventData.capacity,
    reservedSeats: eventData.reservedSeats,
    price: eventData.price,
    status: eventData.status,
    organizer,
    createdAt: eventData.createdAt,
    updatedAt: eventData.updatedAt
  };
};