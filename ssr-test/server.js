import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;


// post用の設定（今回はいらない)

app.use(express.static(path.join(__dirname, "dist")));
app.use(express.urlencoded({ extended: true }));

// app.post("/", (req, res) => {
//     const name = req.body.name;
//     res.send(`Hello ${name}!`)
// })


//get設定　ここは必須

app.get("/{*path}", (req, res) =>{
    res.sendFile(path.join(__dirname, "dist", "index.html"));

    console.log("/へGETアクセスがありました");
});

// サーバ起動

app.listen(port, () => {
    console.log(`サーバが http:localhost:${port} で起動しました`);
});
