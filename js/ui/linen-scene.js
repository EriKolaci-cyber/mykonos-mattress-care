"use strict";

/**
 * Hero visual: a sheet drawn with threads of light. It starts creased and is smoothed by scrolling;
 * the pointer presses it flat, like a hand on a bed.
 */
class LinenScene {
  #progress = 0;
  #pointer = { x: 0.68, y: 0.55, force: 0, target: 0 };
  #running = false;
  #visible = true;

  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext("2d");
    this.reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  }

  setProgress(progress) {
    this.#progress = progress;
    if (this.reducedMotion.matches) this.#draw(0);
  }

  start() {
    if (!this.context) return;
    new ResizeObserver(() => this.#resize()).observe(this.canvas);
    new IntersectionObserver(([entry]) => { this.#visible = entry.isIntersecting; this.#wake(); }).observe(this.canvas);
    document.addEventListener("visibilitychange", () => this.#wake());
    this.reducedMotion.addEventListener("change", () => { this.#draw(0); this.#wake(); });
    addEventListener("pointermove", event => {
      const box = this.canvas.getBoundingClientRect();
      Object.assign(this.#pointer, { x: (event.clientX - box.left) / box.width, y: (event.clientY - box.top) / box.height, target: 1 });
    }, { passive: true });
    document.documentElement.addEventListener("pointerleave", () => { this.#pointer.target = 0; });
    this.#resize();
    this.#wake();
  }

  #resize() {
    const { clientWidth: width, clientHeight: height } = this.canvas, ratio = Math.min(devicePixelRatio || 1, 2);
    this.canvas.width = width * ratio;
    this.canvas.height = height * ratio;
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
    Object.assign(this, { width, height, rows: width < 700 ? 38 : 58, columns: width < 700 ? 56 : 120 });
    this.#draw(performance.now());
  }

  /** Runs only while the sheet is on screen and motion is allowed. */
  #wake() {
    if (this.#running || !this.#visible || document.hidden || this.reducedMotion.matches) return;
    this.#running = true;
    const frame = now => {
      if (!this.#visible || document.hidden || this.reducedMotion.matches) { this.#running = false; return; }
      this.#draw(now);
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }

  /** Height of the sheet at (u, v), both 0..1; `t` in seconds. */
  #heightAt(u, v, t) {
    const crease = Math.sin(u * 9 + v * 5 + Math.sin(v * 7 + t * 0.22) * 1.6) * 0.5
      + Math.sin(u * 17 - v * 11 + t * 0.3) * 0.26
      + Math.abs(Math.sin(u * 5.2 - v * 3.4 + Math.sin(u * 6 + t * 0.16))) * 0.75;
    const swell = Math.sin(u * 4 + v * 3 + t * 0.5) * 0.14;
    const { x, y, force } = this.#pointer;
    const distance = (u - x) ** 2 * 9 + (v - (y - 0.3) / 0.7) ** 2 * 7;
    const press = 1 - 0.9 * force * Math.exp(-distance * 2.4);
    return (crease * (1 - this.#progress) + swell) * press;
  }

  #draw(now) {
    const { context: c, width: w, height: h, rows, columns } = this, t = now / 1000, pointer = this.#pointer;
    if (!w || !h) return;
    pointer.force += (pointer.target - pointer.force) * 0.05;
    c.clearRect(0, 0, w, h);
    c.lineWidth = 1;
    for (let r = 0; r < rows; r++) {
      const v = r / (rows - 1), depth = v ** 1.45, base = h * (0.34 + depth * 0.72);
      const lift = h * (0.035 + depth * 0.13), spread = 1.05 + depth * 0.5;
      const line = new Path2D();
      for (let i = 0; i <= columns; i++) {
        const u = i / columns, x = w * (0.5 + (u - 0.5) * spread), y = base - this.#heightAt(u, v, t) * lift;
        if (i) line.lineTo(x, y); else line.moveTo(x, y);
      }
      // Fill below each thread, so nearer folds hide the ones behind them.
      const cover = new Path2D(line);
      cover.lineTo(w * 1.4, h + 40);
      cover.lineTo(-w * 0.4, h + 40);
      c.fillStyle = "#070b0f";
      c.fill(cover);
      const shade = 0.16 + 0.5 * Math.sin(Math.PI * Math.min(1, v * 1.15));
      c.strokeStyle = `rgba(${Math.round(150 + 70 * v)},${Math.round(196 + 26 * v)},${Math.round(206 + 20 * v)},${shade})`;
      c.stroke(line);
    }
  }
}
