"use strict";

/** Fixed price per room (mattress, headboard, base and pillows). */
class RoomHygienePlan extends PricingPlan {
  static PRICE_PER_ROOM = 80;

  countUnits({ rooms }) { return rooms; }

  unitPrice() { return RoomHygienePlan.PRICE_PER_ROOM; }

  describe(rooms, unitPrice) { return `${rooms} ${rooms === 1 ? "δωμάτιο" : "δωμάτια"} × €${unitPrice}`; }
}
