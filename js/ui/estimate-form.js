"use strict";

/** Reads form controls; domain validation is handled by EstimateOrder. */
class EstimateForm {
  constructor() {
    this.rooms = document.getElementById("rooms");
    this.mattressesPerRoom = document.getElementById("mpr");
    this.packageSelect = document.getElementById("pk");
  }

  read() {
    return {
      packageKey: this.packageSelect.value,
      rooms: this.rooms.value,
      mattressesPerRoom: this.mattressesPerRoom.value
    };
  }

  onChange(handler) {
    [this.rooms, this.mattressesPerRoom].forEach((element) => {
      element.addEventListener("input", handler);
      element.addEventListener("change", handler);
    });
    this.packageSelect.addEventListener("change", handler);
  }
}
