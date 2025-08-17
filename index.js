import express, {urlencoded} from 'express'
import router from "./routes/index.js";


const app = express()
const port = 8080;

app.use(express.json()); //to send JSON data
app.use(urlencoded({ extended: true })); //to parse URL-encoded data
app.use('/', router);

//to test API to ensure server is working or not
app.get("/", (req, res) => {
    res.send("Hello World!");
});

app.listen(port, () => console.log(`Example app listening on port ${port}!`))