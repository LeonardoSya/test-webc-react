import { createComponent } from "@lit/react";
import { LitElement, html, css } from "lit";
import { customElement, property } from "lit/decorators.js";
import React from "react";

interface ButtonConfig {
  theme?: "primary" | "danger" | "success";
  size?: "small" | "medium" | "large";
}

interface Item {
  id: string;
  label: string;
}

@customElement("lit-button")
export class LitButton extends LitElement {
  static styles = css`
    button {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 8px 16px;
      border: none;
      border-radius: 4px;
      background-color: #0052d9;
      color: white;
      cursor: pointer;
    }
    button:hover {
      background-color: #0034b5;
    }
    button:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }
    .icon {
      display: inline-flex;
      align-items: center;
    }
    /* 主题样式 */
    button.danger {
      background-color: #d9534f;
    }
    button.success {
      background-color: #5cb85c;
    }
    /* 尺寸样式 */
    button.small {
      padding: 4px 8px;
      font-size: 12px;
    }
    button.large {
      padding: 12px 24px;
      font-size: 16px;
    }
  `;

  @property({ type: Boolean }) disabled = false;
  @property({ type: String }) icon = "";

  @property({ type: Array }) items: Item[] = [];
  @property({ type: Object }) config: ButtonConfig = {};

  private handleClick(e: Event) {
    if (this.disabled) return;

    this.dispatchEvent(
      new CustomEvent("change", {
        detail: { event: e, config: this.config, items: this.items },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    const classes = [this.config?.theme, this.config?.size]
      .filter(Boolean)
      .join(" ");

    return html` <button
      class=${classes}
      ?disabled=${this.disabled}
      @click=${this.handleClick}
    >
      ${this.icon
        ? html`<span class="icon"><slot name="icon">${this.icon}</slot></span>`
        : ""}
      <slot></slot>
      ${this.items.length > 0
        ? html`<span class="menu-count">(${this.items.length})</span>`
        : ""}
    </button>`;
  }
}

// 把webc组件包装成react组件
export const LitButtonReact = createComponent({
  tagName: "lit-button", // 标签名，react会在底层渲染<lit-button>
  elementClass: LitButton, // 类，用于检测@property定义的属性
  react: React, // React库实例
  // 选填，事件映射
  events: {
    // 当组件派发change事件时，调用props.onChange
    onChange: "change",
  },
});
