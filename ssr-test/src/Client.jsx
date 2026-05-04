import { BrowserRouter } from "react-router-dom";
import { hydrateRoot } from "react-dom/client";
import App from "./App";

    const serverData = document.getElementById('server-data').textContent
hydrateRoot(
    document.getElementById('root'),
    <BrowserRouter>
    <App serverData={serverData}/>
    </BrowserRouter>
)