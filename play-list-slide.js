import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";

export class PlayListSlide extends DDDSuper(LitElement) {
  static get tag() {
    return "play-list-slide";
  }

  static get properties() {
    return {
      ...super.properties,
      topHeading: { type: String, attribute: "top-heading" },
      secondHeading: { type: String, attribute: "second-heading" },
    };
  }

  constructor() {
    super();
    this.topHeading = "";
    this.secondHeading = "";
  }

  static get styles() {
    return [
      super.styles,
      css`
        :host {
          display: block;
          width: 100%;
          height: 100%;
          min-height: 0;
          box-sizing: border-box;
          font-family: var(--ddd-font-navigation);
          color: var(--ddd-primary-17);
        }

        .slide {
          width: 100%;
          height: 100%;
          min-height: 0;
          box-sizing: border-box;
          border-radius: var(--ddd-radius-lg);
          background: var(--ddd-accent-2);
          overflow: hidden;
          position: relative;
        }

        .slide::before {
          content: "";
          position: absolute;
          inset: 0;
          opacity: 0.22;
          pointer-events: none;
          background: repeating-linear-gradient(
            115deg,
            rgba(0, 0, 0, 0.08) 0px,
            rgba(0, 0, 0, 0.08) 2px,
            transparent 2px,
            transparent 28px
          );
        }

        .inner {
          position: relative;
          height: 100%;
          min-height: 0;
          padding: var(--ddd-spacing-7);
          display: flex;
          flex-direction: column;
          gap: var(--ddd-spacing-3);
        }

        .top {
          margin: 0;
          font-size: var(--ddd-font-size-s);
          font-weight: var(--ddd-font-weight-bold);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--ddd-primary-17);
        }

        .second {
          margin: 0;
          line-height: 1.02;
          font-weight: 900;
          color: var(--ddd-primary-17);
          font-size: clamp(2rem, 5vw, 4.25rem);
        }

        .rule {
          width: 72px;
          height: 4px;
          border-radius: 999px;
          background: var(--ddd-primary-17);
          opacity: 0.35;
        }

        .body {
          flex: 1 1 auto;
          min-height: 0;
          overflow: auto;
          -webkit-overflow-scrolling: touch;
          padding-right: var(--ddd-spacing-2);
          color: var(--ddd-primary-17);
          font-size: var(--ddd-font-size-m);
          line-height: 1.45;
        }
      `,
    ];
  }

  render() {
    return html`
      <div class="slide">
        <div class="inner">
          <h3 class="top">${this.topHeading}</h3>
          <h2 class="second">${this.secondHeading}</h2>
          <div class="rule"></div>
          <div class="body"><slot></slot></div>
        </div>
      </div>
    `;
  }
}

customElements.define(PlayListSlide.tag, PlayListSlide);