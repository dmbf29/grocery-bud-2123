import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  // data-controller="list-item"

  remove() {
    // console.log(event.currentTarget);
    // How can i refer to the controller element?
    // console.log(this.element);
    // we're using this.element INSTEAD of putting a target on our LI
    this.element.remove();
  }
}
