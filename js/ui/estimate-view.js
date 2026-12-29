"use strict";

/** Presentation layer for estimate results and validation feedback. */
class EstimateView {
  #shown = 560; // the total written in index.html
  #frame = 0;
  #timer = 0;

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
    this.#stop();
    this.total.textContent = "—";
    this.note.textContent = message;
    this.note.setAttribute("role", "alert");
    this.tip.textContent = "";
    this.request.href = "#contact";
  }

  static euro(value) { return "€" + Math.round(value).toLocaleString("el-GR"); }

  #stop() {
    cancelAnimationFrame(this.#frame);
    clearTimeout(this.#timer);
  }

  /** Moves the displayed number to the new total. */
  #settle(target) {
    this.#stop();
    const from = this.#shown, start = performance.now();
    const finish = () => {
      this.#stop();
      this.#shown = target;
      this.total.textContent = EstimateView.euro(target);
    };
    if (this.reducedMotion.matches || document.hidden) return finish();
    // The price must be right even when the browser holds back animation frames.
    this.#timer = setTimeout(finish, 650);
    const step = now => {
      const t = Math.min(1, Math.max(0, (now - start) / 600)), eased = 1 - (1 - t) ** 3;
      this.#shown = from + (target - from) * eased;
      this.total.textContent = EstimateView.euro(this.#shown);
      if (t < 1) this.#frame = requestAnimationFrame(step);
    };
    this.#frame = requestAnimationFrame(step);
  }
}
