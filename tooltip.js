class Tooltip extends HTMLElement {
  constructor() {
    super();
    this._toolTipContainer;
    this._toolTipText = 'dummy tooltip text';
    this.attachShadow({ mode: 'open' });

    this.shadowRoot.innerHTML = `

    <style>
        div{
          background-color : black ;
          color: white;
          position : absolute;
          z-index:10;
        } 


        :host(.important){
          background-color : var(--color-primary, lightgray);
        }

        :host-context(p){
          font-weight: bold;
        }

        .highlight {
          background-color: red;
        }

        ::slotted(.highlight){
          border-bottom : 1px dotted red;
        }
        
        .icon{
          background-color: beige;
          color: black;
          padding :0.25rem;
          text-align : center;
          border-radius : 50%
        }

    </style>

    <slot>Some Default</slot>
      <span class="icon">(?)</span>
    `;
  }

  connectedCallback() {
    if (this.hasAttribute('text')) {
      this._toolTipText = this.getAttribute('text');
    }

    const toolTipIcon = this.shadowRoot.querySelector('span');
    toolTipIcon.addEventListener('mouseenter', this._showTooltip.bind(this));
    toolTipIcon.addEventListener('mouseleave', this._hideTooltip.bind(this));
    // this.appendChild(toolTipIcon);
    this.shadowRoot.appendChild(toolTipIcon);
    this.style.position = 'relative';
  }

  _showTooltip() {
    this._toolTipContainer = document.createElement('div');
    this._toolTipContainer.textContent = this._toolTipText;
    this.shadowRoot.append(this._toolTipContainer);
  }

  _hideTooltip() {
    this.shadowRoot.removeChild(this._toolTipContainer);
  }
}

customElements.define('uc-tooltip', Tooltip);
