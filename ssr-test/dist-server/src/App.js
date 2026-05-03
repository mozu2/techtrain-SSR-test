import { jsx as _jsx } from "react/jsx-runtime";
import heroImg from './assets/hero.png';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MyIntroduce from './MyIntroduce';
function App() {
    return /*#__PURE__*/ _jsx(BrowserRouter, {
        children: /*#__PURE__*/ _jsx(Routes, {
            children: /*#__PURE__*/ _jsx(Route, {
                path: "/",
                element: /*#__PURE__*/ _jsx(MyIntroduce, {})
            })
        })
    });
}
export default App;
