/**
 * Composition root: connects the form, pricing domain and result view.
 */
"use strict";

class EstimateApp {
  constructor() {
    this.form = new EstimateForm();
    this.view = new EstimateView();
    this.calculator = new EstimateCalculator({
      mattress: new MattressCarePlan(),
      room: new RoomHygienePlan()
    });
  }

  update() {
    try {
      const { packageKey, rooms, mattressesPerRoom } = this.form.read();
      this.view.render(this.calculator.estimate(packageKey, rooms, mattressesPerRoom));
    } catch (error) {
      this.view.renderError(error.message);
    }
  }

  start() {
    this.form.onChange(() => this.update());
    this.update();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new EstimateApp().start();
  const scene = new LinenScene(document.getElementById("linen"));
  new ScrollStory({
    story: document.getElementById("story"),
    statement: document.getElementById("statement"),
    steps: document.getElementById("steps"),
    onProgress: progress => scene.setProgress(progress)
  }).start();
  scene.start();
});
