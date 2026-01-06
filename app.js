const express = require("express");
const cors = require("cors");
const port = 3000;
const app = express();
app.use(cors());
app.use(express.json());

const corsOptions = {
	origin: "*",
	optionsSuccessStatus: 200,
};
const users = [
	{
		id: 1,
		name: "hẹ hẹ",
	},
];
app.get("", (req, res) => {
	res.send("Hello World!");
});

app.post("/check", (req, res) => {
	// console.log(req.params);
	let body = "";
	req.on("data", function (data) {
		body += data;
	});
	req.on("end", function () {
        return res.json(users);
		let params = JSON.parse(body);
		res.header("Content-Type", "application/json");
		if (params.username == "TPB") {
			return res.send(JSON.stringify([]));
		}
	});
});

app.get("/api/users/:id", (req, res) => {
	const user = users.find((u) => u.id == req.params.id);
	if (!user) return res.status(404).json({ message: "Not found" });
	res.json(user);
});
app.get("/api/users", (req, res) => {
	res.send(users);
});
app.get("/toan", (req, res) => {
	res.send("Toan an cuc");
});

app.listen(port, () => {
	console.log(`Example app listening at http://localhost:${port}`);
});
