class Tooltip extends HTMLElement {
  constructor() {
    super();
    this._toolTipContainer;
    this._toolTipText = 'dummy tooltip text';
  }

  connectedCallback() {
    if (this.hasAttribute('text')) {
      this._toolTipText = this.getAttribute('text');
    }

    const toolTipIcon = document.createElement('span');
    toolTipIcon.textContent = ' (?)';
    toolTipIcon.addEventListener('mouseenter', this._showTooltip.bind(this));
    toolTipIcon.addEventListener('mouseleave', this._hideTooltip.bind(this));
    this.appendChild(toolTipIcon);
    this.style.position = 'relative';
  }

  _showTooltip() {
    this._toolTipContainer = document.createElement('div');
    this._toolTipContainer.textContent = this._toolTipText;
    this._toolTipContainer.style.backgroundColor = 'black';
    this._toolTipContainer.style.color = 'white';
    this._toolTipContainer.style.position = 'absolute';
    this._toolTipContainer.style.zIndex = '10';
    this.append(this._toolTipContainer);
  }

  _hideTooltip() {
    this.removeChild(this._toolTipContainer);
  }
}

customElements.define('uc-tooltip', Tooltip);
