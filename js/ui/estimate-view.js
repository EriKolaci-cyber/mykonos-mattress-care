"use strict";

/** Presentation layer for estimate results and validation feedback. */
class EstimateView {
  #shown = 0;
  #frame = 0;

  constructor() {
    this.total = document.getElementById("out");
    this.note = document.getElementById("note");
    this.tip = document.getElementById("tip");
    this.request = document.getElementById("request");
    this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  }

  render(quote) {
    this.#settle(quote.total);
    this.note.textContent = quote.note;
    this.note.removeAttribute("role");
    this.tip.textContent = quote.tip;
    const text = `Καλησπέρα, θα ήθελα προσφορά για: ${quote.note}. Ενδεικτικό σύνολο: ${EstimateView.euro(quote.total)}.`;
    this.request.href = `mailto:info@example.gr?subject=${encodeURIComponent("Αίτημα προσφοράς")}&body=${encodeURIComponent(text)}`;
  }

  renderError(message) {
    cancelAnimationFrame(this.#frame);
    this.total.textContent = "—";
    this.note.textContent = message;
    this.note.setAttribute("role", "alert");
    this.tip.textContent = "";
    this.request.href = "#contact";
  }

  static euro(value) { return "€" + Math.round(value).toLocaleString("el-GR"); }

  /** Moves the displayed number to the new total. */
  #settle(target) {
    cancelAnimationFrame(this.#frame);
    const from = this.#shown, start = performance.now();
    if (this.reducedMotion.matches || document.hidden) {
      this.#shown = target;
      this.total.textContent = EstimateView.euro(target);
      return;
    }
    const step = now => {
      const t = Math.min(1, Math.max(0, (now - start) / 600)), eased = 1 - (1 - t) ** 3;
      this.#shown = from + (target - from) * eased;
      this.total.textContent = EstimateView.euro(this.#shown);
      if (t < 1) this.#frame = requestAnimationFrame(step);
    };
    this.#frame = requestAnimationFrame(step);
  }
}
