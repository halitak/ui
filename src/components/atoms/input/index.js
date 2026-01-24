import { camelize } from '@/master/utils';
class KInput extends HTMLElement {
  type = 'text';
  name = 'name';
  autocomplete = 'off';
  placeholder = '';

  #renderCount = 0;
  static observedAttributes = ['type', 'placeholder'];
  constructor() {
    super();
  }
  connectedCallback() {
    this.setParams();
    this.render();
    this.addEventListener('input', this);
  }
  disconnectedCallback() {
    this.removeEventListener('input', this);
  }
  attributeChangedCallback(name, oldValue, newValue) {
    if (this.#renderCount === 0) return;
    this[camelize(name)] = newValue;
    if (['type', 'placeholder'].includes(name)) {
      this.handleAttributeCommon(name, oldValue, newValue);
    }
  }
  handleAttributeCommon(name, oldValue, newValue) {
    const input = this.querySelector('.input');
    input.setAttribute(name, newValue);
  }
  setParams() {
    this.getAttributeNames().forEach((attr) => {
      const value = this.getAttribute(attr) || true;
      this[camelize(attr)] = value;
    });
    this.inner = this.innerHTML;
  }
  render() {
    this.#renderCount++;
    this.innerHTML = `<input class="input" type="${this.type}" name="${this.name}" placeholder="${this.placeholder}" autocomplete="${this.autocomplete}" />`;
  }
  handleEvent(event) {
    const eventType =
      'handle' + event.type.charAt(0).toUpperCase() + event.type.slice(1);
    if (typeof this[eventType] === 'function') {
      this[eventType](event);
    }
  }
  handleInput(event) {
  }
}

customElements.define('k-input', KInput);

export default KInput;
