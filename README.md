# Mykonos Mattress Care — Website Concept

A responsive one-page website concept for a professional mattress and upholstery cleaning service for hotels and villas in Mykonos.

[![Tests](https://github.com/EriKolaci-cyber/mykonos-mattress-care/actions/workflows/tests.yml/badge.svg)](https://github.com/EriKolaci-cyber/mykonos-mattress-care/actions/workflows/tests.yml)

<p>
<img src="docs/images/desktop.jpg" alt="Landing page on a desktop screen" width="74%">
<img src="docs/images/mobile.jpg" alt="Landing page on a phone" width="21.4%">
</p>

## Live demo
https://erikolaci-cyber.github.io/mykonos-mattress-care/

## Features
- Opening scene drawn on canvas: a creased sheet that scrolling and the pointer smooth out
- Services, workflow, pricing packages and FAQ
- Interactive estimate calculator for rooms, mattresses per room and package
- Automatic hotel-volume pricing from 20 mattresses, with a hint when a larger order costs less
- Quote request email filled in with the calculated estimate
- Input validation with clear feedback
- Responsive layout, keyboard focus styles and reduced-motion support
- No build step or external JavaScript dependencies

## Tech
HTML, CSS and vanilla JavaScript.

## Project structure
```text
mykonos-mattress-care/
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── pricing/
│   │   ├── estimate-order.js
│   │   ├── price-quote.js
│   │   ├── pricing-plan.js
│   │   ├── mattress-care-plan.js
│   │   ├── room-hygiene-plan.js
│   │   └── estimate-calculator.js
│   └── ui/
│       ├── estimate-form.js
│       ├── estimate-view.js
│       ├── linen-scene.js         # canvas scene
│       └── scroll-story.js        # scroll-linked effects
├── docs/
│   ├── images/
│   ├── ARCHITECTURE.md
│   └── TEST_CASES.md
├── tests/                         # test harness, runner and pricing tests
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## Architecture and design patterns

Each package is its own class. The abstract plan fixes the steps of a quote and the subclasses fill in the prices:

```mermaid
classDiagram
  class PricingPlan {
    <<abstract>>
    quote()
    countUnits()*
    unitPrice()*
    describe()*
    suggest()
  }
  PricingPlan <|-- MattressCarePlan
  PricingPlan <|-- RoomHygienePlan
  EstimateCalculator --> PricingPlan : selects
  EstimateCalculator ..> EstimateOrder : validates
  PricingPlan ..> PriceQuote : creates
```

- **Domain model:** `EstimateOrder` validates the request and `PriceQuote` represents an immutable calculation result.
- **Template Method:** abstract `PricingPlan.quote()` defines the calculation workflow. Concrete plans implement unit counting, unit pricing and description.
- **Strategy-like plan registry:** `EstimateCalculator` selects the registered pricing plan by package key.
- **Separation of concerns:** `EstimateForm` reads controls, the pricing domain calculates, `EstimateView` renders, and `EstimateApp` wires the components together.

## How to run
Open `index.html` in a modern browser. Internet access is only needed for the optional Google Font.

## Testing
- **Automated:** 12 tests cover prices, the hotel volume threshold, invalid input and the wording of quotes. Run them with `node tests/run.mjs` (Node 22, no packages to install) or open `tests/index.html` through a local web server. GitHub Actions runs them on every push.
- **Manual:** [`docs/TEST_CASES.md`](docs/TEST_CASES.md) lists the browser checks with their latest results, including the ones that have not been run.

## Note
This is a concept project. The business, prices and contact details are placeholders; the email address must be replaced before any real business use.

I built this project with the help of AI-assisted development tools. I set the requirements, chose the design direction and reviewed the result.

## License
[MIT](LICENSE)
