import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from "react-router-dom";
const Nav = ()=>{
    return /*#__PURE__*/ _jsxs("nav", {
        children: [
            /*#__PURE__*/ _jsx(Link, {
                to: "/home",
                children: "ホーム"
            }),
            /*#__PURE__*/ _jsx(Link, {
                to: "/detail",
                children: "詳細"
            }),
            /*#__PURE__*/ _jsx(Link, {
                to: "/",
                children: "自己紹介"
            })
        ]
    });
};
export default Nav;
