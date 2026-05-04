import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { Routes, Route } from 'react-router-dom';
import MyIntroduce from './MyIntroduce.js';
import Notfound from './NotFound.js';
import Home from './Home.js';
import Detail from './Detail.js';
import Nav from './Nav.js';
function App({ serverData }) {
    return /*#__PURE__*/ _jsxs(_Fragment, {
        children: [
            /*#__PURE__*/ _jsx(Nav, {}),
            /*#__PURE__*/ _jsxs(Routes, {
                children: [
                    /*#__PURE__*/ _jsx(Route, {
                        path: "/",
                        element: /*#__PURE__*/ _jsx(MyIntroduce, {
                            serverData: serverData
                        })
                    }),
                    /*#__PURE__*/ _jsx(Route, {
                        path: "/detail",
                        element: /*#__PURE__*/ _jsx(Detail, {})
                    }),
                    /*#__PURE__*/ _jsx(Route, {
                        path: "/home",
                        element: /*#__PURE__*/ _jsx(Home, {})
                    }),
                    /*#__PURE__*/ _jsx(Route, {
                        path: "*",
                        element: /*#__PURE__*/ _jsx(Notfound, {})
                    })
                ]
            })
        ]
    });
}
export default App;
