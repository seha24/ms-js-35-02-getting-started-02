class Tooltip extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    const toolTipIcon = document.createElement('span');
    toolTipIcon.textContent = ' (?)';
    this.appendChild(toolTipIcon);
  }
}

customElements.define('uc-tooltip', Tooltip);
