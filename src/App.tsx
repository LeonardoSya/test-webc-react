import React from "react";
import "./App.css";
import "tdesign-web-components/lib/style/index.css";
import "tdesign-web-components/lib/button";
import "tdesign-web-components/lib/select";
import "tdesign-web-components/lib/space";
import "tdesign-web-components/lib/grid";
import "tdesign-icons-web-components";
import reactify from "omi-reactify";

import "./components/lit-button";
import "./components/omi-button";
import { LitButtonReact } from "./components/lit-button";
import type { ButtonConfig, Item } from "./components/omi-button";

const TOmiButton = reactify<{
  icon?: React.ReactNode;
  onChange?: (e: CustomEvent) => void;
  config?: ButtonConfig;
  item?: Item;
}>("omi-button");

const TButton = reactify("t-button");
const TSelect = reactify("t-select");
const TSpace = reactify("t-space");

const App = () => {
  return (
    <>
      <t-button icon={<t-icon name={"add"} />}>123</t-button>

      <lit-button onChange={(e) => console.log(e)} icon="🎄">
        lit
      </lit-button>

      <LitButtonReact
        icon="🎄"
        config={{ theme: "danger", size: "large" }}
        items={[
          { id: "1", label: "选项一" },
          { id: "2", label: "选项二" },
        ]}
        onChange={(e: CustomEvent) => {
          console.log("config:", e.detail.config);
          console.log("items:", e.detail.items);
        }}
      >
        LitButtonReact
      </LitButtonReact>

      <br />

      <TSpace direction="vertical" size="small">
        <TOmiButton
          icon="🎄"
          // 验证复杂对象
          config={{ theme: "success", size: "large" }}
          // 验证数组对象
          items={[
            { id: "a", label: "Apple" },
            { id: "b", label: "Banana" },
          ]}
          onChange={(e) => {
            console.log("omi config:", e.detail.config);
            console.log("omi items:", e.detail.items);
          }}
        >
          TOmiButton
        </TOmiButton>
        <TButton icon={<t-icon name={"add"} />}>测试</TButton>
      </TSpace>
    </>
  );
};

export default App;
