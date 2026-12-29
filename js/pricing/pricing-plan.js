/**
 * Abstract base class for pricing packages.
 * Template Method: quote() fixes the calculation workflow while subclasses
 * define billable units, unit price and the human-readable explanation.
 */
"use strict";

class PricingPlan {
  constructor() {
    if (new.target === PricingPlan) {
      throw new TypeError("PricingPlan is abstract and cannot be instantiated directly.");
    }
  }

  quote(order) {
    if (!(order instanceof EstimateOrder)) {
      throw new TypeError("Το πακέτο απαιτεί έγκυρη EstimateOrder.");
    }

    const units = this.countUnits(order);
    const unitPrice = this.unitPrice(units);
    return new PriceQuote({
      units,
      unitPrice,
      total: units * unitPrice,
      note: this.describe(units, unitPrice),
      tip: this.suggest(units, unitPrice)
    });
  }

  countUnits(_order) {
    throw new Error(`${this.constructor.name} must implement countUnits().`);
  }

  unitPrice(_units) {
    throw new Error(`${this.constructor.name} must implement unitPrice().`);
  }

  /** Optional advice shown under the price. */
  suggest(_units, _unitPrice) { return ""; }

  describe(_units, _unitPrice) {
    throw new Error(`${this.constructor.name} must implement describe().`);
  }
}
