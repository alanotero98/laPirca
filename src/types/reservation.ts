import type { ID } from "@/types";

export interface ReservationRequest {
  eventId: ID;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}
