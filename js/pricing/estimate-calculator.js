"use strict";

/** Selects a registered pricing plan and returns a validated quote. */
class EstimateCalculator {
  constructor(plans) {
    if (!plans || typeof plans !== "object" || Object.keys(plans).length === 0) {
      throw new TypeError("At least one pricing plan must be registered.");
    }

    this.plans = Object.freeze({ ...plans });
  }

  estimate(packageKey, rooms, mattressesPerRoom) {
    const plan = this.plans[packageKey];
    if (!plan) {
      throw new RangeError("Το επιλεγμένο πακέτο δεν είναι διαθέσιμο.");
    }

    const order = new EstimateOrder({ packageKey, rooms, mattressesPerRoom });
    return plan.quote(order);
  }
}
