import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { renderToString } from "react-dom/server";
import { createElement } from "react";
import MyIntroduce from "./dist-server/src/MyIntroduce.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = 3000;

app.use('/assets', express.static(path.join(__dirname, "dist/assets")))
app.use(express.urlencoded({ extended: true }));

app.get("/{*path}", (req, res) => {
    const html = renderToString(createElement(MyIntroduce));
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
    <link rel="stylesheet" href="/assets/main-DykytF2W.css">
    </head>
    <body>
    <div id="root">${html}</div>
    <script type="module" src="/assets/client-CqWPSgBm.js"></script>
    </body>
    </html>
    `)
    console.log("/へGETアクセスがありました");
});

app.use(express.static(path.join(__dirname, "dist")));
app.listen(port, () => {
  console.log(`サーバが http://localhost:${port} で起動しました!`);
});