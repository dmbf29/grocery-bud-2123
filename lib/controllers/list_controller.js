import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  // data-controller="list"
  static targets = ["input", "ul"];

  add(event) {
    event.preventDefault();
    // get the name of item (value) from the input
    // this.ulTarget
    // create a list item for that grocery item
    const li = `<li class="list-group-item d-flex justify-content-between" data-controller="list-item">
                <div>${this.inputTarget.value}</div>
                <button class="btn btn-sm btn-light" data-action="click->list-item#remove">
                  <i class="fa-solid fa-circle-xmark text-secondary"></i>
                </button>
              </li>`;
    // add the list item to a list
    this.ulTarget.insertAdjacentHTML("afterbegin", li);
    // reset the form
    event.currentTarget.reset();
  }

  // remove(event) {
  //   // remove the li ??
  //   console.log(event.currentTarget);
  //   event.currentTarget.parentElement.remove();
  // }
}
