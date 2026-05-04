import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from "react";
const MyIntroduce = ({ serverData })=>{
    const [count, setCount] = useState(0);
    return /*#__PURE__*/ _jsxs(_Fragment, {
        children: [
            /*#__PURE__*/ _jsx("h1", {
                children: "自己紹介"
            }),
            /*#__PURE__*/ _jsx("p", {
                children: "田中太郎"
            }),
            /*#__PURE__*/ _jsx("p", {
                children: serverData
            }),
            /*#__PURE__*/ _jsxs("button", {
                onClick: ()=>setCount(count + 1),
                children: [
                    "クリック:",
                    count
                ]
            })
        ]
    });
};
export default MyIntroduce;
