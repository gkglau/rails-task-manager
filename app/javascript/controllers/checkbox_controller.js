import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="checkbox"
export default class extends Controller {
  connect() {
    console.log("checkbox connected")
  }

  update() {
    // console.log("updated!");
    this.element.submit()
  }
}
