import { camelize } from '@/master/utils';
class KButton extends HTMLElement {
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
    this.#renderCount++;
    const content = this.text === '' ? this.inner : this.text;
    this.innerHTML = `<button type="${this.type}" class="button">${content}</button>`;
  }
  handleEvent(event) {
    const eventType =
      'handle' + event.type.charAt(0).toUpperCase() + event.type.slice(1);
    if (typeof this[eventType] === 'function') {
      this[eventType](event);
    }
  }
  handleClick(event) {
  }
}

customElements.define('k-button', KButton);

export default KButton;
