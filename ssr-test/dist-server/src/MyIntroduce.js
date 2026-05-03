import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
const MyIntroduce = ()=>{
    const count = 0;
    const setCount = ()=>{
        count + 1;
    };
    return /*#__PURE__*/ _jsxs(_Fragment, {
        children: [
            /*#__PURE__*/ _jsx("h1", {
                children: "自己紹介"
            }),
            /*#__PURE__*/ _jsx("p", {
                children: "田中太郎"
            }),
            /*#__PURE__*/ _jsx("p", {
                children: "田中太郎"
            }),
            /*#__PURE__*/ _jsxs("button", {
                onClick: setCount,
                children: [
                    "クリック:",
                    count
                ]
            })
        ]
    });
};
export default MyIntroduce;
