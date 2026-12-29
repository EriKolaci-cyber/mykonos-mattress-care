# Architecture

## Runtime flow

1. `EstimateForm` reads the room count, mattresses-per-room count and selected package.
2. `EstimateCalculator` resolves the package from its registry and creates an `EstimateOrder`.
3. `EstimateOrder` validates the inputs as positive safe integers.
4. The selected `PricingPlan` calculates billable units and unit price.
5. `PriceQuote` stores the immutable result.
6. `EstimateView` renders the quote or validation feedback.

## Main abstractions

| Class | Responsibility |
|---|---|
| `EstimateOrder` | Validates and stores estimate inputs |
| `PriceQuote` | Immutable calculation result |
| `PricingPlan` | Abstract pricing workflow |
| `MattressCarePlan` | Per-mattress price with hotel-volume discount |
| `RoomHygienePlan` | Fixed price per room |
| `EstimateCalculator` | Package registry and plan selection |
| `EstimateForm` | Reads UI controls |
| `EstimateView` | Renders output and errors |
| `LinenScene` | Draws the canvas scene; idle when off screen or with reduced motion |
| `ScrollStory` | Turns the scroll position into progress for the scene, statement and process line |
| `EstimateApp` | Application composition root |

## Design choices

- **Template Method:** `PricingPlan.quote()` owns the calculation sequence; subclasses provide the variable pricing steps.
- **Plan registry:** adding a package requires a new `PricingPlan` subclass and one registration in `EstimateApp`.
- **Single responsibility:** DOM access stays in the UI classes; validation and pricing stay in the pricing domain.
- **Immutable values:** `EstimateOrder` and `PriceQuote` are frozen after construction.

## Extension point

To add another package, create a class extending `PricingPlan`, implement `countUnits()`, `unitPrice()` and `describe()`, then register it in `EstimateApp`.
