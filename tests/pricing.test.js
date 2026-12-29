"use strict";
const calculator = new EstimateCalculator({ mattress: new MattressCarePlan(), room: new RoomHygienePlan() });
const total = (...order) => calculator.estimate(...order).total;

test("20 mattresses use the hotel price", () => equal(total("mattress", 20, 1), 560));
test("19 mattresses use the standard price", () => equal(total("mattress", 19, 1), 665));
test("mattresses are counted across rooms", () => equal(total("mattress", 10, 2), 560));
test("Room Hygiene is charged per room", () => equal(total("room", 20, 3), 1600));
test("text input from the form is accepted", () => equal(total("mattress", "3", "1"), 105));

test("zero, negative, decimal, empty and text values are rejected", () =>
  ["0", "-1", "1.5", "", "abc"].forEach(value => {
    throws(() => total("mattress", value, 1));
    throws(() => total("mattress", 1, value));
  }));
test("an unknown package is rejected", () => throws(() => total("gold", 1, 1)));
test("abstract plans cannot be created", () => throws(() => new PricingPlan()));
test("a calculator needs at least one plan", () => throws(() => new EstimateCalculator({})));
test("a quote cannot be changed", () => equal(Object.isFrozen(calculator.estimate("room", 1, 1)), true));

test("the note uses singular and plural", () => equal(
  [["mattress", 1], ["mattress", 2], ["room", 1], ["room", 2]].map(([plan, n]) => calculator.estimate(plan, n, 1).note),
  ["1 στρώμα × €35", "2 στρώματα × €35", "1 δωμάτιο × €80", "2 δωμάτια × €80"]));
test("a larger order is suggested only when it costs less", () => equal(
  [15, 16, 17, 19, 20].map(n => calculator.estimate("mattress", n, 1).tip !== ""), [false, false, true, true, false]));
