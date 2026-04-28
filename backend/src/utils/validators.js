import { z } from "zod";

export const orderStatusSchema = z.object({
  status: z.enum(["pending", "confirmed", "payment_pending", "out_for_delivery", "delivered", "cancelled"])
});
