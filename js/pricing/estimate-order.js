"use strict";

/**
 * Validated input for one estimate.
 * Keeps input normalization out of the pricing rules.
 */
class EstimateOrder {
  constructor({ packageKey, rooms, mattressesPerRoom }) {
    if (!packageKey || typeof packageKey !== "string") {
      throw new TypeError("Επιλέξτε ένα έγκυρο πακέτο.");
    }

    this.packageKey = packageKey;
    this.rooms = EstimateOrder.#positiveInteger(rooms, "Τα δωμάτια");
    this.mattressesPerRoom = EstimateOrder.#positiveInteger(
      mattressesPerRoom,
      "Τα στρώματα ανά δωμάτιο"
    );

    Object.freeze(this);
  }

  static #positiveInteger(value, label) {
    const number = Number(value);
    if (!Number.isSafeInteger(number) || number < 1) {
      throw new RangeError(`${label}: εισάγετε ακέραιο αριθμό μεγαλύτερο από μηδέν.`);
    }
    return number;
  }

  get mattressCount() {
    return this.rooms * this.mattressesPerRoom;
  }
}
