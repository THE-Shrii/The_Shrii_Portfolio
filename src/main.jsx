import React from "react";
import ReactDOM from "react-dom/client";
import { flushSync } from "react-dom";
import App from "./App";
import "./enhancements.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

// public/js/app.js queries the page on DOM ready, so render before that fires.
flushSync(() => {
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  );
});
