class Tooltip extends HTMLElement {
  constructor() {
    super();
    this._toolTipContainer;
    this._toolTipIcon;
    this._toolTipText = 'dummy tooltip text';
    this.attachShadow({ mode: 'open' });

    this.shadowRoot.innerHTML = `

    <style>
        div{
          font-weight:  normal;
          background-color : black ;
          color: white;
          position : absolute;
          top:1.2rem;
          left:0.75rem;
          z-index:10;
          padding: 0.15rem;
          border-radius:3px;
          box-shadow: 1px 1px 6px rgba(0,0,0,0.26);
        } 


        :host(.important){
          background-color : var(--color-primary, lightgray);
          padding: 0.15rem;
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

    this._toolTipIcon = this.shadowRoot.querySelector('span');
    this._toolTipIcon.addEventListener('mouseenter', this._showTooltip.bind(this));
    this._toolTipIcon.addEventListener('mouseleave', this._hideTooltip.bind(this));
    // this.appendChild(toolTipIcon);
    // this.shadowRoot.appendChild(toolTipIcon);
    this.style.position = 'relative';
  }

  attributeChangedCallback(name, oldValue, newValue) {
    // console.log(name, oldValue, newValue);

    if (oldValue === newValue) {
      return;
    }

    if (name === 'text') {
      this._toolTipText = newValue;
    }
  }

  static get observedAttributes() {
    return ['text'];
  }

  disconnectedCallback() {
    // console.log('Disconnected!');
    this._toolTipIcon.removeEventListener('mouseenter', this._showTooltip);
    this._toolTipIcon.removeEventListener('mouseleave', this._hideTooltip);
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
