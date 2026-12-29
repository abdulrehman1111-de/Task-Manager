import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ConfigProvider } from "antd";
import { Provider } from "react-redux";
import { store } from "./app/store.js";
import { restoreSession } from "./features/auth/authSlice.js";
import { getToken } from "./services/tokenStorage.js";
import "./index.css";
import App from "./App.jsx";
import { getAntdTheme } from "./styles/theme.js";

// Verify a stored token once, when the app starts or reloads.
if (getToken()) store.dispatch(restoreSession());

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ConfigProvider theme={getAntdTheme("user")}>
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    </ConfigProvider>
  </StrictMode>,
);
