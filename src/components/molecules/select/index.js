import { Dropdown } from "bootstrap";
import { camelize } from '@/master/utils';

class KSelect extends HTMLElement {
  type = 'button';
  text = '';

  #renderCount = 0;
  static observedAttributes = ['type', 'text'];
  constructor() {
    super();
  }
  connectedCallback() {
    this.setParams();
    this.render();
    this.initDropdown();
    this.addEventListener('click', this);
  }
  disconnectedCallback() {
    this.removeEventListener('click', this);
  }
  attributeChangedCallback(name, oldValue, newValue) {
    if (this.#renderCount === 0) return;
    this[camelize(name)] = newValue;
    if (['type', 'text'].includes(name)) {
      this.handleAttributeCommon(name, oldValue, newValue);
    }
  }
  handleAttributeCommon(name, oldValue, newValue) {
    const button = this.querySelector('.button');
    if (name === 'type') {
      button.setAttribute('type', newValue);
    } else if (name === 'text') {
      button.innerHTML = newValue;
    }
  }
  setParams() {
    this.getAttributeNames().forEach((attr) => {
      const value = this.getAttribute(attr) || true;
      this[camelize(attr)] = value;
    });
    this.inner = this.innerHTML;
  }
  render() {
    console.log(`render select`);

    this.#renderCount++;
    this.innerHTML = `
    <div class="dropdown">
      <button class="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">
        Dropdown button
      </button>
      <ul class="dropdown-menu">
        <li><a class="dropdown-item" href="#">Action</a></li>
        <li><a class="dropdown-item" href="#">Another action</a></li>
        <li><a class="dropdown-item" href="#">Something else here</a></li>
      </ul>
    </div>
    `;
  }
  initDropdown() {
    const dropdownToggleEl = this.querySelector('.dropdown-toggle');
    new Dropdown(dropdownToggleEl);
  }
  handleEvent(event) {
    const eventType =
      'handle' + event.type.charAt(0).toUpperCase() + event.type.slice(1);
    if (typeof this[eventType] === 'function') {
      this[eventType](event);
    }
  }
  handleClick(event) {}
}

customElements.define('k-select', KSelect);

export default KSelect;
