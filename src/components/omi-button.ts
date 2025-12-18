// src/components/omi-button.ts
import { Component, h, define } from "omi";

export interface ButtonConfig {
  theme?: "primary" | "danger" | "success";
  size?: "small" | "medium" | "large";
}

export interface Item {
  id: string;
  label: string;
}

interface Props {
  disabled?: boolean;
  icon?: string;
  config?: ButtonConfig;
  items?: Item[];
}

class OmiButton extends Component<Props> {
  static css = `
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

  static propTypes = {
    disabled: Boolean,
    icon: String,
    config: Object,
    items: Array,
  };

  static defaultProps = {
    disabled: false,
    icon: "",
    config: {},
    items: [],
  };

  handleClick = (e: Event) => {
    if (this.props.disabled) return;
    this.fire("change", {
      event: e,
      config: this.props.config,
      items: this.props.items,
    });
  };

  render() {
    const { disabled, icon, config, items } = this.props;

    const classes = [config?.theme, config?.size].filter(Boolean).join(" ");

    return h(
      "button",
      { class: classes, disabled, onClick: this.handleClick },
      icon ? h("span", { class: "icon" }, icon) : null,
      h("slot", null),
      items && items.length > 0
        ? h("span", { class: "menu-count" }, `(${items.length})`)
        : null
    );
  }
}

// 使用 define 代替 @tag 装饰器
define("omi-button", OmiButton);
