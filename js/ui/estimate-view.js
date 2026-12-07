"use strict";

/** Presentation layer for estimate results and validation feedback. */
class EstimateView {
  constructor() {
    this.total = document.getElementById("out");
    this.note = document.getElementById("note");
  }

  render(quote) {
    this.total.textContent = "€" + quote.total.toLocaleString("el-GR");
    this.note.textContent = quote.note;
    this.note.removeAttribute("role");
  }

  renderError(message) {
    this.total.textContent = "—";
    this.note.textContent = message;
    this.note.setAttribute("role", "alert");
  }
}
