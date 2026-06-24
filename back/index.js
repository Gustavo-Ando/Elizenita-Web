import express from "express"
import routes from "./routes/api.routes.js"
import * as consts from "./console.constants.js"
import cors from "cors"

const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(routes)
app.use(express.static('public'))

const PORT = 3000;
const IP = "127.0.0.1";

// CORS
app.use(cors())

app.listen(PORT, IP, function() {
	console.log(
		consts.START_BOLD + "App executing on " + consts.END_BOLD +
		consts.START_UNDERLINE + consts.START_COL + "http://" + IP + ":" + PORT + consts.END_COL + consts.END_UNDERLINE + "\n"
	);
})

