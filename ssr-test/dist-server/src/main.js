import { jsx as _jsx } from "react/jsx-runtime";
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
createRoot(document.getElementById('root')).render(/*#__PURE__*/ _jsx(StrictMode, {
    children: /*#__PURE__*/ _jsx(App, {})
}));
