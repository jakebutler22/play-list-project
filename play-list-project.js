/**
 * Copyright 2026 Jake Butler
 * @license Apache-2.0, see LICENSE for full text.
 */
import { LitElement, html, css } from "lit";
import { DDDSuper } from "@haxtheweb/d-d-d/d-d-d.js";
import { I18NMixin } from "@haxtheweb/i18n-manager/lib/I18NMixin.js";
import "./play-list-slide.js";

/**
 * `play-list-project`
 *
 * @demo index.html
 * @element play-list-project
 */
export class PlayListProject extends DDDSuper(I18NMixin(LitElement)) {

  static get tag() {
    return "play-list-project";
  }

  constructor() {
    super();
    this.title = "";
    this.index = 0;
    this._slideCount = 0;
    this._dots = [0, 1, 2, 3];
    this.t = this.t || {};
    this.t = {
      ...this.t,
      title: "Title",
    };
    this.registerLocalization({
      context: this,
      localesPath:
        new URL("./locales/play-list-project.ar.json", import.meta.url).href +
        "/../",
    });
  }

  // Lit reactive properties
  static get properties() {
    return {
      ...super.properties,
      title: { type: String },
      index: { type: Number, reflect: true },
    };
  }

  // Lit scoped styles
  static get styles() {
    return [super.styles,
    css`
      :host {
        display: block;
        color: var(--ddd-theme-primary);
        background-color: var(--ddd-theme-accent);
        font-family: var(--ddd-font-navigation);
      }
      .wrapper {
        margin: var(--ddd-spacing-2);
        padding: var(--ddd-spacing-4);
      }
      h3 span {
        font-size: var(--play-list-project-label-font-size, var(--ddd-font-size-s));
      }

      .frame {
        position: relative;
        border-radius: var(--ddd-radius-lg);
        box-shadow: var(--ddd-boxShadow-sm);
        overflow: visible;
        height: clamp(360px, 42vw, 520px);
      }
      .track {
        height: 100%;
        display: flex;
        overflow: hidden;
        scroll-behavior: smooth;
      }

      ::slotted(play-list-slide) {
        flex: 0 0 100%;
        height: 100%;
      }

      .arrow {
        position: absolute;
        top: 50%;
        transform: translateY(-50%);
        width: 56px;
        height: 56px;
        border-radius: 999px;
        border: 3px solid var(--ddd-primary-17);
        background-color: #fff;
        color: var(--ddd-primary-17);
        display: grid;
        place-items: center;
        cursor: pointer;
        z-index: 3;
        font-size: 34px;
        line-height: 0;
        padding: 0;
      }

      .arrow.left {
        left: -28px;
      }

      .arrow.right {
        right: -28px;
      }

      .dots {
        position: absolute;
        left: var(--ddd-spacing-4);
        bottom: var(--ddd-spacing-4);
        display: flex;
        gap: var(--ddd-spacing-2);
        z-index: 2;
      }

      .dot {
        width: 10px;
        height: 10px;
        border-radius: 999px;
        border: none;
        background: rgba(20, 33, 61, 0.25);
        cursor: pointer;
        padding: 0;
      }

      .dot[aria-current="true"] {
        background: var(--ddd-theme-primary);
      }

      .dot:disabled {
        opacity: 0.2;
        cursor: default;
      }
    `];
  }

  firstUpdated() {
    this._syncSlides();
    this._scrollToIndex();
  }

  updated(changedProps) {
    if (changedProps.has("index")) {
      this._scrollToIndex();
    }
  }

  _onSlotChange() {
    this._syncSlides();
    this._scrollToIndex();
  }

  _syncSlides() {
    const slides = this.querySelectorAll("play-list-slide");
    this._slideCount = slides.length;
    if (Number.isNaN(this.index)) this.index = 0;
    if (this._slideCount > 0) {
      this.index = Math.max(0, Math.min(this.index, this._slideCount - 1));
    } else {
      this.index = 0;
    }
  }

  _scrollToIndex() {
    const track = this.renderRoot?.querySelector(".track");
    if (!track) return;
    const w = track.getBoundingClientRect().width;
    track.scrollTo({ left: w * this.index, behavior: "smooth" });
  }

  _prev() {
    if (this._slideCount <= 0) return;
    this.index = (this.index - 1 + this._slideCount) % this._slideCount;
  }

  _next() {
    if (this._slideCount <= 0) return;
    this.index = (this.index + 1) % this._slideCount;
  }

  _goTo(i) {
    if (i < 0 || i >= this._slideCount) return;
    this.index = i;
  }

  // Lit render the HTML
  render() {
    return html`
<div class="wrapper">
  <h3><span>${this.t.title}:</span> ${this.title}</h3>

  <div class="frame">
    <button class="arrow left" @click=${this._prev} aria-label="Previous slide">‹</button>

    <div class="track">
      <slot @slotchange=${this._onSlotChange}></slot>
    </div>

    <button class="arrow right" @click=${this._next} aria-label="Next slide">›</button>

    <div class="dots">
      ${this._dots.map((d) => html`
        <button
          class="dot"
          @click=${() => this._goTo(d)}
          ?disabled=${d >= this._slideCount}
          aria-current=${this.index === d ? "true" : "false"}
          aria-label="Go to slide ${d + 1}"
        ></button>
      `)}
    </div>
  </div>
</div>`;
  }

  /**
   * haxProperties integration via file reference
   */
  static get haxProperties() {
    return new URL(`./lib/${this.tag}.haxProperties.json`, import.meta.url)
      .href;
  }
}

globalThis.customElements.define(PlayListProject.tag, PlayListProject);