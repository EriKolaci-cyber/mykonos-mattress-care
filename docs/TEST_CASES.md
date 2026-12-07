# Mykonos Mattress Care – Test cases

Manual test cases. Fill in the Status column (Pass / Fail) and add notes or bug reports under `docs/BUG_REPORTS.md` while you run them.

| ID | Area | Steps | Expected result | Status |
|---|---|---|---|---|
| TC-01 | Calculator | Open the page with default values (20 rooms, 1 mattress per room, Mattress Care) | Total shows €560 with the note "20 στρώματα × €28 (Hotel Refresh)" | Not run |
| TC-02 | Calculator | Set 19 rooms with 1 mattress per room | Total shows €665 (19 × €35). The price per mattress is higher below 20 mattresses | Not run |
| TC-03 | Calculator | Set 10 rooms with 2 mattresses per room | 20 mattresses are counted and the Hotel Refresh price (€28) is applied | Not run |
| TC-04 | Calculator | Select Room Hygiene with 20 rooms | Total shows €1.600 (20 × €80) | Not run |
| TC-05 | Calculator | Enter 0, a negative number or clear the rooms field | Value is treated as at least 1; the total never shows NaN or a negative amount | Not run |
| TC-06 | Calculator | Change the package, rooms and mattresses repeatedly | Total updates immediately every time | Not run |
| TC-07 | Navigation | Click Υπηρεσίες, Πακέτα, Ερωτήσεις, Επικοινωνία in the menu | Page scrolls to the matching section | Not run |
| TC-08 | FAQ | Open and close each question | Answer expands and collapses; works with keyboard (Enter/Space) | Not run |
| TC-09 | Buttons | Click "Κλείστε δωρεάν δοκιμή" and "Ζητήστε προσφορά" | Page scrolls to the contact section | Not run |
| TC-10 | Contact | Click WhatsApp and email buttons | Known limitation: contact details are placeholders (demo project) | Not run |
| TC-11 | Responsive | View at 390 px, 820 px and 1280 px | Layout adapts; no horizontal scrolling | Not run |
| TC-12 | Theme | Switch the system between light and dark mode | Colors change and text stays readable | Not run |
| TC-13 | Accessibility | Navigate with the Tab key | Focus outline is visible on links, buttons, inputs and FAQ items | Not run |
