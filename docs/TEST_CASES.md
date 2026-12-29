# Mykonos Mattress Care – Test cases

Manual checks in the desktop app's built-in Chromium browser, last run on 2026-12-29 before publishing version 2.0.0. "Not run" means exactly that.

| ID | Area | Steps | Expected result | Status |
|---|---|---|---|---|
| TC-01 | Calculator | Open the page with default values (20 rooms, 1 mattress per room, Mattress Care) | Total shows €560 with the note "20 στρώματα × €28 (Hotel Refresh)" | Pass |
| TC-02 | Calculator | Set 19 rooms with 1 mattress per room | Total shows €665 (19 × €35). The price per mattress is higher below 20 mattresses | Pass |
| TC-03 | Calculator | Set 10 rooms with 2 mattresses per room | 20 mattresses are counted and the Hotel Refresh price (€28) is applied | Pass |
| TC-04 | Calculator | Select Room Hygiene with 20 rooms | Total shows €1.600 (20 × €80) | Pass |
| TC-05 | Calculator | Enter 0, a negative number or clear the rooms field | A message asks for a whole number above zero; no price is shown | Pass |
| TC-06 | Calculator | Change the package, rooms and mattresses repeatedly | Total updates immediately every time | Pass |
| TC-07 | Navigation | Click Υπηρεσίες, Πακέτα, Ερωτήσεις, Επικοινωνία in the menu | Page scrolls to the matching section | Pass |
| TC-08 | FAQ | Open and close each question | Answer expands and collapses; works with keyboard (Enter/Space) | Partial: opens with Enter |
| TC-09 | Buttons | Click "Υπολογίστε το κόστος" and "Ζητήστε αυτή την προσφορά" | Page scrolls to the calculator; an email opens with the estimate | Not run |
| TC-10 | Contact | Click the email button | Known limitation: contact details are placeholders (demo project) | Known limitation |
| TC-11 | Responsive | View at 390 px, 820 px and 1360 px | Layout adapts; no horizontal scrolling | Pass |
| TC-12 | Motion | Turn on reduced motion in the system | The scene stops moving and all text is readable | Pass (canvas scene) |
| TC-13 | Accessibility | Navigate with the Tab key | Focus outline is visible on links, buttons, inputs and FAQ items | Not run |
