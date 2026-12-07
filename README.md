# Mykonos Mattress Care — Website Concept

A responsive one-page website concept for a professional mattress and upholstery cleaning service for hotels and villas in Mykonos.

## Live demo
https://erikolaci-cyber.github.io/mykonos-mattress-care/

## Features
- Services, workflow, pricing packages and FAQ
- Interactive estimate calculator for rooms, mattresses per room and package
- Automatic hotel-volume pricing from 20 mattresses
- Input validation with clear feedback
- Responsive layout, automatic light/dark theme and keyboard focus styles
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
│       └── estimate-view.js
├── docs/
│   ├── ARCHITECTURE.md
│   └── TEST_CASES.md
├── LICENSE
└── README.md
```

## Architecture and design patterns
- **Domain model:** `EstimateOrder` validates the request and `PriceQuote` represents an immutable calculation result.
- **Template Method:** abstract `PricingPlan.quote()` defines the calculation workflow. Concrete plans implement unit counting, unit pricing and description.
- **Strategy-like plan registry:** `EstimateCalculator` selects the registered pricing plan by package key.
- **Separation of concerns:** `EstimateForm` reads controls, the pricing domain calculates, `EstimateView` renders, and `EstimateApp` wires the components together.

## How to run
Open `index.html` in a modern browser. Internet access is only needed for the optional Google Font.

## Testing
Manual test cases are listed in [`docs/TEST_CASES.md`](docs/TEST_CASES.md). They remain marked **Not run** until verified in a browser.

## Note
This is a concept project. Prices and contact details are placeholders; the WhatsApp number and email must be replaced before any real business use.
This project was created with AI-assisted tools as part of my transition into software testing and QA.
