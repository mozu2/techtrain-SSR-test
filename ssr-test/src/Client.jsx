import { hydrateRoot } from "react-dom/client";
import MyIntroduce from "./MyIntroduce";

hydrateRoot(
    document.getElementById('root'),
    <MyIntroduce />
)