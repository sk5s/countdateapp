import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import "./i18n/i18n";

// TODO: React 18 createRoot 與 @ionic/react 9 overlay 互動會導致卡死，
// 暫時使用 ReactDOM.render 作為 workaround，日後需找正確解決方案。
ReactDOM.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
  document.getElementById("root")
);
