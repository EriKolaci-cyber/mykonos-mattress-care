"use strict";

/** Immutable result returned by a pricing plan. */
class PriceQuote {
  constructor({ total, units, unitPrice, note }) {
    if (![total, units, unitPrice].every(Number.isFinite) || total < 0 || units < 1 || unitPrice < 0) {
      throw new TypeError("Μη έγκυρα δεδομένα προσφοράς.");
    }

    this.total = total;
    this.units = units;
    this.unitPrice = unitPrice;
    this.note = note;
    Object.freeze(this);
  }
}
