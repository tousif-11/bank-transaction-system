const express = require("express");
const cookieParser = require("cookie-parser")

const authRouter = require("./routes/auth.routes");
const accountRouter = require("./routes/account.routes");


const app = express();

app.use(cookieParser());
app.use(express.json());

app.use("/api/auth", authRouter);
app.use("/api/account", accountRouter);


module.exports = app;