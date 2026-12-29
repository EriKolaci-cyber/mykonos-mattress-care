"use strict";

/** Price per mattress, with a lower "Hotel Refresh" price for large orders. */
class MattressCarePlan extends PricingPlan {
  static PRICE_PER_MATTRESS = 35;
  static HOTEL_PRICE_PER_MATTRESS = 28;
  static HOTEL_MIN_MATTRESSES = 20;

  countUnits({ rooms, mattressesPerRoom }) { return rooms * mattressesPerRoom; }

  isHotelVolume(mattresses) { return mattresses >= MattressCarePlan.HOTEL_MIN_MATTRESSES; }

  unitPrice(mattresses) {
    return this.isHotelVolume(mattresses) ? MattressCarePlan.HOTEL_PRICE_PER_MATTRESS : MattressCarePlan.PRICE_PER_MATTRESS;
  }

  describe(mattresses, unitPrice) {
    return `${mattresses} ${mattresses === 1 ? "στρώμα" : "στρώματα"} × €${unitPrice}` + (this.isHotelVolume(mattresses) ? " (Hotel Refresh)" : "");
  }

  /** Just below the hotel volume, the larger order costs less in total: say so. */
  suggest(mattresses, unitPrice) {
    const minimum = MattressCarePlan.HOTEL_MIN_MATTRESSES, total = minimum * MattressCarePlan.HOTEL_PRICE_PER_MATTRESS;
    return !this.isHotelVolume(mattresses) && mattresses * unitPrice > total
      ? `Με ${minimum} στρώματα το σύνολο πέφτει στα €${total}.` : "";
  }
}
