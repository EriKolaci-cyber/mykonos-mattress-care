"use strict";

/** Ties the opening of the page to the scroll position. Everything also plays backwards on the way up. */
class ScrollStory {
  #queued = false;

  constructor({ story, statement, steps, onProgress }) {
    Object.assign(this, { story, statement, steps, onProgress });
    this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  }

  static clamp(value) { return Math.min(1, Math.max(0, value)); }

  start() {
    this.words = this.#splitWords(this.statement);
    const queue = () => {
      if (this.#queued) return;
      this.#queued = true;
      requestAnimationFrame(() => { this.#queued = false; this.update(); });
    };
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    this.reducedMotion.addEventListener("change", queue);
    this.update();
  }

  /** Wraps each word in a span; the text itself stays readable for screen readers and without scripts. */
  #splitWords(element) {
    const words = element.textContent.trim().split(/\s+/).map(word => {
      const span = document.createElement("span");
      span.textContent = word;
      return span;
    });
    element.replaceChildren(...words.flatMap((word, i) => i ? [" ", word] : [word]));
    return words;
  }

  update() {
    const view = innerHeight, still = this.reducedMotion.matches;
    const story = this.story.getBoundingClientRect();
    this.onProgress(ScrollStory.clamp(-story.top / (story.height - view)));

    // The sentence lights up while it crosses the middle of the screen.
    const text = this.statement.getBoundingClientRect();
    const read = still ? 1 : ScrollStory.clamp((view * 0.82 - text.top) / (view * 0.42 + text.height));
    this.words.forEach((word, i) => {
      word.style.opacity = 0.2 + 0.8 * ScrollStory.clamp(read * (this.words.length + 4) - i);
    });

    const steps = this.steps.getBoundingClientRect();
    this.steps.style.setProperty("--p", still ? 1 : ScrollStory.clamp((view * 0.85 - steps.top) / (view * 0.5)));
  }
}
