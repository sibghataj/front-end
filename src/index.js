/**
 * index.js — Where the app actually starts
 *
 * This is the entry point. It mounts React onto the HTML page,
 * wraps everything in the Redux store (so the cart works everywhere),
 * and loads global styles.
 */
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import "./index.css";
import App from "./App";
import store from "./store";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* Provider makes the cart available to every page and component */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);
