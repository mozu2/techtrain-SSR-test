import { jsx as _jsx } from "react/jsx-runtime";
import { BrowserRouter } from "react-router-dom";
import { hydrateRoot } from "react-dom/client";
import App from "./App";
const serverData = document.getElementById('server-data').textContent;
hydrateRoot(document.getElementById('root'), /*#__PURE__*/ _jsx(BrowserRouter, {
    children: /*#__PURE__*/ _jsx(App, {
        serverData: serverData
    })
}));
